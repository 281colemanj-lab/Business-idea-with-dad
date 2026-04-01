const express = require('express');
const router = express.Router();
const db = require('../database');

// POST /api/orders — save order, generate order number
router.post('/', (req, res) => {
  try {
    const { customer_name, customer_email, shipping_address, items, subtotal, total } = req.body;

    if (!customer_name || !customer_email || !shipping_address || !items) {
      return res.status(400).json({ success: false, error: 'Missing required order fields' });
    }

    const orderNumber = 'LGH-' + Date.now();
    const items_json = typeof items === 'string' ? items : JSON.stringify(items);

    const stmt = db.prepare(`
      INSERT INTO orders (order_number, customer_name, customer_email, shipping_address, items_json, subtotal, total, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, 'pending')
    `);

    const shippingStr = typeof shipping_address === 'string' ? shipping_address : JSON.stringify(shipping_address);

    const result = stmt.run(orderNumber, customer_name, customer_email, shippingStr, items_json, subtotal || 0, total || 0);

    res.status(201).json({ success: true, orderNumber, id: result.lastInsertRowid });
  } catch (err) {
    console.error('Error saving order:', err);
    res.status(500).json({ success: false, error: 'Failed to save order' });
  }
});

// GET /api/orders — return all orders
router.get('/', (req, res) => {
  try {
    const orders = db.prepare('SELECT * FROM orders ORDER BY created_at DESC').all();
    res.json({ success: true, orders });
  } catch (err) {
    console.error('Error fetching orders:', err);
    res.status(500).json({ success: false, error: 'Failed to fetch orders' });
  }
});

module.exports = router;
