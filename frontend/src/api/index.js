// ChronosGrid API layer
// All backend calls live here. Base URL points at the Flask/Express backend.
// Every call degrades gracefully to mock data so the dashboard renders even
// when the backend is not yet running (useful in local dev / demos).

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// ---------------------------------------------------------------------------
// Mock fallbacks
// ---------------------------------------------------------------------------
const MOCK = {
  metrics: {
    transactionsPerSec: 84320,
    volumeProcessed: '$2.4T',
    systemUptime: '99.98%',
    activeAlerts: 3,
  },
  transactions: [
    { id: 'TXN-9F2A41C7', amount: 1245890.55, status: 'Settled', timestamp: '2026-06-15T09:41:22Z' },
    { id: 'TXN-7B11E0A9', amount: 87320.0, status: 'Pending', timestamp: '2026-06-15T09:41:19Z' },
    { id: 'TXN-3C8D52F1', amount: 9920455.12, status: 'Settled', timestamp: '2026-06-15T09:41:15Z' },
    { id: 'TXN-1A4F90BB', amount: 4500.75, status: 'Failed', timestamp: '2026-06-15T09:41:10Z' },
    { id: 'TXN-6E2C71D4', amount: 302150.0, status: 'Settled', timestamp: '2026-06-15T09:41:04Z' },
    { id: 'TXN-8D90A3E2', amount: 56780.25, status: 'Pending', timestamp: '2026-06-15T09:40:58Z' },
    { id: 'TXN-2F77C015', amount: 1875000.0, status: 'Settled', timestamp: '2026-06-15T09:40:51Z' },
    { id: 'TXN-5B3E88AC', amount: 12300.9, status: 'Failed', timestamp: '2026-06-15T09:40:47Z' },
  ],
  systemHealth: [
    { name: 'Payment Network', status: 'UP', latencyMs: 12 },
    { name: 'Stock Exchange API', status: 'UP', latencyMs: 34 },
    { name: 'Clearing House', status: 'Degraded', latencyMs: 187 },
    { name: 'Settlement Engine', status: 'UP', latencyMs: 21 },
    { name: 'Central Banking API', status: 'DOWN', latencyMs: 0 },
  ],
  riskAlerts: [
    { id: 'RISK-001', severity: 'HIGH', title: 'Liquidity threshold breach', description: 'EU settlement buffer dropped below 8% reserve floor.' },
    { id: 'RISK-002', severity: 'HIGH', title: 'Anomalous transaction velocity', description: 'APAC corridor exceeding 3-sigma volume for 4 consecutive minutes.' },
    { id: 'RISK-003', severity: 'MEDIUM', title: 'Central Banking API timeout', description: 'Upstream connector unreachable; failover to secondary in progress.' },
  ],
  liquidity: [
    { market: 'US Markets', percent: 92 },
    { market: 'EU Markets', percent: 67 },
    { market: 'Asia-Pacific', percent: 78 },
    { market: 'Emerging Markets', percent: 45 },
  ],
};

// Generic fetch wrapper: tries the live endpoint, falls back to mock on error.
async function getJSON(path, fallback) {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    // eslint-disable-next-line no-console
    console.warn(`[ChronosGrid API] ${path} unavailable, using mock data:`, err.message);
    return fallback;
  }
}

// ---------------------------------------------------------------------------
// Normalizers — map the backend response shape (snake_case) to the camelCase
// fields the components expect. They are idempotent, so running them on the
// mock fallbacks (already camelCase) is a no-op.
// ---------------------------------------------------------------------------
function normalizeMetrics(raw) {
  if (!raw || typeof raw !== 'object') return MOCK.metrics;
  return {
    transactionsPerSec: raw.transactions_per_second ?? raw.transactionsPerSec ?? MOCK.metrics.transactionsPerSec,
    volumeProcessed: raw.volume_today ?? raw.volumeProcessed ?? MOCK.metrics.volumeProcessed,
    systemUptime: raw.system_uptime ?? raw.systemUptime ?? MOCK.metrics.systemUptime,
    activeAlerts: raw.active_alerts ?? raw.activeAlerts ?? MOCK.metrics.activeAlerts,
  };
}

function normalizeHealth(rows) {
  if (!Array.isArray(rows)) return MOCK.systemHealth;
  return rows.map((s) => ({
    name: s.name,
    status: s.status,
    latencyMs: s.latency_ms ?? s.latencyMs ?? 0,
  }));
}

function normalizeAlerts(rows) {
  if (!Array.isArray(rows)) return MOCK.riskAlerts;
  return rows.map((a) => ({
    id: a.id,
    severity: a.severity,
    title: a.title ?? a.affected_system ?? 'Risk Alert',
    description: a.description ?? a.message ?? '',
  }));
}

// Backend paths match backend/routes: /metrics, /transactions, /system-status,
// /alerts, /liquidity.
export const fetchMetrics = () => getJSON('/metrics', MOCK.metrics).then(normalizeMetrics);
export const fetchTransactions = () => getJSON('/transactions', MOCK.transactions);
export const fetchSystemHealth = () => getJSON('/system-status', MOCK.systemHealth).then(normalizeHealth);
export const fetchRiskAlerts = () => getJSON('/alerts', MOCK.riskAlerts).then(normalizeAlerts);
export const fetchLiquidity = () => getJSON('/liquidity', MOCK.liquidity);

const api = {
  fetchMetrics,
  fetchTransactions,
  fetchSystemHealth,
  fetchRiskAlerts,
  fetchLiquidity,
};

export default api;
