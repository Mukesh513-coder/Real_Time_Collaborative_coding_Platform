import "dotenv/config";
import bcrypt from "bcryptjs";
import express from "express";
import mongoose from "mongoose";
import rateLimit from "express-rate-limit";
import session from "express-session";
import mysql from "mysql2/promise";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Workspace from "./models/Workspace.js";

const requiredEnvironment = ["MYSQL_HOST", "MYSQL_USER", "MYSQL_DATABASE", "MONGODB_URI", "SESSION_SECRET"];
const missingEnvironment = requiredEnvironment.filter((name) => !process.env[name]);

if (missingEnvironment.length > 0) {
  throw new Error(
    `Missing required environment variables: ${missingEnvironment.join(", ")}. ` +
    "Copy .env.example to .env, set the MySQL and MongoDB connection values, and restart the API.",
  );
}

if (process.env.SESSION_SECRET.length < 32) {
  throw new Error("SESSION_SECRET must contain at least 32 characters. Generate a random secret and set it in .env.");
}

const production = process.env.NODE_ENV === "production";
const port = Number(process.env.PORT || 3001);
const sessionDurationMs = 24 * 60 * 60 * 1000;
const rememberedSessionDurationMs = 30 * sessionDurationMs;
const dependencyManagers = new Set(["npm", "pip", "cargo", "maven"]);
const maxWorkspaceFileBytes = 256 * 1024;
const maxWorkspaceBytes = 512 * 1024;
const maxWorkspaceFiles = 100;
const maxDependencies = 100;
const pool = mysql.createPool({
  host: process.env.MYSQL_HOST,
  port: Number(process.env.MYSQL_PORT || 3306),
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD || "",
  database: process.env.MYSQL_DATABASE,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  charset: "utf8mb4",
});

class MySQLSessionStore extends session.Store {
  constructor(connectionPool) {
    super();
    this.pool = connectionPool;
    this.cleanupTimer = null;
  }

  onReady() {
    return this.pool.query("SELECT session_id FROM sessions LIMIT 0").then(() => undefined);
  }

  startCleanup() {
    this.cleanupTimer = setInterval(() => {
      this.clearExpired((error) => {
        if (error) console.error("Could not clear expired sessions.", error);
      });
    }, 15 * 60 * 1000);
    this.cleanupTimer.unref();
  }

  get(sessionId, callback) {
    this.pool.execute(
      "SELECT data FROM sessions WHERE session_id = ? AND expires >= ? LIMIT 1",
      [sessionId, Math.floor(Date.now() / 1000)],
    ).then(([rows]) => {
      if (!rows[0]) {
        callback(null, null);
        return;
      }

      callback(null, JSON.parse(rows[0].data));
    }).catch(callback);
  }

  set(sessionId, sessionData, callback = () => {}) {
    const expires = sessionData.cookie?.expires
      ? new Date(sessionData.cookie.expires).getTime()
      : Date.now() + sessionDurationMs;
    const expiresInSeconds = Math.floor(expires / 1000);

    this.pool.execute(
      `INSERT INTO sessions (session_id, expires, data)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE expires = VALUES(expires), data = VALUES(data)`,
      [sessionId, expiresInSeconds, JSON.stringify(sessionData)],
    ).then(() => callback()).catch(callback);
  }

  touch(sessionId, sessionData, callback = () => {}) {
    const expires = sessionData.cookie?.expires
      ? new Date(sessionData.cookie.expires).getTime()
      : Date.now() + sessionDurationMs;

    this.pool.execute(
      "UPDATE sessions SET expires = ? WHERE session_id = ?",
      [Math.floor(expires / 1000), sessionId],
    ).then(() => callback()).catch(callback);
  }

  destroy(sessionId, callback = () => {}) {
    this.pool.execute(
      "DELETE FROM sessions WHERE session_id = ?",
      [sessionId],
    ).then(() => callback()).catch(callback);
  }

  clearExpired(callback) {
    this.pool.execute("DELETE FROM sessions WHERE expires < ?", [Math.floor(Date.now() / 1000)])
      .then(() => callback())
      .catch(callback);
  }

  stopCleanup() {
    if (this.cleanupTimer) clearInterval(this.cleanupTimer);
  }
}

const sessionStore = new MySQLSessionStore(pool);
const app = express();
const currentDirectory = path.dirname(fileURLToPath(import.meta.url));

if (process.env.TRUST_PROXY === "true") {
  app.set("trust proxy", 1);
}

app.disable("x-powered-by");
app.use(express.json({ limit: "1mb" }));
app.use(
  session({
    name: "codeshare.sid",
    secret: process.env.SESSION_SECRET,
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "strict",
      secure: production,
      maxAge: sessionDurationMs,
    },
  }),
);

const authRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: "Too many sign-in attempts. Try again in 15 minutes." },
});

function normalizeEmail(value) {
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

function isValidEmail(email) {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateCredentials(body, requireStrongPassword = false) {
  const email = normalizeEmail(body?.email);
  const password = typeof body?.password === "string" ? body.password : "";

  if (!isValidEmail(email)) {
    return { error: "Enter a valid email address." };
  }

  if (password.length < 8 || Buffer.byteLength(password, "utf8") > 72) {
    return {
      error: requireStrongPassword
        ? "Password must be at least 8 characters and no more than 72 UTF-8 bytes."
        : "Email or password is incorrect.",
    };
  }

  return { email, password };
}

function establishSession(req, user, remember = false) {
  return new Promise((resolve, reject) => {
    req.session.regenerate((error) => {
      if (error) {
        reject(error);
        return;
      }

      req.session.cookie.maxAge = remember ? rememberedSessionDurationMs : sessionDurationMs;
      req.session.user = { id: user.id, email: user.email };
      req.session.save((saveError) => (saveError ? reject(saveError) : resolve()));
    });
  });
}

function destroySession(req) {
  return new Promise((resolve, reject) => {
    req.session.destroy((error) => (error ? reject(error) : resolve()));
  });
}

function requireAuthentication(req, res, next) {
  if (!req.session.user) {
    res.status(401).json({ error: "Sign in to access your coding workspace." });
    return;
  }

  next();
}

app.get("/api/health", async (_req, res, next) => {
  try {
    await Promise.all([
      pool.query("SELECT 1"),
      mongoose.connection.db.admin().ping(),
    ]);
    res.json({ status: "ok" });
  } catch (error) {
    next(error);
  }
});

app.post("/api/auth/register", authRateLimit, async (req, res, next) => {
  const credentials = validateCredentials(req.body, true);
  if (credentials.error) {
    res.status(400).json({ error: credentials.error });
    return;
  }

  try {
    const passwordHash = await bcrypt.hash(credentials.password, 12);
    const [result] = await pool.execute(
      "INSERT INTO users (email, password_hash) VALUES (?, ?)",
      [credentials.email, passwordHash],
    );
    const user = { id: result.insertId.toString(), email: credentials.email };
    await establishSession(req, user);
    res.status(201).json({ user });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      res.status(409).json({ error: "An account with that email already exists." });
      return;
    }
    next(error);
  }
});

app.post("/api/auth/login", authRateLimit, async (req, res, next) => {
  const credentials = validateCredentials(req.body);
  if (credentials.error) {
    res.status(400).json({ error: credentials.error });
    return;
  }

  try {
    const [users] = await pool.execute(
      "SELECT id, email, password_hash FROM users WHERE email = ? LIMIT 1",
      [credentials.email],
    );
    const user = users[0];
    const passwordMatches = user
      ? await bcrypt.compare(credentials.password, user.password_hash)
      : false;

    if (!passwordMatches) {
      res.status(401).json({ error: "Email or password is incorrect." });
      return;
    }

    const publicUser = { id: user.id.toString(), email: user.email };
    await establishSession(req, publicUser, req.body.remember === true);
    res.json({ user: publicUser });
  } catch (error) {
    next(error);
  }
});

app.get("/api/auth/me", (req, res) => {
  if (!req.session.user) {
    res.status(401).json({ error: "Not signed in." });
    return;
  }

  res.json({ user: req.session.user });
});

app.get("/api/workspace/files", requireAuthentication, async (req, res, next) => {
  try {
    const workspace = await Workspace.findOne({ ownerId: req.session.user.id });
    res.json({
      files: workspace
        ? Object.fromEntries(workspace.files.map((file) => [file.name, file.content]))
        : null,
      dependencies: workspace?.dependencies || [],
    });
  } catch (error) {
    next(error);
  }
});

app.put("/api/workspace/files", requireAuthentication, async (req, res, next) => {
  const files = req.body?.files;
  const dependencies = req.body?.dependencies;
  if (!files || typeof files !== "object" || Array.isArray(files)) {
    res.status(400).json({ error: "Workspace files must be provided as an object." });
    return;
  }

  const entries = Object.entries(files);
  if (
    entries.length === 0 ||
    entries.length > maxWorkspaceFiles ||
    entries.some(([name]) => (
      typeof name !== "string" ||
      name.length > 100 ||
      !/^[A-Za-z0-9][A-Za-z0-9._+-]*$/.test(name) ||
      name.includes("..")
    ))
  ) {
    res.status(400).json({ error: `Use simple file names with extensions (up to ${maxWorkspaceFiles} files).` });
    return;
  }

  let totalBytes = 0;
  for (const [name, content] of entries) {
    if (typeof content !== "string") {
      res.status(400).json({ error: `The contents of ${name} must be text.` });
      return;
    }

    const contentBytes = Buffer.byteLength(content, "utf8");
    if (contentBytes > maxWorkspaceFileBytes) {
      res.status(413).json({ error: `${name} is too large to save.` });
      return;
    }
    totalBytes += contentBytes;
  }

  if (totalBytes > maxWorkspaceBytes) {
    res.status(413).json({ error: "The workspace is too large to save." });
    return;
  }

  if (!Array.isArray(dependencies) || dependencies.length > maxDependencies) {
    res.status(400).json({ error: `Provide a library list with no more than ${maxDependencies} entries.` });
    return;
  }

  const seenDependencies = new Set();
  for (const dependency of dependencies) {
    const manager = dependency?.manager;
    const name = typeof dependency?.name === "string" ? dependency.name.trim() : "";
    const version = typeof dependency?.version === "string" ? dependency.version.trim() : "";
    const validName = manager === "npm"
      ? /^(?:@[a-z0-9][a-z0-9._-]*\/)?[a-z0-9][a-z0-9._-]*$/.test(name)
      : manager === "pip"
        ? /^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(name)
        : manager === "cargo"
          ? /^[A-Za-z0-9][A-Za-z0-9_-]*$/.test(name)
          : manager === "maven"
            ? /^[A-Za-z0-9_.-]+:[A-Za-z0-9_.-]+$/.test(name)
            : false;

    if (
      !dependencyManagers.has(manager) ||
      !validName ||
      name.length > 214 ||
      !/^[A-Za-z0-9*^~<>=.!+,| -]{1,64}$/.test(version)
    ) {
      res.status(400).json({ error: "Check the package manager, library name, and version." });
      return;
    }

    const dependencyKey = `${manager}:${name.toLowerCase()}`;
    if (seenDependencies.has(dependencyKey)) {
      res.status(400).json({ error: `${name} is already listed for ${manager}.` });
      return;
    }
    seenDependencies.add(dependencyKey);
  }

  try {
    const workspace = await Workspace.findOneAndUpdate(
      { ownerId: req.session.user.id },
      {
        $set: {
          files: entries.map(([name, content]) => ({ name, content })),
          dependencies,
        },
      },
      { new: true, upsert: true, runValidators: true },
    );
    res.json({
      files: Object.fromEntries(workspace.files.map((file) => [file.name, file.content])),
      dependencies: workspace.dependencies,
    });
  } catch (error) {
    next(error);
  }
});

app.post("/api/auth/logout", async (req, res, next) => {
  try {
    await destroySession(req);
    res.clearCookie("codeshare.sid", {
      httpOnly: true,
      sameSite: "strict",
      secure: production,
    });
    res.status(204).end();
  } catch (error) {
    next(error);
  }
});

app.use("/api", (_req, res) => {
  res.status(404).json({ error: "API route not found." });
});

const builtFrontend = path.resolve(currentDirectory, "../dist");
app.use(express.static(builtFrontend));
app.use((req, res, next) => {
  if (req.method !== "GET" || req.path.startsWith("/api/")) {
    next();
    return;
  }

  res.sendFile(path.join(builtFrontend, "index.html"), (error) => {
    if (error) next(error);
  });
});

app.use((error, _req, res, _next) => {
  console.error(error);
  if (res.headersSent) {
    return;
  }
  const status = Number.isInteger(error.status) && error.status >= 400 && error.status < 500
    ? error.status
    : 500;
  const message = status === 413
    ? "Request payload is too large."
    : status === 400
      ? "Invalid request body."
      : "An unexpected server error occurred.";
  res.status(status).json({ error: message });
});

async function startServer() {
  await pool.query("SELECT 1");
  await sessionStore.onReady();
  await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
  sessionStore.startCleanup();
  app.listen(port, () => {
    console.log(`CodeShare API listening on http://localhost:${port}`);
  });
}

startServer().catch(async (error) => {
  console.error("Could not start the server. Check MySQL/MongoDB connections, credentials, and apply database/schema.sql.", error);
  sessionStore.stopCleanup();
  await mongoose.disconnect();
  await pool.end();
  process.exitCode = 1;
});
