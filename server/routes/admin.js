const express = require('express');
const router = express.Router();
const db = require('../database');

const ADMIN_PASSWORD = 'coleman2025';

// Middleware: check header x-admin-password
function adminAuth(req, res, next) {
  const password = req.headers['x-admin-password'];
  if (password !== ADMIN_PASSWORD) {
    return res.status(401).json({ success: false, error: 'Unauthorized' });
  }
  next();
}

// GET /api/admin/stats
router.get('/stats', adminAuth, (req, res) => {
  try {
    const totalLeads = db.prepare('SELECT COUNT(*) as count FROM leads').get().count;
    const totalDemos = db.prepare('SELECT COUNT(*) as count FROM demo_requests').get().count;
    const totalOrders = db.prepare('SELECT COUNT(*) as count FROM orders').get().count;
    const revenueResult = db.prepare('SELECT SUM(total) as revenue FROM orders').get();
    const totalRevenue = revenueResult.revenue || 0;

    res.json({ success: true, totalLeads, totalDemos, totalOrders, totalRevenue });
  } catch (err) {
    console.error('Error fetching admin stats:', err);
    res.status(500).json({ success: false, error: 'Failed to fetch stats' });
  }
});

module.exports = router;
