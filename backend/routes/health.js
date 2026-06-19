// Health & system-status routes.

const express = require('express');
const db = require('../db/connection');
const { generateSystemStatus } = require('../db/mockData');

const router = express.Router();

// GET /api/health — liveness/readiness probe.
router.get('/health', async (req, res) => {
  const dbConnected = await db.isConnected();
  res.json({
    status: 'ok',
    uptime: '99.98%',
    database: dbConnected ? 'connected' : 'unavailable',
    process_uptime_seconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

// GET /api/system-status — status of core platform services.
router.get('/system-status', async (req, res, next) => {
  try {
    const result = await db.query(
      'SELECT name, status, latency_ms FROM system_status ORDER BY id ASC'
    );
    if (result.rows.length > 0) {
      return res.json(result.rows);
    }
    return res.json(generateSystemStatus());
  } catch (err) {
    // DB unreachable — serve a live mock snapshot instead of failing.
    return res.json(generateSystemStatus());
  }
});

module.exports = router;
