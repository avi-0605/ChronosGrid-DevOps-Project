// Request logging middleware built on Morgan.
// Uses 'dev' format in development and the combined Apache format in production.

const morgan = require('morgan');

const format = process.env.NODE_ENV === 'production' ? 'combined' : 'dev';

const requestLogger = morgan(format, {
  // Skip noisy health checks in production (Kubernetes liveness probes hit
  // /api/health frequently).
  skip: (req) =>
    process.env.NODE_ENV === 'production' && req.url === '/api/health',
});

module.exports = requestLogger;
