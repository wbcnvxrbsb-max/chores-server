const sqlite3 = require('sqlite3').verbose();
const path = require('path');

class Database {
  constructor() {
    this.db = new sqlite3.Database(
      path.join(__dirname, 'data', 'database.sqlite')
    );
    this.init();
  }

  init() {
    this.db.serialize(() => {
      // Users table
      this.db.run(`CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        role TEXT NOT NULL CHECK (role IN ('parent', 'child')),
        avatar_id TEXT,
        pin_hash TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )`);

      // Children table
      this.db.run(`CREATE TABLE IF NOT EXISTS children (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL REFERENCES users(id),
        name TEXT NOT NULL,
        avatar_id TEXT,
        chores TEXT,
        settings TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )`);

      // Chores table
      this.db.run(`CREATE TABLE IF NOT EXISTS chores (
        id TEXT PRIMARY KEY,
        child_name TEXT NOT NULL,
        description TEXT NOT NULL,
        category TEXT,
        points INTEGER DEFAULT 0,
        completed BOOLEAN DEFAULT FALSE,
        completed_at TIMESTAMP,
        completed_by TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )`);

      // Completion records
      this.db.run(`CREATE TABLE IF NOT EXISTS chore_completions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        kid_id TEXT NOT NULL,
        chore_id TEXT NOT NULL,
        completed_at TIMESTAMP NOT NULL,
        completed_by TEXT,
        timezone TEXT,
        week_start_date DATE GENERATED ALWAYS AS (date(completed_at, 'weekday 0', '-6 days')) STORED,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )`);
    });
  }

  // Database methods...
}

module.exports = new Database();
