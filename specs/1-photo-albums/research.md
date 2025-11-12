# Research: Photo Albums

**Feature**: Photo Albums (specs/1-photo-albums)
**Created**: 2025-11-12

## Decisions

1. Persistence: Use SQLite in the browser via sql.js (SQLite compiled to WASM) as the primary
   persistence for photo metadata. Rationale: user explicitly requested SQLite and the
   application is client-first. sql.js provides a local SQLite engine in-browser without
   a server. Fallback: If sql.js is unsuitable, fall back to IndexedDB (browser-native).

2. Platform & Tooling: Vite-based single-page web app using vanilla HTML/CSS/JavaScript.
   Minimal dependencies: Vite dev server, sql.js for SQLite, and an optional tiny
   drag-and-drop helper only if native HTML5 DnD proves insufficient on touch devices.

3. Image handling & thumbnails: Generate thumbnails client-side using an offscreen
   canvas to avoid full-size image memory use. Store only thumbnail blobs/URIs in the
   SQLite DB; original image files remain on the user's device (not uploaded).

4. Grouping granularity: Default to MONTH grouping (e.g., Nov 2025), with a user
   control to switch to DAY or YEAR. Rationale: month grouping balances granularity and
   album count for typical photo libraries.

5. Drag & Drop: Prefer native HTML5 Drag and Drop on desktop and a "reorder mode"
   (long-press then drag) for mobile/touch to avoid adding heavy libraries.

6. Lazy loading & performance: Use IntersectionObserver to lazy-load thumbnails when
   tiles approach the viewport. For very large albums, use virtualized tile lists if
   performance testing shows need.

## Alternatives Considered

- Electron or native app with on-disk SQLite: better for true local files and large
  libraries, but increases distribution complexity. Chosen: web app for broadest reach.

- Server-side SQLite API: simpler storage but contradicts requirement "Images are not
  uploaded anywhere" and user's preference for local storage.

## Research Tasks

- Validate sql.js performance on large datasets (5000+ rows) and memory footprint
- Prototype thumbnail generation pipeline using canvas and verify quality/perf tradeoffs
- Test drag-and-drop behavior on iOS Safari (long-press limitations)

## Findings (to be filled by research tasks)

- Decision: sql.js chosen with IndexedDB fallback
- Decision: MONTH grouping default, user-selectable
- Decision: Native DnD + reorder mode for touch
