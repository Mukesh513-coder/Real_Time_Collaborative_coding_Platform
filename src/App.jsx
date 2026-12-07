import { useState } from "react";

function Mark({ small = false }) {
  return (
    <span className={`brand-mark${small ? " brand-mark-small" : ""}`} aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
    </span>
  );
}

function Icon({ name, size = 18 }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  if (name === "eye") {
    return (
      <svg {...common}>
        <path d="M2.5 12s3.4-6 9.5-6 9.5 6 9.5 6-3.4 6-9.5 6-9.5-6-9.5-6Z" />
        <circle cx="12" cy="12" r="2.5" />
      </svg>
    );
  }
  if (name === "eye-off") {
    return (
      <svg {...common}>
        <path d="m3 3 18 18M10.6 6.2A10.8 10.8 0 0 1 12 6c6.1 0 9.5 6 9.5 6a15 15 0 0 1-3.1 3.7M6.2 6.3C3.8 7.8 2.5 12 2.5 12s3.4 6 9.5 6c1 0 2-.2 2.8-.5" />
        <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
      </svg>
    );
  }
  if (name === "arrow") {
    return (
      <svg {...common}>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    );
  }
  if (name === "spark") {
    return (
      <svg {...common}>
        <path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z" />
        <path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" />
      </svg>
    );
  }
  if (name === "github") {
    return (
      <svg {...common} fill="currentColor" stroke="none">
        <path d="M12 .9a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.5-1.3-1.25-1.65-1.25-1.65-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.02 1.74 2.68 1.24 3.33.95.1-.73.4-1.24.72-1.52-2.5-.29-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.17-3.02-.12-.29-.51-1.43.11-2.98 0 0 .95-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.62 1.55.23 2.69.11 2.98.73.79 1.17 1.79 1.17 3.02 0 4.32-2.64 5.27-5.15 5.55.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.78.54A11.2 11.2 0 0 0 12 .9Z" />
      </svg>
    );
  }
  return null;
}

function EditorPreview() {
  return (
    <div className="editor-window" aria-label="Illustration of a live collaborative code editor">
      <div className="editor-topbar">
        <div className="window-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="file-tab"><span className="js-icon">JS</span> dashboard.jsx</div>
        <div className="live-pill"><span /> Live</div>
      </div>
      <div className="editor-body">
        <div className="editor-gutter" aria-hidden="true">
          {Array.from({ length: 10 }, (_, index) => <span key={index}>{index + 1}</span>)}
        </div>
        <div className="code-lines" aria-hidden="true">
          <div><span className="code-purple">import</span> <span className="code-green">{"{ useState }"}</span> <span className="code-purple">from</span> <span className="code-yellow">"react"</span>;</div>
          <div className="code-blank">&nbsp;</div>
          <div><span className="code-purple">export default function</span> <span className="code-blue">Dashboard</span>() {"{"}</div>
          <div className="indent"><span className="code-purple">const</span> [ideas, setIdeas] = <span className="code-blue">useState</span>([]);</div>
          <div className="code-blank">&nbsp;</div>
          <div className="indent"><span className="code-purple">return</span> (</div>
          <div className="indent-2"><span className="code-red">{"<main"}</span> <span className="code-green">className</span>=<span className="code-yellow">"workspace"</span><span className="code-red">{">"}</span></div>
          <div className="indent-3"><span className="code-red">{"<h1>"}</span>Big ideas, built together<span className="code-red">{"</h1>"}</span></div>
          <div className="indent-2"><span className="code-red">{"</main>"}</span></div>
          <div className="indent">);</div>
        </div>
        <div className="collab-cursor" aria-hidden="true">
          <span className="cursor-pointer">⌁</span>
          <span className="cursor-name">Maya</span>
        </div>
      </div>
      <div className="editor-footer">
        <div className="avatar-stack" aria-hidden="true">
          <span className="avatar avatar-maya">M</span>
          <span className="avatar avatar-jules">J</span>
          <span className="avatar avatar-you">+</span>
        </div>
        <span className="footer-copy"><b>Maya</b> and <b>Jules</b> are in this room</span>
        <span className="typing-indicator"><i /><i /><i /></span>
      </div>
    </div>
  );
}

const workspaceFiles = [
  {
    name: "App.jsx",
    type: "jsx",
    code: `import { useState } from "react";

export default function App() {
  const [message, setMessage] = useState("Hello, team!");

  return (
    <main className="app">
      <header className="hero">
        <span className="eyebrow">YOUR NEXT BIG IDEA</span>
        <h1>{message}</h1>
        <p>Made better by building it together.</p>
        <button onClick={() => setMessage("Let's build something great.")}>
          Get started
        </button>
      </header>
    </main>
  );
}`,
  },
  {
    name: "styles.css",
    type: "css",
    code: `:root {
  font-family: Inter, sans-serif;
  color: #242135;
  background: #f7f5ff;
}

.hero {
  display: grid;
  min-height: 80vh;
  place-content: center;
  text-align: center;
}

.hero h1 {
  color: #7458df;
  font-size: clamp(2.5rem, 8vw, 5rem);
}`,
  },
  {
    name: "README.md",
    type: "md",
    code: `# A little something, together

Welcome to your PairSpace project.

## Getting started

1. Make this space yours.
2. Invite your collaborators.
3. Build something great.

> Great things are rarely built alone.`,
  },
];

function getFileType(filePath) {
  const fileName = filePath.split("/").pop();
  return fileName.includes(".") ? fileName.split(".").pop().toLowerCase() : "text";
}

function getFileTypeLabel(type) {
  return {
    css: "#",
    html: "<>",
    java: "JV",
    js: "JS",
    jsx: "JS",
    json: "{}",
    md: "M",
    py: "PY",
    ts: "TS",
    tsx: "TS",
  }[type] || "TXT";
}

function getFileLanguage(type) {
  return {
    css: "CSS",
    html: "HTML",
    java: "Java",
    js: "JavaScript",
    jsx: "JavaScript JSX",
    json: "JSON",
    md: "Markdown",
    py: "Python",
    ts: "TypeScript",
    tsx: "TypeScript JSX",
  }[type] || "Plain Text";
}

function getFolderPathsForPath(path, includeLast = false) {
  const segments = path.split("/");
  const folderSegments = includeLast ? segments : segments.slice(0, -1);
  return folderSegments.map((_, index) => folderSegments.slice(0, index + 1).join("/"));
}

function buildFileTree(filePaths, folderPaths) {
  const root = { path: "", folders: [], files: [] };

  function getFolder(path) {
    let currentFolder = root;
    let currentPath = "";

    for (const segment of path.split("/")) {
      currentPath = currentPath ? `${currentPath}/${segment}` : segment;
      let folder = currentFolder.folders.find((item) => item.path === currentPath);
      if (!folder) {
        folder = { name: segment, path: currentPath, folders: [], files: [] };
        currentFolder.folders.push(folder);
      }
      currentFolder = folder;
    }

    return currentFolder;
  }

  folderPaths.forEach((path) => getFolder(path));
  filePaths.forEach((path) => {
    const segments = path.split("/");
    const fileName = segments.pop();
    const parentFolder = segments.length ? getFolder(segments.join("/")) : root;
    parentFolder.files.push({ name: fileName, path });
  });
  return root;
}

function Workspace({ email, onSignOut }) {
  const [activeFile, setActiveFile] = useState(workspaceFiles[0].name);
  const [fileContents, setFileContents] = useState(() =>
    Object.fromEntries(workspaceFiles.map((file) => [file.name, file.code])),
  );
  const [folderPaths, setFolderPaths] = useState([]);
  const [expandedFolders, setExpandedFolders] = useState(() => new Set());
  const [creationType, setCreationType] = useState("");
  const [newItemName, setNewItemName] = useState("");
  const [creationError, setCreationError] = useState("");
  const [terminalOpen, setTerminalOpen] = useState(true);
  const [runMessage, setRunMessage] = useState("Ready when you are.");
  const [workspaceNotice, setWorkspaceNotice] = useState("");

  const selectedFileType = getFileType(activeFile);
  const lines = fileContents[activeFile].split("\n").length;
  const fileTree = buildFileTree(Object.keys(fileContents), folderPaths);

  function inviteCollaborator() {
    setWorkspaceNotice("Live invitations are available when a collaboration backend is connected.");
  }

  function openCreationDialog(type) {
    setCreationType(type);
    setNewItemName("");
    setCreationError("");
  }

  function createWorkspaceItem(event) {
    event.preventDefault();
    const path = newItemName.trim();
    const segments = path.split("/");
    if (
      !path ||
      path.startsWith("/") ||
      path.includes("\\") ||
      segments.some((segment) => (
        !segment ||
        segment === "." ||
        segment === ".." ||
        !/^[A-Za-z0-9._+-]+$/.test(segment)
      ))
    ) {
      setCreationError("Use a relative path with letters, numbers, dots, dashes, or underscores.");
      return;
    }

    const normalizedPath = segments.join("/");
    const existingFolders = new Set(folderPaths.map((folderPath) => folderPath.toLowerCase()));
    Object.keys(fileContents).forEach((filePath) => {
      getFolderPathsForPath(filePath).forEach((folderPath) => existingFolders.add(folderPath.toLowerCase()));
    });
    const pathKey = normalizedPath.toLowerCase();
    const existingFile = Object.keys(fileContents).some((filePath) => filePath.toLowerCase() === pathKey);

    if (creationType === "file" && (existingFile || existingFolders.has(pathKey))) {
      setCreationError("A file or folder with that path already exists.");
      return;
    }
    if (creationType === "folder" && (existingFolders.has(pathKey) || existingFile)) {
      setCreationError("A file or folder with that path already exists.");
      return;
    }

    const addedFolders = getFolderPathsForPath(normalizedPath, creationType === "folder");
    setFolderPaths((current) => {
      const next = new Map(current.map((folderPath) => [folderPath.toLowerCase(), folderPath]));
      addedFolders.forEach((folderPath) => {
        if (!next.has(folderPath.toLowerCase())) next.set(folderPath.toLowerCase(), folderPath);
      });
      return [...next.values()];
    });
    setExpandedFolders((current) => new Set([...current, ...addedFolders]));

    if (creationType === "file") {
      setFileContents((current) => ({ ...current, [normalizedPath]: "" }));
      setActiveFile(normalizedPath);
    }

    setCreationType("");
    setNewItemName("");
    setCreationError("");
  }

  function renderFolderContents(folder, depth = 0) {
    return (
      <>
        {folder.folders.map((childFolder) => {
          const isExpanded = expandedFolders.has(childFolder.path);
          return (
            <div key={childFolder.path}>
              <button
                aria-expanded={isExpanded}
                className="folder-item"
                onClick={() => setExpandedFolders((current) => {
                  const next = new Set(current);
                  if (next.has(childFolder.path)) next.delete(childFolder.path);
                  else next.add(childFolder.path);
                  return next;
                })}
                style={{ paddingLeft: `${14 + depth * 14}px` }}
                type="button"
              >
                <span className="folder-caret">{isExpanded ? "⌄" : "›"}</span>
                <span className="folder-icon">▰</span>
                <span>{childFolder.name}</span>
              </button>
              {isExpanded && renderFolderContents(childFolder, depth + 1)}
            </div>
          );
        })}
        {folder.files.map((file) => {
          const type = getFileType(file.path);
          return (
            <button
              className={`file-item${activeFile === file.path ? " active" : ""}`}
              key={file.path}
              onClick={() => setActiveFile(file.path)}
              style={{ paddingLeft: `${42 + depth * 14}px` }}
              type="button"
            >
              <span className={`file-type file-type-${type}`}>{getFileTypeLabel(type)}</span>
              <span>{file.name}</span>
              {file.path !== activeFile && <span className="file-dot" />}
            </button>
          );
        })}
      </>
    );
  }

  return (
    <main className="workspace-shell">
      <header className="workspace-topbar">
        <a className="workspace-brand" href="#workspace" aria-label="PairSpace workspace">
          <Mark small />
          <span>CodeShare</span>
        </a>
        <span className="workspace-divider" />
        <button className="project-switcher" type="button">
          <span className="project-icon">P</span>
          <span>my-first-project</span>
          <span className="chevron">⌄</span>
        </button>
        <div className="topbar-spacer" />
        <div className="workspace-presence">
          <span className="presence-dot" />
          <span className="presence-label">Your workspace</span>
          <div className="workspace-avatars" aria-label="You are the only collaborator in this preview">
            <span className="presence-avatar current-avatar">{(email?.[0] || "Y").toUpperCase()}</span>
            <span className="presence-avatar add-avatar" title="Invite a collaborator">+</span>
          </div>
        </div>
        <button className="invite-button" onClick={inviteCollaborator} type="button">Invite</button>
        <button className="profile-button" onClick={onSignOut} title="Sign out" type="button">
          {(email?.[0] || "Y").toUpperCase()}
        </button>
      </header>

      <div className="workspace-main">
        <aside className="file-sidebar">
          <div className="sidebar-heading">
            <span>EXPLORER</span>
            <div className="explorer-actions">
              <button aria-label="Add file" onClick={() => openCreationDialog("file")} title="Add file" type="button">+</button>
              <button aria-label="Add folder" onClick={() => openCreationDialog("folder")} title="Add folder" type="button">▰</button>
            </div>
          </div>
          <button className="project-folder" type="button">
            <span className="folder-caret">⌄</span>
            <span className="folder-icon">▰</span>
            <span>MY-FIRST-PROJECT</span>
          </button>
          <div className="file-list">
            {renderFolderContents(fileTree)}
          </div>
          <div className="sidebar-bottom">
            <span className="sidebar-user-avatar">{(email?.[0] || "Y").toUpperCase()}</span>
            <span className="sidebar-user-details"><b>{email?.split("@")[0] || "you"}</b><small>Personal workspace</small></span>
            <span className="sidebar-online" />
          </div>
        </aside>

        <section className="editor-column">
          <div className="editor-tabs">
            <div className="editor-tab active" key={activeFile}>
              <span className={`file-type file-type-${selectedFileType}`}>{getFileTypeLabel(selectedFileType)}</span>
              {activeFile.split("/").pop()}
              <span className="tab-unsaved" title="Local demo changes are kept until you leave this page">●</span>
            </div>
            <div className="editor-tab-spacer" />
            <span className="branch-label"><span>⑂</span> main</span>
          </div>
          <div className="editor-breadcrumb">
            <span>my-first-project</span><span>/</span>
            {activeFile.split("/").map((segment, index, segments) => (
              <span key={`${index}-${segment}`}>
                {index > 0 && <span>/</span>}
                {index === segments.length - 1 ? <b>{segment}</b> : segment}
              </span>
            ))}
          </div>
          <div className="code-editor">
            <div className="line-numbers" aria-hidden="true">
              {Array.from({ length: lines }, (_, index) => <span key={index}>{index + 1}</span>)}
            </div>
            <textarea
              aria-label={`Edit ${activeFile}`}
              autoCapitalize="off"
              autoComplete="off"
              autoCorrect="off"
              spellCheck="false"
              value={fileContents[activeFile]}
              onChange={(event) => setFileContents((current) => ({ ...current, [activeFile]: event.target.value }))}
            />
          </div>
          {terminalOpen && (
            <section className="terminal-panel">
              <div className="terminal-tabs">
                <span className="terminal-tab-active">TERMINAL</span>
                <span>OUTPUT</span>
                <button onClick={() => setTerminalOpen(false)} type="button" aria-label="Close terminal">×</button>
              </div>
              <div className="terminal-content">
                <p><span className="terminal-prompt">➜</span> <b>my-first-project</b> <span className="terminal-branch">(main)</span></p>
                <p className="terminal-output">{runMessage}</p>
                <p><span className="terminal-prompt">➜</span> <span className="terminal-cursor" /></p>
              </div>
            </section>
          )}
          <footer className="editor-statusbar">
            <span>⑂ main</span>
            <span>0 errors&nbsp; · &nbsp;0 warnings</span>
            <span className="statusbar-spacer" />
            <span>{getFileLanguage(selectedFileType)}</span>
            <span>UTF-8</span>
            <button onClick={() => setTerminalOpen((open) => !open)} type="button">{terminalOpen ? "Hide terminal" : "Show terminal"}</button>
          </footer>
        </section>

        <aside className="collab-sidebar">
          <div className="collab-heading">
            <div><span className="collab-heading-icon">◉</span><b>Team space</b></div>
            <span className="preview-tag">PREVIEW</span>
          </div>
          <div className="collab-card">
            <div className="collab-card-title"><span>✦</span><b>Build together</b></div>
            <p>This space is ready for your team. Invite people to brainstorm, edit code, and ship together.</p>
            <button onClick={inviteCollaborator} type="button">Invite your team <span>→</span></button>
          </div>
          <div className="members-heading"><span>IN THIS WORKSPACE</span><span>1</span></div>
          <div className="member-row">
            <span className="member-avatar current-avatar">{(email?.[0] || "Y").toUpperCase()}</span>
            <span className="member-details"><b>{email?.split("@")[0] || "you"}</b><small>{email || "Signed in"}</small></span>
            <span className="member-online" title="Online" />
          </div>
          <button className="add-member-row" onClick={inviteCollaborator} type="button"><span>+</span> Add a teammate</button>
          <div className="activity-section">
            <div className="members-heading"><span>RECENT ACTIVITY</span><span>···</span></div>
            <div className="activity-empty"><span>✧</span><p>Your team's activity will show up here.</p></div>
          </div>
          {workspaceNotice && <p className="workspace-notice" role="status">{workspaceNotice}</p>}
          <div className="collab-sidebar-bottom"><span>⌘</span> All changes stay in this browser preview.</div>
        </aside>
      </div>
      <div className="workspace-actionbar">
        <div className="actionbar-hint"><span className="sparkle-small">✦</span> Your code, your space. Start building.</div>
        <div className="actionbar-buttons">
          <button className="share-button" onClick={inviteCollaborator} type="button">Share</button>
          <button className="run-button" onClick={() => {
            setTerminalOpen(true);
            setRunMessage("Preview only — connect a code runtime to execute this project.");
          }} type="button"><span>▶</span> Run</button>
        </div>
      </div>
      {creationType && (
        <div className="workspace-dialog-backdrop">
          <form aria-labelledby="workspace-dialog-title" className="workspace-dialog" onSubmit={createWorkspaceItem} role="dialog" aria-modal="true">
            <div className="workspace-dialog-heading">
              <h2 id="workspace-dialog-title">Add {creationType}</h2>
              <button aria-label="Close dialog" onClick={() => setCreationType("")} type="button">×</button>
            </div>
            <label htmlFor="workspace-item-name">{creationType === "file" ? "File path" : "Folder path"}</label>
            <input
              autoFocus
              id="workspace-item-name"
              onChange={(event) => {
                setNewItemName(event.target.value);
                setCreationError("");
              }}
              placeholder={creationType === "file" ? "src/App.jsx" : "src/components"}
              value={newItemName}
            />
            <p className="workspace-dialog-hint">Use / to create nested folders. Items are kept in this browser preview.</p>
            {creationError && <p className="workspace-dialog-error" role="alert">{creationError}</p>}
            <div className="workspace-dialog-actions">
              <button onClick={() => setCreationType("")} type="button">Cancel</button>
              <button type="submit">Create {creationType}</button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
}

function App() {
  const [mode, setMode] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState("");
  const [signedIn, setSignedIn] = useState(false);
  const [activeEmail, setActiveEmail] = useState("");

  const isSignup = mode === "signup";

  if (signedIn) {
    return <Workspace email={activeEmail} onSignOut={() => setSignedIn(false)} />;
  }

  function changeMode(nextMode) {
    setMode(nextMode);
    setNotice("");
  }

  function handleSubmit(event) {
    event.preventDefault();
    setActiveEmail(new FormData(event.currentTarget).get("email")?.toString() || "");
    setSignedIn(true);
  }

  return (
    <main className="page-shell">
      <section className="story-panel">
        <div className="story-glow story-glow-one" />
        <div className="story-glow story-glow-two" />
        <a className="brand" href="#home" aria-label="PairSpace home">
          <Mark />
          <span>pairspace</span>
        </a>

        <div className="story-content">
          <div className="eyebrow"><span className="eyebrow-line" /> A better way to build, together</div>
          <h1>Good ideas<br />get better <span>together.</span></h1>
          <p className="story-description">
            Your team&apos;s next great thing starts with a shared cursor. Write,
            think, and ship side by side — wherever you are.
          </p>
          <EditorPreview />
          <div className="trust-row">
            <div className="trust-avatars" aria-hidden="true">
              <span className="trust-avatar trust-one">A</span>
              <span className="trust-avatar trust-two">R</span>
              <span className="trust-avatar trust-three">S</span>
              <span className="trust-avatar trust-four">K</span>
            </div>
            <p><strong>Made for teams that think out loud.</strong><br />One room. Every idea. No merge conflicts.</p>
          </div>
        </div>
        <div className="story-bottom">
          <span><Icon name="spark" size={15} /> Built for the way teams work now</span>
          <span>© 2026 PairSpace</span>
        </div>
      </section>

      <section className="form-panel">
        <div className="mobile-brand">
          <Mark small />
          <span>pairspace</span>
        </div>
        <div className="form-wrap">
          <div className="form-topline">
            <span className="secure-label"><span /> YOUR NEXT SESSION STARTS HERE</span>
            <span className="step-count">01 <i /> 02</span>
          </div>
          <div className="form-heading">
            <div className="welcome-icon"><Icon name="spark" size={20} /></div>
            <h2>{isSignup ? "Create your account" : "Welcome back"}</h2>
            <p>{isSignup ? "A better way to build starts with you." : "Pick up right where your team left off."}</p>
          </div>

          <button
            className="github-button"
            type="button"
            onClick={() => setNotice("GitHub sign-in is ready to connect when OAuth is configured.")}
          >
            <Icon name="github" size={19} />
            Continue with GitHub
          </button>

          <div className="divider"><span /> <span>or continue with email</span> <span /></div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <label htmlFor="email">Email address</label>
            <div className="input-wrap">
              <input
                autoComplete="email"
                id="email"
                name="email"
                placeholder="you@company.com"
                required
                type="email"
              />
              <span className="input-symbol" aria-hidden="true">@</span>
            </div>

            <div className="password-label">
              <label htmlFor="password">Password</label>
              {!isSignup && (
                <button className="text-button" type="button" onClick={() => setNotice("Password reset will be available when authentication is connected.")}>
                  Forgot password?
                </button>
              )}
            </div>
            <div className="input-wrap">
              <input
                autoComplete={isSignup ? "new-password" : "current-password"}
                id="password"
                minLength={8}
                name="password"
                placeholder="At least 8 characters"
                required
                type={showPassword ? "text" : "password"}
              />
              <button
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="visibility-button"
                onClick={() => setShowPassword((visible) => !visible)}
                type="button"
              >
                <Icon name={showPassword ? "eye-off" : "eye"} size={18} />
              </button>
            </div>

            {isSignup && (
              <label className="terms-row">
                <input required type="checkbox" />
                <span>I agree to the <a href="#terms">Terms of Service</a> and <a href="#privacy">Privacy Policy</a>.</span>
              </label>
            )}

            {!isSignup && (
              <label className="remember-row">
                <input type="checkbox" />
                <span>Keep me signed in</span>
              </label>
            )}

            <button className="submit-button" type="submit">
              <span>{isSignup ? "Create account" : "Sign in to PairSpace"}</span>
              <Icon name="arrow" size={18} />
            </button>
            {notice && <p className="form-notice" role="status">{notice}</p>}
          </form>

          <p className="switch-mode">
            {isSignup ? "Already have an account?" : "New to PairSpace?"}
            <button className="text-button switch-button" onClick={() => changeMode(isSignup ? "login" : "signup")} type="button">
              {isSignup ? "Sign in" : "Create an account"}
            </button>
          </p>

          <div className="form-bottom">
            <span><span className="lock-icon" /> Your code stays yours. Always encrypted.</span>
            <a href="#help">Need help?</a>
          </div>
        </div>
        <div className="mobile-footer">© 2026 PairSpace <span>·</span> Built for better collaboration</div>
      </section>
    </main>
  );
}

export default App;
