const bcrypt = require('bcryptjs');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const db = new sqlite3.Database(
  path.join(__dirname, 'data', 'database.sqlite')
);

const setup = async () => {
  console.log('Setting up Chores Server...');

  // Create tables
  db.serialize(() => {
    // Users table
    db.run(`CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      role TEXT NOT NULL CHECK (role IN ('parent', 'child')),
      avatar_id TEXT,
      pin_hash TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`);

    // Children table
    db.run(`CREATE TABLE IF NOT EXISTS children (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id),
      name TEXT NOT NULL,
      avatar_id TEXT,
      chores TEXT,
      settings TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`);

    // Chores table
    db.run(`CREATE TABLE IF NOT EXISTS chores (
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
    db.run(`CREATE TABLE IF NOT EXISTS chore_completions (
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

  // Insert sample data
  db.serialize(() => {
    // Insert parent user
    const parentPin = '1234';
    const parentPinHash = bcrypt.hashSync(parentPin, 10);
    
    db.run(`INSERT INTO users (id, name, role, pin_hash) VALUES (?, ?, ?, ?)`,
      ['parent_1', 'Parent', 'parent', parentPinHash]);

    // Insert children
    db.run(`INSERT INTO users (id, name, role, avatar_id) VALUES (?, ?, ?, ?)`,
      ['kid_1', 'Emma', 'child', 'bear']);
    db.run(`INSERT INTO users (id, name, role, avatar_id) VALUES (?, ?, ?, ?)`,
      ['kid_2', 'Liam', 'child', 'cat']);
    db.run(`INSERT INTO users (id, name, role, avatar_id) VALUES (?, ?, ?, ?)`,
      ['kid_3', 'Noah', 'child', 'dog']);

    // Insert chores
    db.run(`INSERT INTO chores (id, child_name, description, category, points) VALUES (?, ?, ?, ?, ?)`,
      ['chore_1', 'Emma', 'Make bed', 'morning', 5]);
    db.run(`INSERT INTO chores (id, child_name, description, category, points) VALUES (?, ?, ?, ?, ?)`,
      ['chore_2', 'Emma', 'Brush teeth', 'morning', 3]);
    db.run(`INSERT INTO chores (id, child_name, description, category, points) VALUES (?, ?, ?, ?, ?)`,
      ['chore_3', 'Liam', 'Feed pets', 'morning', 4]);
    db.run(`INSERT INTO chores (id, child_name, description, category, points) VALUES (?, ?, ?, ?, ?)`,
      ['chore_4', 'Noah', 'Clean room', 'afternoon', 6]);
  });

  console.log('Server setup complete!');
  db.close();
};

setup();
