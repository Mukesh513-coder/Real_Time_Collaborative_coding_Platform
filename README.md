# PairSpace

A responsive React frontend for a real-time collaborative coding platform. Email/password registration and login use an Express API, with user records and sessions stored in MySQL. The coding workspace includes editable starter files, a terminal panel, project navigation, and collaboration UI.

## Requirements

- Node.js 18 or later
- npm
- MySQL 8 or later
- MongoDB 6 or later, or a MongoDB Atlas connection string

## Configure MySQL

```bash
mysql -u root -p < database/schema.sql
```

Create a dedicated database user in MySQL, replacing the password with a strong local secret:

```sql
CREATE USER 'codeshare_app'@'localhost' IDENTIFIED BY 'replace_with_a_strong_password';
GRANT SELECT, INSERT, UPDATE, DELETE ON codeshare.* TO 'codeshare_app'@'localhost';
```

Copy `.env.example` to `.env` and set `MYSQL_USER`, `MYSQL_PASSWORD`, and a unique random `SESSION_SECRET` of at least 32 characters. In PowerShell, use `Copy-Item .env.example .env`. Generate a secret with:

```bash
node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"
```

Set `MONGODB_URI` to your running local MongoDB or Atlas connection string. Keep `.env` private and never commit real credentials. The API checks its database connections before it starts and prints a configuration error if either database is unavailable.

## Run locally

```bash
npm install
npm run dev
```

This starts the Vite frontend and Express API together. The API uses MySQL for user accounts/sessions and MongoDB for each user's coding workspace. Vite proxies `/api` requests to the API.

The default MongoDB URI is `mongodb://127.0.0.1:27017/codeshare`. MongoDB creates the `codeshare` database and `workspaces` collection when the first user's files are saved.

## Production build

```bash
npm run build
npm start
```

The Express server serves the built frontend and API on the configured `PORT` (default `3001`). In production, set `NODE_ENV=production` and serve the app over HTTPS so the session cookie is secure.

## Project files

| File | Details |
| --- | --- |
| `.gitignore` | Excludes installed dependencies, build output, and local environment files from version control. |
| `.env.example` | Template for MySQL/MongoDB connections, server port, and session secret settings; copy to `.env` for local use. |
| `README.md` | Project overview, setup and build instructions, file inventory, and current feature scope. |
| `LICENSE` | MIT License for use, modification, and distribution of this project. |
| `index.html` | Browser document shell, responsive viewport, theme color, and app mount element. |
| `package.json` | Project metadata, React/Vite dependencies, and npm scripts for development, production builds, and preview. |
| `package-lock.json` | Exact dependency versions for repeatable npm installs. |
| `vite.config.js` | Vite configuration with the official React plugin. |
| `src/main.jsx` | React entry point; mounts the app and imports the global stylesheet. |
| `src/App.jsx` | Login and account-creation form connected to the API, session restoration, password visibility toggle, post-login code workspace with editable sample files, terminal/run feedback, team panel, and invite dialog. |
| `src/styles.css` | Responsive login and coding workspace layouts, typography, editor mockup, form states, focus styles, and mobile breakpoints. |
| `src/` | Application source directory containing the React entry point, page component, and styles. |
| `server/index.js` | Express API for registration, login, session restore/logout, MySQL-backed sessions, authenticated MongoDB workspace and dependency reads/writes, password hashing, and rate-limited auth requests. |
| `server/models/Workspace.js` | Mongoose schema for each account's private source files and dependency list. |
| `database/schema.sql` | Creates the MySQL `codeshare` database, `users` table, and MySQL-backed `sessions` table. |
| `dist/` | Generated production assets created by `npm run build`; excluded from Git. |
| `node_modules/` | Locally installed npm dependencies; excluded from Git. |

## Current scope

- Switch between sign-in and create-account modes.
- Register and sign in using email and password; credentials are validated by the server.
- Store normalized email addresses and bcrypt password hashes in MySQL; passwords are never stored as plaintext.
- Keep login sessions in MySQL and an HTTP-only, same-site cookie; restore sessions after a page refresh.
- Rate limit login and registration requests.
- Save each signed-in user's workspace files in MongoDB, isolated by the account ID.
- Auto-save editor changes to MongoDB and restore them when the same user signs in again.
- Create source files for common languages or any custom file extension; the current editor is plain text.
- Add and remove npm, pip, Cargo, and Maven dependencies; the list is stored with that user's MongoDB workspace.
- Toggle password visibility and show an explicit notice when a form is submitted.
- Open the coding workspace after submitting the sign-in or account-creation form.
- Edit the starter `App.jsx`, `styles.css`, and `README.md` files in the browser preview and switch between them.
- Toggle the terminal, see preview-only run feedback, and explore the team panel.
- Add email addresses to the local pending-invites list from the invite dialog; actual invitation delivery requires a collaboration backend.
- Dependency entries are project metadata only; packages are not installed and code is not executed.
- Pending invites are held in page memory only. Real-time collaboration, invitation delivery, and code execution still need backend services.

## License

This project is licensed under the [MIT License](LICENSE).
