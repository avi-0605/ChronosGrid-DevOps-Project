// Top-level KPI metric routes.

const express = require('express');
const db = require('../db/connection');
const { generateMetrics } = require('../db/mockData');

const router = express.Router();

// GET /api/metrics — high-level operational KPIs.
router.get('/', async (req, res, next) => {
  try {
    // Derive a couple of metrics from real data when the DB is available.
    const base = generateMetrics();
    const txnCount = await db.query('SELECT COUNT(*)::int AS c FROM transactions');
    const failed = await db.query(
      "SELECT COUNT(*)::int AS c FROM transactions WHERE status = 'Failed'"
    );
    const total = txnCount.rows[0].c || 0;
    if (total > 0) {
      base.error_rate = Number((failed.rows[0].c / total).toFixed(3));
    }
    return res.json(base);
  } catch (err) {
    return res.json(generateMetrics());
  }
});

module.exports = router;
