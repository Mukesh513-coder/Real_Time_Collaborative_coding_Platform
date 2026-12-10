# CodeShare

A responsive React frontend for a real-time collaborative coding platform. Sign in to open a starter coding workspace with editable sample files, a terminal panel, project navigation, and collaboration UI. Authentication, live sessions, code execution, and persistence are not connected to a backend yet.

## Requirements

- Node.js 18 or later
- npm

## Run locally

```bash
npm install
npm run dev
```

Vite prints the local development URL after the server starts.

## Production build

```bash
npm run build
npm run preview
```

## Deploy on Railway

1. Push this repository to GitHub and create a Railway project from the repository.
2. Railway detects the Node.js app, builds it with `npm run build`, and starts the production static server with `npm start`.
3. In the Railway service settings, set the health-check path to `/health` and generate a public domain.

The Railway Free plan currently includes $5 of monthly usage credits, one project, and up to three services. Services may sleep after inactivity and wake on a new request; custom domains are not included on the Free plan. Check [Railway pricing](https://railway.com/pricing) for current limits. This frontend uses browser-local storage and simulated sign-in; deploying it does not add real authentication, shared live editing, or a database.

## Project files

| File | Details |
| --- | --- |
| `.gitignore` | Excludes installed dependencies, build output, and local environment files from version control. |
| `README.md` | Project overview, setup and build instructions, file inventory, and current feature scope. |
| `LICENSE` | MIT License for use, modification, and distribution of this project. |
| `index.html` | Browser document shell, responsive viewport, theme color, and app mount element. |
| `package.json` | Project metadata, React/Vite, syntax highlighting, code parsing, diff, and ZIP dependencies, plus npm scripts for development, production builds, and preview. |
| `package-lock.json` | Exact dependency versions for repeatable npm installs. |
| `vite.config.js` | Vite configuration with the official React plugin. |
| `server.js` | Serves the production build, provides SPA route fallback and a Railway health-check endpoint, and listens on Railway's `PORT`. |
| `src/main.jsx` | React entry point; mounts the app and imports the global stylesheet. |
| `src/App.jsx` | Login and account-creation form, post-login coding workspace, local persistence, nested file/folder management, file search, syntax highlighting, checkpoints and diffs, pair timer, code-health checks, pinned review notes, ZIP downloads, and collaboration UI. |
| `src/styles.css` | Responsive login and coding workspace layouts, explorer controls, editor highlighting, health and pair panels, history and review-note dialogs, focus styles, and mobile breakpoints. |
| `src/` | Application source directory containing the React entry point, page component, and styles. |
| `dist/` | Generated production assets created by `npm run build`; excluded from Git. |
| `node_modules/` | Locally installed npm dependencies; excluded from Git. |

## Current scope

- Switch between sign-in and create-account modes.
- Validate required email and password fields in the browser.
- Toggle password visibility and show an explicit notice when a form is submitted.
- Open the coding workspace after submitting the sign-in or account-creation form.
- Edit the starter `App.jsx`, `styles.css`, and `README.md` files in the browser preview and switch between them.
- Add, rename, and delete files and nested folders from the explorer; workspace data is saved in browser storage per email address.
- Search workspace files, edit syntax-highlighted code, and download the project as a ZIP archive.
- Save and compare local file checkpoints, restore previous versions, and attach review notes to editor lines.
- Use a Driver/Navigator rotation timer and code-health checks for TODO/FIXME markers, long lines, trailing spaces, and JavaScript/TypeScript/JSON syntax.
- Toggle the terminal, see preview-only run feedback, and explore the team panel.
- No credentials are sent or stored. Connect an authentication provider before using this as a real login.
- Workspace storage, checkpoints, and review notes are saved in the current browser. The pair timer is session-local and resets on reload. Add a backend for cross-device persistence and real-time shared collaboration.

## License

This project is licensed under the [MIT License](LICENSE).
