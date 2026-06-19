// PostgreSQL connection pool for ChronosGrid.
// Reads configuration from environment variables (see .env.example).

const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT, 10) || 5432,
  database: process.env.DB_NAME || 'chronosgrid',
  user: process.env.DB_USER || 'chronosgrid',
  password: process.env.DB_PASSWORD || 'chronosgrid',
  max: parseInt(process.env.DB_POOL_MAX, 10) || 10,
  idleTimeoutMillis: parseInt(process.env.DB_IDLE_TIMEOUT_MS, 10) || 30000,
  connectionTimeoutMillis: parseInt(process.env.DB_CONNECTION_TIMEOUT_MS, 10) || 5000,
});

// Surface unexpected errors on idle clients instead of crashing silently.
pool.on('error', (err) => {
  // eslint-disable-next-line no-console
  console.error('[db] Unexpected error on idle PostgreSQL client:', err.message);
});

/**
 * Run a parameterized query against the pool.
 * @param {string} text - SQL with $1, $2 placeholders
 * @param {Array} params - bound parameters
 */
async function query(text, params) {
  return pool.query(text, params);
}

/**
 * Lightweight connectivity check used by the health endpoint.
 * Returns true if the database answers, false otherwise.
 */
async function isConnected() {
  try {
    await pool.query('SELECT 1');
    return true;
  } catch (err) {
    return false;
  }
}

/** Close the pool cleanly (used during graceful shutdown). */
async function close() {
  await pool.end();
}

module.exports = { pool, query, isConnected, close };
