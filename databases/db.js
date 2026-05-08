import Database from "better-sqlite3";

const db = new Database("data.db");
export default db;
db.prepare(`
    CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        completed INTEGER DEFAULT 0
    )
`).run();

console.log("Database initialized and tasks table created if it didn't exist.");