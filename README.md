# PairSpace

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

## Project files

| File | Details |
| --- | --- |
| `.gitignore` | Excludes installed dependencies, build output, and local environment files from version control. |
| `README.md` | Project overview, setup and build instructions, file inventory, and current feature scope. |
| `LICENSE` | MIT License for use, modification, and distribution of this project. |
| `index.html` | Browser document shell, responsive viewport, theme color, and app mount element. |
| `package.json` | Project metadata, React/Vite, syntax-highlighting and ZIP dependencies, plus npm scripts for development, production builds, and preview. |
| `package-lock.json` | Exact dependency versions for repeatable npm installs. |
| `vite.config.js` | Vite configuration with the official React plugin. |
| `src/main.jsx` | React entry point; mounts the app and imports the global stylesheet. |
| `src/App.jsx` | Login and account-creation form, post-login coding workspace, local workspace persistence, nested file/folder management, file search, syntax highlighting, ZIP downloads, terminal/run feedback, and collaboration UI. |
| `src/styles.css` | Responsive login and coding workspace layouts, explorer controls, file/folder dialogs, syntax-highlighted editor, form states, focus styles, and mobile breakpoints. |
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
- Toggle the terminal, see preview-only run feedback, and explore the team panel.
- No credentials are sent or stored. Connect an authentication provider before using this as a real login.
- Workspace storage is limited to the current browser and email address. Add a backend for cross-device persistence, real-time collaboration, invitations, and code execution.

## License

This project is licensed under the [MIT License](LICENSE).
