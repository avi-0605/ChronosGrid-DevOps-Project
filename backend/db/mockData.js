// Shared deterministic-ish mock data generators for ChronosGrid.
// Used by route handlers as a fallback when PostgreSQL has no rows / is
// unreachable, and by db/seed.js to populate the database.

const BANKS = [
  'JPMorgan Chase', 'Bank of America', 'Citibank', 'Wells Fargo', 'HSBC',
  'Deutsche Bank', 'Barclays', 'BNP Paribas', 'Mizuho', 'Standard Chartered',
];

const REGIONS = ['US Markets', 'EU Markets', 'Asia-Pacific', 'Emerging Markets'];
const CURRENCIES = ['USD', 'EUR', 'GBP', 'JPY', 'CHF'];
const STATUSES = ['Settled', 'Settled', 'Settled', 'Pending', 'Failed'];

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickTwoDistinct(arr) {
  const a = pick(arr);
  let b = pick(arr);
  while (b === a) b = pick(arr);
  return [a, b];
}

function txnId() {
  return 'TXN-' + Math.random().toString(16).slice(2, 10).toUpperCase();
}

/** Generate `count` mock transactions (default 20). */
function generateTransactions(count = 20) {
  const now = Date.now();
  return Array.from({ length: count }, (_, i) => {
    const [source, destination] = pickTwoDistinct(BANKS);
    return {
      id: txnId(),
      amount: Number((Math.random() * 9_950_000 + 500).toFixed(2)),
      currency: pick(CURRENCIES),
      status: pick(STATUSES),
      source_bank: source,
      destination_bank: destination,
      region: pick(REGIONS),
      timestamp: new Date(now - i * 4000).toISOString(),
    };
  });
}

const SYSTEMS = [
  'Payment Network', 'Stock Exchange API', 'Clearing House',
  'Settlement Engine', 'Central Banking API', 'Insurance Network',
];

/** System status for the six core platform services. */
function generateSystemStatus() {
  // Fixed, realistic snapshot (mostly UP, one Degraded, one DOWN).
  const overrides = {
    'Clearing House': { status: 'Degraded', latency_ms: 187 },
    'Central Banking API': { status: 'DOWN', latency_ms: 0 },
  };
  return SYSTEMS.map((name) => {
    if (overrides[name]) return { name, ...overrides[name] };
    return { name, status: 'UP', latency_ms: Math.floor(Math.random() * 40) + 8 };
  });
}

function alertId() {
  return 'RISK-' + Math.random().toString(16).slice(2, 8).toUpperCase();
}

/** Risk alerts. */
function generateAlerts() {
  return [
    {
      id: alertId(),
      severity: 'HIGH',
      message: 'EU settlement buffer dropped below 8% reserve floor.',
      affected_system: 'Settlement Engine',
      timestamp: new Date(Date.now() - 60_000).toISOString(),
    },
    {
      id: alertId(),
      severity: 'HIGH',
      message: 'APAC corridor exceeding 3-sigma transaction velocity for 4 minutes.',
      affected_system: 'Payment Network',
      timestamp: new Date(Date.now() - 180_000).toISOString(),
    },
    {
      id: alertId(),
      severity: 'MEDIUM',
      message: 'Central Banking API connector unreachable; failover in progress.',
      affected_system: 'Central Banking API',
      timestamp: new Date(Date.now() - 300_000).toISOString(),
    },
    {
      id: alertId(),
      severity: 'LOW',
      message: 'Stock Exchange API latency above baseline but within tolerance.',
      affected_system: 'Stock Exchange API',
      timestamp: new Date(Date.now() - 600_000).toISOString(),
    },
  ];
}

/** Liquidity percentages per market. */
function generateLiquidity() {
  return [
    { market: 'US Markets', percent: 92 },
    { market: 'EU Markets', percent: 67 },
    { market: 'Asia-Pacific', percent: 78 },
    { market: 'Emerging Markets', percent: 45 },
  ];
}

/** Top-level KPI metrics. */
function generateMetrics() {
  return {
    transactions_per_second: 84320 + Math.floor(Math.random() * 600 - 300),
    volume_today: '$2.4T',
    active_nodes: 1287,
    error_rate: Number((Math.random() * 0.05).toFixed(3)),
    // Surfaced on the dashboard KPI cards alongside the operational metrics.
    system_uptime: '99.98%',
    active_alerts: 3,
  };
}

module.exports = {
  BANKS,
  REGIONS,
  CURRENCIES,
  SYSTEMS,
  txnId,
  generateTransactions,
  generateSystemStatus,
  generateAlerts,
  generateLiquidity,
  generateMetrics,
};
