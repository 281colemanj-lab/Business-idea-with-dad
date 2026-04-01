require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const leadsRouter = require('./routes/leads');
const demosRouter = require('./routes/demos');
const ordersRouter = require('./routes/orders');
const newsletterRouter = require('./routes/newsletter');
const adminRouter = require('./routes/admin');

app.use('/api/leads', leadsRouter);
app.use('/api/demos', demosRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/newsletter', newsletterRouter);
app.use('/api/admin', adminRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Lodge Gear Hub server running on http://localhost:${PORT}`);
});
