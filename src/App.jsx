import { useEffect, useRef, useState } from "react";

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
  if (name === "close") {
    return (
      <svg {...common}>
        <path d="m18 6-12 12M6 6l12 12" />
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

const fileLanguages = [
  { id: "javascript", name: "JavaScript", extension: "js" },
  { id: "jsx", name: "JSX", extension: "jsx" },
  { id: "typescript", name: "TypeScript", extension: "ts" },
  { id: "tsx", name: "TSX", extension: "tsx" },
  { id: "python", name: "Python", extension: "py" },
  { id: "java", name: "Java", extension: "java" },
  { id: "c", name: "C", extension: "c" },
  { id: "cpp", name: "C++", extension: "cpp" },
  { id: "csharp", name: "C#", extension: "cs" },
  { id: "go", name: "Go", extension: "go" },
  { id: "rust", name: "Rust", extension: "rs" },
  { id: "php", name: "PHP", extension: "php" },
  { id: "ruby", name: "Ruby", extension: "rb" },
  { id: "swift", name: "Swift", extension: "swift" },
  { id: "kotlin", name: "Kotlin", extension: "kt" },
  { id: "dart", name: "Dart", extension: "dart" },
  { id: "html", name: "HTML", extension: "html" },
  { id: "css", name: "CSS", extension: "css" },
  { id: "scss", name: "SCSS", extension: "scss" },
  { id: "sql", name: "SQL", extension: "sql" },
  { id: "shell", name: "Shell", extension: "sh" },
  { id: "json", name: "JSON", extension: "json" },
  { id: "yaml", name: "YAML", extension: "yml" },
  { id: "markdown", name: "Markdown", extension: "md" },
  { id: "r", name: "R", extension: "r" },
  { id: "lua", name: "Lua", extension: "lua" },
  { id: "perl", name: "Perl", extension: "pl" },
  { id: "scala", name: "Scala", extension: "scala" },
  { id: "haskell", name: "Haskell", extension: "hs" },
  { id: "elixir", name: "Elixir", extension: "ex" },
  { id: "custom", name: "Other / custom extension", extension: "" },
];

const languageNamesByExtension = new Map(
  fileLanguages
    .filter((language) => language.extension)
    .map((language) => [language.extension, language.name]),
);

function getLanguageForFile(fileName) {
  const extension = fileName.includes(".") ? fileName.split(".").pop().toLowerCase() : "";
  return languageNamesByExtension.get(extension) || (extension ? `${extension.toUpperCase()} text` : "Plain text");
}

function getFileKind(fileName) {
  const extension = fileName.includes(".") ? fileName.split(".").pop().toLowerCase() : "";
  if (extension === "jsx" || extension === "js") return "jsx";
  if (extension === "css") return "css";
  if (extension === "md") return "md";
  return "generic";
}

function getFileBadge(fileName) {
  const extension = fileName.includes(".") ? fileName.split(".").pop() : "";
  if (extension === "js" || extension === "jsx") return "JS";
  if (extension === "md") return "M";
  if (extension === "css") return "#";
  return extension.slice(0, 2).toUpperCase() || "TXT";
}

const packageManagers = [
  { id: "npm", label: "npm · JavaScript / TypeScript" },
  { id: "pip", label: "pip · Python" },
  { id: "cargo", label: "Cargo · Rust" },
  { id: "maven", label: "Maven · Java" },
];

function Workspace({ email, onSignOut }) {
  const [activeFile, setActiveFile] = useState(workspaceFiles[0].name);
  const [fileContents, setFileContents] = useState(() =>
    Object.fromEntries(workspaceFiles.map((file) => [file.name, file.code])),
  );
  const [terminalOpen, setTerminalOpen] = useState(true);
  const [runMessage, setRunMessage] = useState("Ready when you are.");
  const [workspaceNotice, setWorkspaceNotice] = useState("");
  const [inviteDialogOpen, setInviteDialogOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteError, setInviteError] = useState("");
  const [invitees, setInvitees] = useState([]);
  const [workspaceLoaded, setWorkspaceLoaded] = useState(false);
  const [workspaceReady, setWorkspaceReady] = useState(false);
  const [saveStatus, setSaveStatus] = useState("Loading saved files…");
  const [dependencies, setDependencies] = useState([]);
  const [fileDialogOpen, setFileDialogOpen] = useState(false);
  const [fileBaseName, setFileBaseName] = useState("untitled");
  const [fileLanguage, setFileLanguage] = useState("javascript");
  const [customExtension, setCustomExtension] = useState("");
  const [fileError, setFileError] = useState("");
  const [libraryDialogOpen, setLibraryDialogOpen] = useState(false);
  const [packageManager, setPackageManager] = useState("npm");
  const [libraryName, setLibraryName] = useState("");
  const [libraryVersion, setLibraryVersion] = useState("latest");
  const [libraryError, setLibraryError] = useState("");
  const saveQueue = useRef(Promise.resolve());

  const selectedFile = { name: activeFile, type: getFileKind(activeFile) };
  const lines = fileContents[activeFile].split("\n").length;

  useEffect(() => {
    let active = true;

    async function loadWorkspace() {
      try {
        const response = await fetch("/api/workspace/files");
        const result = await response.json().catch(() => ({}));
        if (!response.ok) {
          throw new Error(result.error || "Could not load your saved workspace.");
        }

        if (active) {
          if (result.files) {
            setFileContents((current) => ({ ...current, ...result.files }));
          }
          setDependencies(result.dependencies || []);
          setWorkspaceReady(true);
          setSaveStatus("Saved to MongoDB");
        }
      } catch (error) {
        if (active) {
          setWorkspaceNotice(`Could not load saved files: ${error.message}`);
          setSaveStatus("Not saved");
        }
      } finally {
        if (active) setWorkspaceLoaded(true);
      }
    }

    loadWorkspace();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!workspaceLoaded || !workspaceReady) return undefined;

    let active = true;
    const timeout = setTimeout(() => {
      setSaveStatus("Saving…");
      const save = async () => {
        const response = await fetch("/api/workspace/files", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ files: fileContents, dependencies }),
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok) {
          throw new Error(result.error || "Could not save your workspace.");
        }
      };

      saveQueue.current = saveQueue.current.catch(() => {}).then(save);
      saveQueue.current.then(
        () => {
          if (active) {
            setSaveStatus("Saved to MongoDB");
            setWorkspaceNotice("");
          }
        },
        (error) => {
          if (active) {
            setSaveStatus("Save failed");
            setWorkspaceNotice(`Your changes could not be saved: ${error.message}`);
          }
        },
      );
    }, 500);

    return () => {
      active = false;
      clearTimeout(timeout);
    };
  }, [dependencies, fileContents, workspaceLoaded, workspaceReady]);

  function openFileDialog() {
    setFileError("");
    setFileBaseName("untitled");
    setFileLanguage("javascript");
    setCustomExtension("");
    setFileDialogOpen(true);
  }

  function createFile(event) {
    event.preventDefault();
    const language = fileLanguages.find((option) => option.id === fileLanguage);
    const extension = language?.id === "custom"
      ? customExtension.trim().replace(/^\./, "")
      : language?.extension;
    const baseName = fileBaseName.trim();

    if (
      !/^[A-Za-z0-9][A-Za-z0-9._+-]{0,80}$/.test(baseName) ||
      baseName.includes("..") ||
      baseName.endsWith(".")
    ) {
      setFileError("Use a simple file name without folders or special characters.");
      return;
    }

    if (!extension || !/^[A-Za-z0-9]{1,12}$/.test(extension)) {
      setFileError("Enter a file extension using 1–12 letters or numbers.");
      return;
    }

    const fileName = `${baseName}.${extension}`;
    if (Object.hasOwn(fileContents, fileName)) {
      setFileError(`${fileName} already exists in this project.`);
      return;
    }
    if (Object.keys(fileContents).length >= 100) {
      setFileError("This project already has the maximum of 100 files.");
      return;
    }

    setFileContents((current) => ({ ...current, [fileName]: "" }));
    setActiveFile(fileName);
    setFileDialogOpen(false);
  }

  function addLibrary(event) {
    event.preventDefault();
    const name = libraryName.trim();
    const version = libraryVersion.trim();
    const validName = packageManager === "npm"
      ? /^(?:@[a-z0-9][a-z0-9._-]*\/)?[a-z0-9][a-z0-9._-]*$/.test(name)
      : packageManager === "pip"
        ? /^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(name)
        : packageManager === "cargo"
          ? /^[A-Za-z0-9][A-Za-z0-9_-]*$/.test(name)
          : /^[A-Za-z0-9_.-]+:[A-Za-z0-9_.-]+$/.test(name);
    const duplicate = dependencies.some((dependency) =>
      dependency.manager === packageManager && dependency.name.toLowerCase() === name.toLowerCase(),
    );

    if (!name || !version) {
      setLibraryError("Enter a library name and version.");
      return;
    }
    if (!validName || !/^[A-Za-z0-9*^~<>=.!+,| -]{1,64}$/.test(version)) {
      setLibraryError("Check the library name and version format for this package manager.");
      return;
    }
    if (duplicate) {
      setLibraryError(`${name} is already listed for ${packageManager}.`);
      return;
    }
    if (dependencies.length >= 100) {
      setLibraryError("This project already has the maximum of 100 libraries.");
      return;
    }

    setDependencies((current) => [...current, { manager: packageManager, name, version }]);
    setLibraryDialogOpen(false);
    setLibraryName("");
    setLibraryVersion("latest");
    setLibraryError("");
    setWorkspaceNotice(`${name} was added to the ${packageManager} dependency list.`);
  }

  function inviteCollaborator() {
    setInviteEmail("");
    setInviteError("");
    setWorkspaceNotice("");
    setInviteDialogOpen(true);
  }

  function addInvitee(address) {
    const normalizedEmail = address.trim().toLowerCase();

    if (normalizedEmail === email?.trim().toLowerCase()) {
      setInviteError("That email is already in this workspace.");
      return;
    }

    if (invitees.some((invitee) => invitee.email === normalizedEmail)) {
      setInviteError("That person is already on the invite list.");
      return;
    }

    setInvitees((current) => [...current, { email: normalizedEmail }]);
    setInviteDialogOpen(false);
    setInviteEmail("");
    setInviteError("");
    setWorkspaceNotice(`${normalizedEmail} was added to pending invites in this preview.`);
  }

  function handleInviteSubmit(event) {
    event.preventDefault();
    addInvitee(inviteEmail);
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
        <button className="toolbar-action" onClick={openFileDialog} type="button">+ File</button>
        <button className="toolbar-action" onClick={() => {
          setLibraryError("");
          setLibraryDialogOpen(true);
        }} type="button">+ Library</button>
        <div className="topbar-spacer" />
        <div className="workspace-presence">
          <span className="presence-dot" />
          <span className="presence-label">Your workspace</span>
          <div className="workspace-avatars" aria-label={`You and ${invitees.length} pending invite${invitees.length === 1 ? "" : "s"}`}>
            <span className="presence-avatar current-avatar">{(email?.[0] || "Y").toUpperCase()}</span>
            {invitees.map((invitee) => (
              <span className="presence-avatar invitee-avatar" key={invitee.email} title={`${invitee.email} (pending)`}>
                {invitee.email[0].toUpperCase()}
              </span>
            ))}
            <button className="presence-avatar add-avatar" onClick={inviteCollaborator} title="Invite a collaborator" type="button">+</button>
          </div>
        </div>
        <button className="invite-button" onClick={inviteCollaborator} type="button">Invite</button>
        <button
          className="profile-button"
          onClick={async () => {
            try {
              await onSignOut();
            } catch (error) {
              setWorkspaceNotice(error.message);
            }
          }}
          title="Sign out"
          type="button"
        >
          {(email?.[0] || "Y").toUpperCase()}
        </button>
      </header>

      <div className="workspace-main">
        <aside className="file-sidebar">
          <div className="sidebar-heading">
            <span>EXPLORER</span>
            <button onClick={openFileDialog} type="button" aria-label="Add file">+</button>
          </div>
          <button className="project-folder" type="button">
            <span className="folder-caret">⌄</span>
            <span className="folder-icon">▰</span>
            <span>MY-FIRST-PROJECT</span>
          </button>
          <div className="file-list">
            {Object.keys(fileContents).map((fileName) => (
              <button
                className={`file-item${activeFile === fileName ? " active" : ""}`}
                key={fileName}
                onClick={() => setActiveFile(fileName)}
                type="button"
              >
                <span className={`file-type file-type-${getFileKind(fileName)}`}>{getFileBadge(fileName)}</span>
                <span>{fileName}</span>
                {fileName !== activeFile && <span className="file-dot" />}
              </button>
            ))}
          </div>
          <div className="dependency-heading">
            <span>DEPENDENCIES</span>
            <button
              aria-label="Add library"
              onClick={() => {
                setLibraryError("");
                setLibraryDialogOpen(true);
              }}
              type="button"
            >
              +
            </button>
          </div>
          <div className="dependency-list">
            {dependencies.map((dependency) => (
              <div className="dependency-item" key={`${dependency.manager}:${dependency.name}`}>
                <span className={`manager-badge manager-${dependency.manager}`}>{dependency.manager.slice(0, 2).toUpperCase()}</span>
                <span className="dependency-details"><b>{dependency.name}</b><small>{dependency.manager} · {dependency.version}</small></span>
                <button
                  aria-label={`Remove ${dependency.name}`}
                  onClick={() => setDependencies((current) => current.filter((entry) => (
                    entry.manager !== dependency.manager || entry.name !== dependency.name
                  )))}
                  type="button"
                >
                  ×
                </button>
              </div>
            ))}
            <button
              className="add-dependency-row"
              onClick={() => {
                setLibraryError("");
                setLibraryDialogOpen(true);
              }}
              type="button"
            >
              <span>+</span> Add a library
            </button>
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
                <span className={`file-type file-type-${getFileKind(activeFile)}`}>{getFileBadge(activeFile)}</span>
                {activeFile}
                <span className="tab-save-indicator" title="File changes auto-save to your private MongoDB workspace">●</span>
              </div>
            <div className="editor-tab-spacer" />
            <span className="branch-label"><span>⑂</span> main</span>
          </div>
          <div className="editor-breadcrumb"><span>my-first-project</span><span>/</span><b>{selectedFile.name}</b></div>
          <div className="code-editor">
            <div className="line-numbers" aria-hidden="true">
              {Array.from({ length: lines }, (_, index) => <span key={index}>{index + 1}</span>)}
            </div>
            <textarea
              aria-label={`Edit ${selectedFile.name}`}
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
            <span className="workspace-save-status" role="status">{saveStatus}</span>
            <span className="statusbar-spacer" />
            <span>{getLanguageForFile(selectedFile.name)}</span>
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
          {invitees.length > 0 && (
            <section className="pending-invites">
              <div className="members-heading"><span>PENDING INVITES</span><span>{invitees.length}</span></div>
              {invitees.map((invitee) => (
                <div className="member-row pending-member" key={invitee.email}>
                  <span className="member-avatar invitee-avatar">{invitee.email[0].toUpperCase()}</span>
                  <span className="member-details"><b>{invitee.email.split("@")[0]}</b><small>{invitee.email}</small></span>
                  <span className="pending-badge">Pending</span>
                </div>
              ))}
            </section>
          )}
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
      {fileDialogOpen && (
        <div
          className="invite-dialog-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setFileDialogOpen(false);
          }}
        >
          <section
            aria-describedby="file-dialog-description"
            aria-labelledby="file-dialog-title"
            aria-modal="true"
            className="invite-dialog project-dialog"
            onKeyDown={(event) => {
              if (event.key === "Escape") setFileDialogOpen(false);
            }}
            role="dialog"
          >
            <button aria-label="Cancel file creation" className="invite-dialog-close" onClick={() => setFileDialogOpen(false)} type="button">
              <Icon name="close" size={15} />
            </button>
            <div className="invite-dialog-icon">＋</div>
            <h2 id="file-dialog-title">Create a file</h2>
            <p id="file-dialog-description">Add source files in any language. Choose a common language or use a custom extension.</p>
            <form onSubmit={createFile}>
              <label htmlFor="file-language">Language</label>
              <select id="file-language" onChange={(event) => setFileLanguage(event.target.value)} value={fileLanguage}>
                {fileLanguages.map((language) => <option key={language.id} value={language.id}>{language.name}</option>)}
              </select>
              <label htmlFor="file-base-name">File name</label>
              <div className="new-file-name">
                <input
                  autoFocus
                  id="file-base-name"
                  maxLength={81}
                  onChange={(event) => setFileBaseName(event.target.value)}
                  required
                  value={fileBaseName}
                />
                <span>.{fileLanguages.find((language) => language.id === fileLanguage)?.extension || customExtension || "extension"}</span>
              </div>
              {fileLanguage === "custom" && (
                <>
                  <label htmlFor="custom-extension">Custom extension</label>
                  <input
                    id="custom-extension"
                    maxLength={12}
                    onChange={(event) => setCustomExtension(event.target.value)}
                    placeholder="e.g. zig"
                    required
                    value={customExtension}
                  />
                </>
              )}
              {fileError && <p className="invite-error" role="alert">{fileError}</p>}
              <div className="invite-dialog-actions">
                <button className="invite-cancel-button" onClick={() => setFileDialogOpen(false)} type="button">
                  <Icon name="close" size={13} /> Cancel
                </button>
                <button className="invite-submit-button" type="submit">Create file</button>
              </div>
            </form>
            <div className="invite-preview-note">Files are editable as plain text and saved to your private MongoDB workspace.</div>
          </section>
        </div>
      )}
      {libraryDialogOpen && (
        <div
          className="invite-dialog-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setLibraryDialogOpen(false);
          }}
        >
          <section
            aria-describedby="library-dialog-description"
            aria-labelledby="library-dialog-title"
            aria-modal="true"
            className="invite-dialog project-dialog"
            onKeyDown={(event) => {
              if (event.key === "Escape") setLibraryDialogOpen(false);
            }}
            role="dialog"
          >
            <button aria-label="Close add library dialog" className="invite-dialog-close" onClick={() => setLibraryDialogOpen(false)} type="button">×</button>
            <div className="invite-dialog-icon">＋</div>
            <h2 id="library-dialog-title">Add a library</h2>
            <p id="library-dialog-description">Choose a package manager and add a dependency to this project.</p>
            {dependencies.length > 0 && (
            <div className="library-current-list" aria-label="Current project dependencies">
              {dependencies.map((dependency) => (
                <div className="library-current-item" key={`${dependency.manager}:${dependency.name}`}>
                  <span><b>{dependency.name}</b><small>{dependency.manager} · {dependency.version}</small></span>
                  <button
                    aria-label={`Remove ${dependency.name}`}
                    onClick={() => setDependencies((current) => current.filter((entry) => (
                      entry.manager !== dependency.manager || entry.name !== dependency.name
                    )))}
                    type="button"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
            )}
            <form onSubmit={addLibrary}>
              <label htmlFor="package-manager">Package manager</label>
              <select id="package-manager" onChange={(event) => setPackageManager(event.target.value)} value={packageManager}>
              {packageManagers.map((manager) => <option key={manager.id} value={manager.id}>{manager.label}</option>)}
              </select>
              <label htmlFor="library-name">Library name</label>
              <input
                autoFocus
                id="library-name"
                maxLength={214}
                onChange={(event) => setLibraryName(event.target.value)}
                placeholder={packageManager === "maven" ? "group:artifact" : "e.g. requests"}
                required
                value={libraryName}
              />
              <label htmlFor="library-version">Version or range</label>
              <input
                id="library-version"
                maxLength={64}
                onChange={(event) => setLibraryVersion(event.target.value)}
                placeholder="latest or a version range"
                required
                value={libraryVersion}
              />
              {libraryError && <p className="invite-error" role="alert">{libraryError}</p>}
              <div className="invite-dialog-actions">
                <button className="invite-cancel-button" onClick={() => setLibraryDialogOpen(false)} type="button">Cancel</button>
                <button className="invite-submit-button" type="submit">Add library</button>
              </div>
            </form>
            <div className="invite-preview-note">This saves package metadata only. Installing or running packages needs a project runtime.</div>
          </section>
        </div>
      )}
      {inviteDialogOpen && (
        <div
          className="invite-dialog-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setInviteDialogOpen(false);
          }}
        >
          <section
            aria-describedby="invite-dialog-description"
            aria-labelledby="invite-dialog-title"
            aria-modal="true"
            className="invite-dialog"
            onKeyDown={(event) => {
              if (event.key === "Escape") setInviteDialogOpen(false);
            }}
            role="dialog"
          >
            <button
              aria-label="Close invite dialog"
              className="invite-dialog-close"
              onClick={() => setInviteDialogOpen(false)}
              type="button"
            >
              ×
            </button>
            <div className="invite-dialog-icon">＋</div>
            <h2 id="invite-dialog-title">Invite a teammate</h2>
            <p id="invite-dialog-description">Add someone to this workspace. They’ll appear in your pending invite list.</p>
            <form onSubmit={handleInviteSubmit}>
              <label htmlFor="invite-email">Email address</label>
              <input
                autoComplete="email"
                autoFocus
                id="invite-email"
                onChange={(event) => {
                  setInviteEmail(event.target.value);
                  setInviteError("");
                }}
                placeholder="teammate@company.com"
                required
                type="email"
                value={inviteEmail}
              />
              {inviteError && <p className="invite-error" role="alert">{inviteError}</p>}
              <div className="invite-dialog-actions">
                <button className="invite-cancel-button" onClick={() => setInviteDialogOpen(false)} type="button">Cancel</button>
                <button className="invite-submit-button" type="submit">Add to invite list</button>
              </div>
            </form>
            <div className="invite-preview-note">Preview only — invitations aren’t sent until a collaboration service is connected.</div>
          </section>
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
  const [authReady, setAuthReady] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);

  const isSignup = mode === "signup";

  useEffect(() => {
    let active = true;

    async function restoreSession() {
      try {
        const response = await fetch("/api/auth/me");
        if (response.status === 401) return;

        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.error || "Could not restore your session.");
        }

        if (active) {
          setActiveEmail(result.user.email);
          setSignedIn(true);
        }
      } catch {
        if (active) {
          setNotice("Can’t reach the app backend. Check your MySQL and MongoDB setup, then restart the app.");
        }
      } finally {
        if (active) setAuthReady(true);
      }
    }

    restoreSession();
    return () => {
      active = false;
    };
  }, []);

  if (signedIn) {
    return (
      <Workspace
        email={activeEmail}
        onSignOut={async () => {
          const response = await fetch("/api/auth/logout", { method: "POST" });
          if (!response.ok) {
            const result = await response.json().catch(() => ({}));
            throw new Error(result.error || "Could not sign out. Please try again.");
          }
          setSignedIn(false);
          setActiveEmail("");
        }}
      />
    );
  }

  if (!authReady) {
    return <main className="auth-loading">Checking your session…</main>;
  }

  function changeMode(nextMode) {
    setMode(nextMode);
    setNotice("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const credentials = {
      email: formData.get("email"),
      password: formData.get("password"),
      remember: formData.get("remember") === "on",
    };

    setAuthBusy(true);
    setNotice("");

    try {
      const response = await fetch(`/api/auth/${isSignup ? "register" : "login"}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.error || "Authentication failed. Please try again.");
      }

      setActiveEmail(result.user.email);
      setSignedIn(true);
    } catch (error) {
      setNotice(error instanceof TypeError
        ? "Can’t connect to the app backend. Check that the API, MySQL, and MongoDB are running."
        : error.message);
    } finally {
      setAuthBusy(false);
    }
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
                <button className="text-button" type="button" onClick={() => setNotice("Password reset is not set up yet. Contact your workspace administrator.")}>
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
                <input name="remember" type="checkbox" />
                <span>Keep me signed in</span>
              </label>
            )}

            <button className="submit-button" disabled={authBusy} type="submit">
              <span>{authBusy ? "Connecting…" : isSignup ? "Create account" : "Sign in to PairSpace"}</span>
              <Icon name="arrow" size={18} />
            </button>
            {notice && <p className="form-notice" role="alert">{notice}</p>}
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
