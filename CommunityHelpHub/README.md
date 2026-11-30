# Community Help Hub — Phase 1 Starter

A ready-to-run MERN starter for Windows + VS Code. It includes a dark React dashboard, an Express API, and a local MongoDB connection.

## Requirements
- Node.js 20.19+ or 22.12+
- npm
- MongoDB Community Server installed and running locally
- VS Code

## 1. Extract and open
Extract `CommunityHelpHub_Phase1.zip`, then open the extracted `CommunityHelpHub` folder in VS Code.

## 2. Configure the backend
In a VS Code terminal:

```powershell
cd server
Copy-Item .env.example .env
npm install
```

The default `.env` uses `mongodb://127.0.0.1:27017/community_help_hub`. Change it only if your local MongoDB uses a different connection string or port.

## 3. Install the frontend
Open a second VS Code terminal:

```powershell
cd client
npm install
```

## 4. Start MongoDB
Make sure the Windows service **MongoDB Server** is running. You can check it using `Win + R` → `services.msc`.

If MongoDB was installed as a Windows service and is stopped, start it from Services. If you installed MongoDB without a service, start `mongod` using your installation's configured data directory.

## 5. Run the project
Terminal 1 — backend:

```powershell
cd server
npm run dev
```

Terminal 2 — frontend:

```powershell
cd client
npm run dev
```

Open the Vite URL printed in the terminal, usually http://localhost:5173.

## 6. Test the API
Open http://localhost:5000/api/health. You should see JSON with `"status": "ok"`. When MongoDB is running, `"database"` should be `"connected"`.

The dashboard also displays the API and database connection status.

## Troubleshooting
- `mongosh is not recognized`: MongoDB Shell may not be installed or added to PATH. The app needs MongoDB Server, not the shell.
- `ECONNREFUSED 127.0.0.1:27017`: MongoDB Server is not running or uses another port.
- `EADDRINUSE`: another process is using port 5000 or 5173. Stop that process or change the port.
- `npm` or `node` not recognized: install Node.js LTS and reopen VS Code.
- If the browser shows an API error, check that the backend terminal is still running.

## Project layout
- `client/` — React + Vite frontend
- `server/` — Express API + Mongoose connection
- `.gitignore` — excludes dependencies and environment files

This is a Phase 1 foundation. Authentication, request CRUD, volunteer workflows, maps, and admin pages will be added in later phases.
