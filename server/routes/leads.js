const express = require('express');
const router = express.Router();
const db = require('../database');

// POST /api/leads — save resort inquiry lead
router.post('/', (req, res) => {
  try {
    const { resort_name, contact_name, email, phone, num_tables, message } = req.body;

    if (!resort_name || !contact_name || !email) {
      return res.status(400).json({ success: false, error: 'resort_name, contact_name, and email are required' });
    }

    const stmt = db.prepare(`
      INSERT INTO leads (resort_name, contact_name, email, phone, num_tables, message)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    const result = stmt.run(resort_name, contact_name, email, phone || null, num_tables || null, message || null);

    res.status(201).json({ success: true, id: result.lastInsertRowid });
  } catch (err) {
    console.error('Error saving lead:', err);
    res.status(500).json({ success: false, error: 'Failed to save lead' });
  }
});

// GET /api/leads — return all leads (used by admin)
router.get('/', (req, res) => {
  try {
    const leads = db.prepare('SELECT * FROM leads ORDER BY created_at DESC').all();
    res.json({ success: true, leads });
  } catch (err) {
    console.error('Error fetching leads:', err);
    res.status(500).json({ success: false, error: 'Failed to fetch leads' });
  }
});

module.exports = router;
