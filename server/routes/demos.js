const express = require('express');
const router = express.Router();
const db = require('../database');

// POST /api/demos — save demo request
router.post('/', (req, res) => {
  try {
    const { name, email, company, role, message } = req.body;

    if (!name || !email) {
      return res.status(400).json({ success: false, error: 'name and email are required' });
    }

    const stmt = db.prepare(`
      INSERT INTO demo_requests (name, email, company, role, message)
      VALUES (?, ?, ?, ?, ?)
    `);

    const result = stmt.run(name, email, company || null, role || null, message || null);

    res.status(201).json({ success: true, id: result.lastInsertRowid });
  } catch (err) {
    console.error('Error saving demo request:', err);
    res.status(500).json({ success: false, error: 'Failed to save demo request' });
  }
});

// GET /api/demos — return all demo requests
router.get('/', (req, res) => {
  try {
    const demos = db.prepare('SELECT * FROM demo_requests ORDER BY created_at DESC').all();
    res.json({ success: true, demos });
  } catch (err) {
    console.error('Error fetching demo requests:', err);
    res.status(500).json({ success: false, error: 'Failed to fetch demo requests' });
  }
});

module.exports = router;
