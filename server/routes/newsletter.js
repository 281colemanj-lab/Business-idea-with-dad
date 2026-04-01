const express = require('express');
const router = express.Router();
const db = require('../database');

// POST /api/newsletter — save email
router.post('/', (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ success: false, error: 'email is required' });
    }

    const stmt = db.prepare('INSERT INTO newsletter (email) VALUES (?)');
    stmt.run(email);

    res.status(201).json({ success: true });
  } catch (err) {
    if (err.message && err.message.includes('UNIQUE constraint failed')) {
      // Already subscribed — treat as success silently
      return res.json({ success: true });
    }
    console.error('Error saving newsletter email:', err);
    res.status(500).json({ success: false, error: 'Failed to subscribe' });
  }
});

module.exports = router;
