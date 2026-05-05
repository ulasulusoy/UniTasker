const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../database');

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey_for_unitasker_123';

// Register
router.post('/register', (req, res) => {
    const { fullName, email, studentId, username, password } = req.body;
    
    if (!fullName || !email || !username || !password) {
        return res.status(400).json({ error: 'Please fill in all required fields' });
    }

    const salt = bcrypt.genSaltSync(10);
    const hash = bcrypt.hashSync(password, salt);

    db.run(`INSERT INTO users (full_name, email, student_id, username, password_hash) VALUES (?, ?, ?, ?, ?)`, 
    [fullName, email, studentId, username, hash], function(err) {
        if (err) {
            return res.status(400).json({ error: 'Email or Username already exists' });
        }
        res.status(201).json({ message: 'User registered successfully', userId: this.lastID });
    });
});

// Login
router.post('/login', (req, res) => {
    const { username, password } = req.body;

    db.get(`SELECT * FROM users WHERE username = ? OR email = ?`, [username, username], (err, user) => {
        if (err || !user) {
            return res.status(400).json({ error: 'Invalid credentials' });
        }

        const isValid = bcrypt.compareSync(password, user.password_hash);
        if (!isValid) {
            return res.status(400).json({ error: 'Invalid credentials' });
        }

        const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '24h' });
        res.json({ token, username: user.username, fullName: user.full_name });
    });
});

module.exports = router;
