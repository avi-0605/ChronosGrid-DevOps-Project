// ChronosGrid Financial Operations — Express API server.

require('dotenv').config();

const express = require('express');
const cors = require('cors');

const db = require('./db/connection');
const requestLogger = require('./middleware/logger');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const healthRoutes = require('./routes/health');
const transactionRoutes = require('./routes/transactions');
const alertRoutes = require('./routes/alerts');
const liquidityRoutes = require('./routes/liquidity');
const metricsRoutes = require('./routes/metrics');

const app = express();
const PORT = parseInt(process.env.PORT, 10) || 5000;

// ----------------------------------------------------------------- Middleware
const corsOrigin = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(',').map((s) => s.trim())
  : '*';

app.use(cors({ origin: corsOrigin }));
app.use(express.json());
app.use(requestLogger);

// --------------------------------------------------------------------- Routes
app.get('/', (req, res) => {
  res.json({
    service: 'ChronosGrid Financial Operations API',
    version: '1.0.0',
    endpoints: [
      'GET  /api/health',
      'GET  /api/transactions',
      'POST /api/transactions',
      'GET  /api/system-status',
      'GET  /api/alerts',
      'GET  /api/liquidity',
      'GET  /api/metrics',
    ],
  });
});

// health.js exposes both /health and /system-status under /api.
app.use('/api', healthRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/alerts', alertRoutes);
app.use('/api/liquidity', liquidityRoutes);
app.use('/api/metrics', metricsRoutes);

// ------------------------------------------------------------- Error handling
app.use(notFound);
app.use(errorHandler);

// ------------------------------------------------------------ Server lifecycle
const server = app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`[chronosgrid] API listening on port ${PORT} (${process.env.NODE_ENV || 'development'})`);
});

// Graceful shutdown — important for Kubernetes rolling updates / pod eviction.
// On SIGTERM/SIGINT: stop accepting connections, drain, close the DB pool, exit.
let shuttingDown = false;
async function shutdown(signal) {
  if (shuttingDown) return;
  shuttingDown = true;
  // eslint-disable-next-line no-console
  console.log(`[chronosgrid] ${signal} received — shutting down gracefully...`);

  // Force-exit safety net if drain hangs.
  const forceTimer = setTimeout(() => {
    // eslint-disable-next-line no-console
    console.error('[chronosgrid] Forced shutdown after timeout.');
    process.exit(1);
  }, 10000);
  forceTimer.unref();

  server.close(async () => {
    try {
      await db.close();
      // eslint-disable-next-line no-console
      console.log('[chronosgrid] HTTP server closed and DB pool drained. Bye.');
      process.exit(0);
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error('[chronosgrid] Error during shutdown:', err.message);
      process.exit(1);
    }
  });
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

module.exports = app;
