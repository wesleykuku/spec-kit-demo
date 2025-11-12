import initSqlJs from 'sql.js/dist/sql-wasm.js';

const STORAGE_KEY = 'photo_albums_db_v1';

let SQL = null;
let db = null;

async function init() {
  if (db) return db;
  if (!SQL) SQL = await initSqlJs({ locateFile: file => file });

  // Try to load from localStorage
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      const u8 = Uint8Array.from(atob(saved), c => c.charCodeAt(0));
      db = new SQL.Database(u8);
      return db;
    } catch (e) {
      console.warn('Failed to load saved DB, creating new', e);
    }
  }

  db = new SQL.Database();
  _createSchema(db);
  persist();
  return db;
}

function _createSchema(d) {
  const stmts = `
  CREATE TABLE IF NOT EXISTS photos (
    id TEXT PRIMARY KEY,
    file_name TEXT,
    created_at TEXT,
    thumbnail TEXT,
    width INTEGER,
    height INTEGER,
    size_bytes INTEGER
  );

  CREATE TABLE IF NOT EXISTS albums (
    id TEXT PRIMARY KEY,
    title TEXT,
    date_group TEXT,
    cover_photo_id TEXT,
    photo_count INTEGER DEFAULT 0,
    position INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS album_photo (
    id TEXT PRIMARY KEY,
    album_id TEXT,
    photo_id TEXT,
    position INTEGER DEFAULT 0
  );
  `;
  d.exec(stmts);
}

function persist() {
  if (!db) return;
  try {
    const data = db.export();
    // convert to base64
    const b64 = btoa(String.fromCharCode(...data));
    localStorage.setItem(STORAGE_KEY, b64);
  } catch (e) {
    console.error('Failed to persist DB', e);
  }
}

function run(sql, params = []) {
  if (!db) throw new Error('DB not initialized');
  return db.prepare(sql, params);
}

function all(query, params = []) {
  if (!db) throw new Error('DB not initialized');
  const stmt = db.prepare(query);
  try {
    stmt.bind(params);
    const rows = [];
    while (stmt.step()) rows.push(stmt.getAsObject());
    return rows;
  } finally {
    stmt.free();
  }
}

function runExec(sql) {
  if (!db) throw new Error('DB not initialized');
  db.exec(sql);
}

export default { init, persist, run, all, runExec };
