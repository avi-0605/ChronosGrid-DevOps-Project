// Seed script — creates the schema and inserts mock data into PostgreSQL.
// Run with: npm run seed   (or: node db/seed.js)

require('dotenv').config();

const fs = require('fs');
const path = require('path');
const db = require('./connection');
const {
  generateTransactions,
  generateSystemStatus,
  generateAlerts,
  generateLiquidity,
} = require('./mockData');

async function applySchema() {
  const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
  await db.query(schema);
  console.log('[seed] Schema applied.');
}

async function seedTransactions() {
  const txns = generateTransactions(20);
  for (const t of txns) {
    await db.query(
      `INSERT INTO transactions
         (id, amount, currency, status, source_bank, destination_bank, region, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       ON CONFLICT (id) DO NOTHING`,
      [t.id, t.amount, t.currency, t.status, t.source_bank,
       t.destination_bank, t.region, t.timestamp]
    );
  }
  console.log(`[seed] Inserted ${txns.length} transactions.`);
}

async function seedSystemStatus() {
  const systems = generateSystemStatus();
  for (const s of systems) {
    await db.query(
      `INSERT INTO system_status (name, status, latency_ms)
       VALUES ($1, $2, $3)
       ON CONFLICT (name) DO UPDATE
         SET status = EXCLUDED.status,
             latency_ms = EXCLUDED.latency_ms,
             updated_at = NOW()`,
      [s.name, s.status, s.latency_ms]
    );
  }
  console.log(`[seed] Upserted ${systems.length} system-status rows.`);
}

async function seedAlerts() {
  const alerts = generateAlerts();
  for (const a of alerts) {
    await db.query(
      `INSERT INTO alerts (id, severity, message, affected_system, created_at)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (id) DO NOTHING`,
      [a.id, a.severity, a.message, a.affected_system, a.timestamp]
    );
  }
  console.log(`[seed] Inserted ${alerts.length} alerts.`);
}

async function seedLiquidity() {
  const markets = generateLiquidity();
  for (const m of markets) {
    await db.query(
      `INSERT INTO liquidity (market, percent)
       VALUES ($1, $2)
       ON CONFLICT (market) DO UPDATE
         SET percent = EXCLUDED.percent, updated_at = NOW()`,
      [m.market, m.percent]
    );
  }
  console.log(`[seed] Upserted ${markets.length} liquidity rows.`);
}

async function main() {
  console.log('[seed] Connecting to PostgreSQL...');
  try {
    await applySchema();
    await seedTransactions();
    await seedSystemStatus();
    await seedAlerts();
    await seedLiquidity();
    console.log('[seed] Done. Database is ready.');
    process.exitCode = 0;
  } catch (err) {
    console.error('[seed] Failed:', err.message);
    process.exitCode = 1;
  } finally {
    await db.close();
  }
}

main();
