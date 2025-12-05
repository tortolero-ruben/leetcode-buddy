const Database = require('better-sqlite3');
const path = require('path');

// Support DATABASE_PATH env var for containerization
const dbPath = process.env.DATABASE_PATH || path.join(__dirname, 'grindbuddy.db');
const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

// Create tables
db.exec(`
    -- Users table
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        name TEXT,
        created_at TEXT DEFAULT (datetime('now')),
        updated_at TEXT DEFAULT (datetime('now'))
    );

    -- Logs table
    CREATE TABLE IF NOT EXISTS logs (
        id TEXT PRIMARY KEY,
        user_id INTEGER NOT NULL,
        problem_id INTEGER NOT NULL,
        problem_title TEXT,
        status TEXT NOT NULL,
        notes TEXT,
        patterns TEXT,
        difficulty TEXT,
        time_complexity TEXT,
        space_complexity TEXT,
        review_date TEXT NOT NULL,
        timestamp TEXT NOT NULL,
        sm2_repetitions INTEGER DEFAULT 0,
        sm2_ease_factor REAL DEFAULT 2.5,
        sm2_interval INTEGER DEFAULT 0,
        FOREIGN KEY (user_id) REFERENCES users(id)
    );

    -- Card states table
    CREATE TABLE IF NOT EXISTS card_states (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        problem_id INTEGER NOT NULL,
        repetitions INTEGER DEFAULT 0,
        ease_factor REAL DEFAULT 2.5,
        interval INTEGER DEFAULT 0,
        last_review TEXT,
        UNIQUE(user_id, problem_id),
        FOREIGN KEY (user_id) REFERENCES users(id)
    );

    -- Settings table
    CREATE TABLE IF NOT EXISTS settings (
        user_id INTEGER PRIMARY KEY,
        data TEXT NOT NULL,
        FOREIGN KEY (user_id) REFERENCES users(id)
    );

    -- Create indexes
    CREATE INDEX IF NOT EXISTS idx_logs_user_id ON logs(user_id);
    CREATE INDEX IF NOT EXISTS idx_logs_problem_id ON logs(problem_id);
    CREATE INDEX IF NOT EXISTS idx_logs_review_date ON logs(review_date);
    CREATE INDEX IF NOT EXISTS idx_card_states_user ON card_states(user_id);
    CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
`);

console.log('Database initialized at:', dbPath);

module.exports = db;
