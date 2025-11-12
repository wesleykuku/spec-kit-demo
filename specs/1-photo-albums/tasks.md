---
description: "Task list for Photo Albums feature"
---

# Tasks: Photo Albums

**Input**: Design documents from `/specs/1-photo-albums/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

## Phase 1: Setup (Project initialization)

- [ ] T001 Initialize Vite project and create project structure (src/, public/, tests/, assets/) — `package.json`, `index.html`, `src/main.js`
- [ ] T002 [P] Install minimal dependencies: `vite`, `sql.js` (or `sql.js-httpvfs`), and dev tooling (eslint, prettier) — update `package.json`
- [ ] T003 Create base HTML and CSS files: `public/index.html`, `src/styles/global.css`, `src/main.js`
- [ ] T004 [P] Add project lint and format configuration files: `.eslintrc`, `.prettierrc`
- [ ] T005 Create a simple Vite dev script and npm scripts: `dev`, `build`, `preview` in `package.json`
- [ ] T006 [P] Add README with quickstart notes and developer instructions — `README.md`

## Phase 2: Foundational (Blocking prerequisites)

**Purpose**: Core infra that MUST be complete before ANY user story implementation

- [ ] T007 Create SQLite schema and initialization code for client-side sql.js — `src/db/schema.sql`, `src/services/db.js`
- [ ] T008 [P] Implement thumbnail generation utility (client-side canvas) — `src/utils/thumbnail.js`
- [ ] T009 Implement photo indexing/importer that reads files and extracts metadata (EXIF) — `src/services/indexer.js`
- [ ] T010 [P] Implement persistence helper to save/load album ordering to SQLite — `src/services/persistence.js`
- [ ] T011 Configure lazy-loading helper using IntersectionObserver — `src/utils/lazyload.js`
- [ ] T012 [P] Add basic CI workflow to run lint and unit tests on PRs — `.github/workflows/ci.yml`
- [ ] T013 Create initial DB migration / seed script for testing — `tests/fixtures/seed_db.sql`

**Checkpoint**: Foundation ready — user story implementation can begin

## Phase 3: User Story 1 - Create and view albums (Priority: P1) 🎯 MVP

**Goal**: Index photos and display albums grouped by date (default: month)

**Independent Test**: Given a folder of photos with created dates, albums render grouped by month with cover photo and count.

### Tests (required for P1)

- [ ] T014 [P] [US1] Add unit tests for grouping logic (tests/unit/test_grouping.js) — ensure day/month/year behavior and unknown-date handling
- [ ] T015 [US1] Add integration test for albums list rendering in a headless browser (tests/integration/test_albums_list.js)

### Implementation for User Story 1

- [ ] T016 [P] [US1] Implement `Album` model and helpers — `src/models/album.js`
- [ ] T017 [P] [US1] Implement `Photo` model and thumbnail storage logic — `src/models/photo.js`
- [ ] T018 [US1] Implement indexing pipeline to insert photos into DB and create albums — `src/services/indexer.js` (extend T009)
- [ ] T019 [US1] Implement albums list UI component — `src/ui/albumsList.js`, markup in `src/components/albums-list.html`, styles in `src/styles/albums.css`
- [ ] T020 [US1] Add representative cover selection logic (first or curated) — `src/services/coverSelector.js`
- [ ] T021 [US1] Wire albums list to DB and render on `src/main.js` load — `src/main.js`
- [ ] T022 [US1] Add empty-state UI and copy for no-photos scenario — `src/components/empty-state.html`

**Checkpoint**: Albums can be created and viewed independently

## Phase 4: User Story 2 - Re-organize albums via drag & drop (Priority: P1)

**Goal**: Allow users to reorder albums on the main page and persist the order

**Independent Test**: Dragging an album to a new position updates UI and persists new ordering; ordering survives page reload.

### Tests (required for P1)

- [ ] T023 [US2] Add unit tests for order persistence helper (tests/unit/test_order_persistence.js)
- [ ] T024 [US2] Add end-to-end test for drag & drop reorder persistence (tests/integration/test_reorder_persistence.js)

### Implementation for User Story 2

- [ ] T025 [P] [US2] Implement drag-and-drop UI handlers for desktop using HTML5 DnD — `src/ui/dragdrop.js`
- [ ] T026 [P] [US2] Implement reorder mode for touch devices (long-press + drag) — `src/ui/reorder-mode.js`
- [ ] T027 [US2] Implement persistence API call to save album `position` into SQLite — extend `src/services/persistence.js`
- [ ] T028 [US2] Add UI feedback for save success/failure and rollback on failure — `src/ui/notifications.js`

**Checkpoint**: Albums reordering implemented and tested

## Phase 5: User Story 3 - Album detail and tile preview (Priority: P1)

**Goal**: Provide a responsive tile grid of photos inside an album and lightbox preview

**Independent Test**: Opening an album shows tiles; clicking a tile opens lightbox with next/prev navigation.

### Tests (required for P1)

- [ ] T029 [P] [US3] Add unit tests for tile layout calculations and responsive breakpoints (tests/unit/test_tile_layout.js)
- [ ] T030 [US3] Add integration test for album detail UI and lightbox navigation (tests/integration/test_album_detail.js)

### Implementation for User Story 3

- [ ] T031 [P] [US3] Implement tile grid UI component with responsive sizing — `src/ui/tileGrid.js`, styles in `src/styles/tile-grid.css`
- [ ] T032 [US3] Implement lightbox/preview component with keyboard support — `src/ui/lightbox.js`, markup `src/components/lightbox.html`
- [ ] T033 [US3] Wire lazy-loading for thumbnails into tile grid — `src/ui/tileGrid.js` (use `src/utils/lazyload.js`)
- [ ] T034 [US3] Add accessibility attributes: ARIA labels, focus management for lightbox — update `src/components/lightbox.html`

**Checkpoint**: Album detail and tile preview implemented

## Phase N: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T035 [P] Documentation updates: feature README, architecture notes — `docs/photo-albums.md`
- [ ] T036 Code cleanup and refactoring — `src/` (identify files during code review)
- [ ] T037 [P] Performance optimizations: measure and add virtualized tile lists if needed — `src/ui/` and tests/perf/
- [ ] T038 [P] Accessibility audit and fixes — `a11y/` notes and updates to `src/components/`
- [ ] T039 [P] Add E2E smoke tests for core flows (import → view → reorder → preview) — `tests/e2e/smoke_spec.js`
- [ ] T040 Release notes and version bump for the feature — `CHANGELOG.md`

## Dependencies & Execution Order

- Setup (Phase 1) must be completed first (T001-T006)
- Foundational (Phase 2) must be completed before User Story phases (T007-T013)
- US1 (Phase 3) should be implemented first as MVP; US2 and US3 can proceed in parallel with caution

### Story mapping and dependencies

- US1 depends on: T007, T008, T009, T011
- US2 depends on: T007, T010
- US3 depends on: T007, T008, T011

## Parallel Opportunities

- Install and lint configuration tasks can run in parallel (T002, T004)
- Model implementation tasks across stories can run in parallel (T016, T017, T025)
- Tests marked [P] can run in parallel once code scaffolding exists

## Total tasks

- Total task count: 40
- Tasks per user story:
  - US1: 9 tasks (T014-T022)
  - US2: 6 tasks (T023-T028)
  - US3: 6 tasks (T029-T034)
  - Setup/Foundation/Polish: 19 tasks (T001-T013, T035-T040)

## Independent test criteria (summary)

- US1: Unit tests must validate grouping logic and unknown-date handling; integration test must verify albums render grouped by month and show cover/count.
- US2: Order persistence unit tests must validate position storage; E2E must verify reorder persists across reloads and rollback on failure.
- US3: Tile layout unit tests must validate responsive breakpoints; integration test must verify lightbox navigation and accessibility.

## Suggested MVP

- Implement Phase 1 + Phase 2 + User Story 1 (T001-T022). Deliver a working app that indexes photos, groups into monthly albums, and renders album tiles.

## Notes

- Tests are required for P1 stories per project constitution.
- All tasks include exact file paths to maintain traceability for implementers.
