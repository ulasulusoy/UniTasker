const bcrypt = require('bcryptjs');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

// Wait for tables to be created first
setTimeout(() => {
  const hash = bcrypt.hashSync('Test1234', 10);
  db.run(
    `INSERT OR IGNORE INTO users (full_name, email, student_id, username, password_hash) VALUES (?, ?, ?, ?, ?)`,
    ['Ulas Ulusoy', 'ulas@university.edu', '40472', 'ulas', hash],
    function(err) {
      if (err) {
        console.log('Seed error:', err.message);
      } else {
        console.log('Test user seeded! Login with: username=ulas  password=Test1234');
      }
      db.close();
    }
  );
}, 1000);
