const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const DB_PATH = path.join(__dirname, '..', 'database.sqlite');

const db = new sqlite3.Database(DB_PATH, sqlite3.OPEN_READWRITE | sqlite3.OPEN_CREATE, (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
    } else {
        console.log('Connected to the AnTel SQLite database.');
        db.run(`CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            mobileNumber TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            name TEXT,
            dataBalance REAL,
            packValidity TEXT,
            callStatus TEXT
        )`, (err) => {
            if (err) {
                console.error('Error creating users table:', err.message);
            } else {
                console.log('Users table checked/created.');
                db.get("SELECT COUNT(*) AS count FROM users", (err, row) => {
                    if (err) {
                        console.error("Error checking user count:", err.message);
                        return;
                    }
                    if (row.count === 0) {
                        const defaultPassword = 'password123';
                        db.run(`INSERT INTO users (mobileNumber, password, name, dataBalance, packValidity, callStatus) VALUES (?, ?, ?, ?, ?, ?)`,
                            ['8412908773', defaultPassword, 'Paranjay', 4.50, '25 Sep, 2025', 'truly unlimited calls'],
                            function(err) {
                                if (err) {
                                    console.error('Error inserting default user:', err.message);
                                } else {
                                    console.log(`Default user inserted with ID: ${this.lastID}`);
                                }
                            }
                        );
                    }
                });
            }
        });
    }
});

module.exports = db;