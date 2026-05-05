const express = require('express');
const jwt = require('jsonwebtoken');
const db = require('../database');

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey_for_unitasker_123';

const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.sendStatus(401);
    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });
};

// Get all tasks
router.get('/', authenticateToken, (req, res) => {
    db.all(`SELECT * FROM tasks WHERE user_id = ? ORDER BY created_at DESC`, [req.user.id], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// Create a task
router.post('/', authenticateToken, (req, res) => {
    const { title, description, due_date, category } = req.body;
    db.run(
        `INSERT INTO tasks (user_id, title, description, due_date, category) VALUES (?, ?, ?, ?, ?)`,
        [req.user.id, title, description, due_date, category || 'ASSIGNMENT'],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ id: this.lastID, title, description, due_date, category: category || 'ASSIGNMENT', status: 'PENDING' });
        }
    );
});

// Update a task
router.put('/:id', authenticateToken, (req, res) => {
    const { title, description, due_date, category, status } = req.body;
    db.run(
        `UPDATE tasks SET 
            title = COALESCE(?, title), 
            description = COALESCE(?, description), 
            due_date = COALESCE(?, due_date), 
            category = COALESCE(?, category), 
            status = COALESCE(?, status) 
        WHERE id = ? AND user_id = ?`,
        [title, description, due_date, category, status, req.params.id, req.user.id],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Task updated' });
        }
    );
});

// Delete a task
router.delete('/:id', authenticateToken, (req, res) => {
    db.run(
        `DELETE FROM tasks WHERE id = ? AND user_id = ?`,
        [req.params.id, req.user.id],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Task deleted' });
        }
    );
});

module.exports = router;
