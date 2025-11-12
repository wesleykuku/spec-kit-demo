# Quickstart: Photo Albums (dev)

This project uses Vite and vanilla JavaScript. The app keeps images local and stores
metadata in a local SQLite database via sql.js (WASM).

## Prerequisites

- Node.js 18+ and npm

## Setup (developer)

1. Install dependencies:

```powershell
npm install
```

2. Start dev server:

```powershell
npm run dev
```

3. Open http://localhost:5173/ in your browser.

## Notes

- The app uses sql.js to run a SQLite instance in the browser. Thumbnails are
  generated client-side and stored in the database as blobs.
- For production packaging consider whether a packaged app (Electron) is needed for
  file-system access or large libraries.
