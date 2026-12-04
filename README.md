# PairSpace

A responsive React frontend for a real-time collaborative coding platform, starting with a sign-in and account-creation experience. The workspace preview is illustrative; authentication, live sessions, code execution, and persistence are not connected to a backend yet.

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

## Project files

| File | Details |
| --- | --- |
| `.gitignore` | Excludes installed dependencies, build output, and local environment files from version control. |
| `README.md` | Project overview, setup and build instructions, file inventory, and current feature scope. |
| `index.html` | Browser document shell, responsive viewport, theme color, and app mount element. |
| `package.json` | Project metadata, React/Vite dependencies, and npm scripts for development, production builds, and preview. |
| `package-lock.json` | Exact dependency versions for repeatable npm installs. |
| `vite.config.js` | Vite configuration with the official React plugin. |
| `src/main.jsx` | React entry point; mounts the app and imports the global stylesheet. |
| `src/App.jsx` | Login and account-creation form, password visibility toggle, form validation, and frontend-only submission feedback. Also contains the illustrative collaborative editor preview and inline icons. |
| `src/styles.css` | Responsive page layout, typography, editor mockup, form states, focus styles, and mobile breakpoints. |
| `src/` | Application source directory containing the React entry point, page component, and styles. |
| `dist/` | Generated production assets created by `npm run build`; excluded from Git. |
| `node_modules/` | Locally installed npm dependencies; excluded from Git. |

## Current scope

- Switch between sign-in and create-account modes.
- Validate required email and password fields in the browser.
- Toggle password visibility and show an explicit notice when a form is submitted.
- Display a responsive, illustrative collaborative coding workspace.
- No credentials are sent or stored. Connect an authentication provider before using this as a real login.
