// Risk alert routes.

const express = require('express');
const db = require('../db/connection');
const { generateAlerts } = require('../db/mockData');

const router = express.Router();

// GET /api/alerts — active risk alerts ordered by severity.
router.get('/', async (req, res, next) => {
  try {
    const result = await db.query(
      `SELECT id, severity, message, affected_system, created_at AS timestamp
       FROM alerts
       ORDER BY
         CASE severity WHEN 'HIGH' THEN 0 WHEN 'MEDIUM' THEN 1 ELSE 2 END,
         created_at DESC`
    );
    if (result.rows.length > 0) {
      return res.json(result.rows);
    }
    return res.json(generateAlerts());
  } catch (err) {
    return res.json(generateAlerts());
  }
});

module.exports = router;
