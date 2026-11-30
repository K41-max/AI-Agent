import Database from "better-sqlite3";
import path from "node:path";

const dbPath = path.join(process.env.DATA_DIR || "/tmp", "app.db");
export const db = new Database(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS learn_history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    subject TEXT NOT NULL,
    question TEXT NOT NULL,
    user_answer TEXT,
    correct INTEGER,
    feedback TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS security_jobs (
    id TEXT PRIMARY KEY,
    target TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'queued',
    result TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
`);