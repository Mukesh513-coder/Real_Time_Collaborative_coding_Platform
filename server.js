import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";

const publicDirectory = resolve("dist");
const indexPath = resolve(publicDirectory, "index.html");
const port = Number(process.env.PORT || 4173);
const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webmanifest": "application/manifest+json",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

if (!existsSync(indexPath)) {
  throw new Error("Production files are missing. Run `npm run build` before starting the server.");
}

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error(`Invalid PORT value: ${process.env.PORT}`);
}

const server = createServer((request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" });
    response.end("Method not allowed");
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url || "/", "http://localhost").pathname);
  } catch {
    response.writeHead(400);
    response.end("Bad request");
    return;
  }

  if (pathname === "/health") {
    response.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    response.end(request.method === "HEAD" ? undefined : "ok");
    return;
  }

  const requestedPath = resolve(publicDirectory, `.${pathname}`);
  if (requestedPath !== publicDirectory && !requestedPath.startsWith(`${publicDirectory}${sep}`)) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }

  let filePath = requestedPath;
  let fileStat;
  try {
    fileStat = statSync(filePath);
    if (!fileStat.isFile()) fileStat = undefined;
  } catch {
    fileStat = undefined;
  }

  if (!fileStat) {
    if (extname(pathname)) {
      response.writeHead(404);
      response.end("Not found");
      return;
    }

    filePath = indexPath;
    fileStat = statSync(filePath);
  }

  const isBuiltAsset = filePath.startsWith(`${resolve(publicDirectory, "assets")}${sep}`);
  response.writeHead(200, {
    "Cache-Control": isBuiltAsset ? "public, max-age=31536000, immutable" : "no-cache",
    "Content-Length": fileStat.size,
    "Content-Type": contentTypes[extname(filePath).toLowerCase()] || "application/octet-stream",
    "X-Content-Type-Options": "nosniff",
  });

  if (request.method === "HEAD") {
    response.end();
    return;
  }

  const stream = createReadStream(filePath);
  stream.on("error", () => {
    if (!response.headersSent) response.writeHead(500);
    response.end("Unable to read file");
  });
  stream.pipe(response);
});

server.listen(port, "0.0.0.0", () => {
  console.log(`CodeShare is listening on port ${port}`);
});
