// Professional seed datasets and telemetry logs for ChronosGrid Financial Operations dashboard.
// Engineered to resemble production-level Indian banking ledger states in INR (₹).

export const initialMetrics = {
  transactionsPerSec: 84320,
  volumeProcessed: 241000000000.00, // ₹241 Billion
  systemUptime: 99.98,
  activeAlerts: 15,
};

const generateTransactions = () => {
  const banksData = [
    { name: 'State Bank of India', swift: 'SBININBB' },
    { name: 'HDFC Bank', swift: 'HDFCINBB' },
    { name: 'ICICI Bank', swift: 'ICICINBB' },
    { name: 'Axis Bank', swift: 'AXISINBB' },
    { name: 'Kotak Mahindra Bank', swift: 'KKBKINBB' },
    { name: 'Punjab National Bank', swift: 'PUNBINBB' },
    { name: 'Bank of Baroda', swift: 'BARBINBB' },
    { name: 'Canara Bank', swift: 'CNRBINBB' },
    { name: 'Union Bank of India', swift: 'UBININBB' },
    { name: 'IndusInd Bank', swift: 'INDBINBB' },
    { name: 'Yes Bank', swift: 'YESBINBB' },
    { name: 'IDFC First Bank', swift: 'IDFBINBB' }
  ];

  const regions = [
    { code: 'US', name: 'US' },       // 40%
    { code: 'EU', name: 'EU' },       // 30%
    { code: 'AP', name: 'APAC' },     // 20%
    { code: 'EM', name: 'EMEA' }      // 10%
  ];

  const txs = [];
  for (let i = 0; i < 50; i++) {
    // 1. Status mix: 78% Settled (39 items), 14% Pending (7 items), 8% Failed (4 items)
    let status = 'Settled';
    if (i >= 39 && i < 46) {
      status = 'Pending';
    } else if (i >= 46) {
      status = 'Failed';
    }

    // 2. Region mix: US (40% - 20 items), EU (30% - 15 items), APAC (20% - 10 items), EMEA (10% - 5 items)
    let regionObj = regions[0]; // US
    if (i >= 20 && i < 35) {
      regionObj = regions[1]; // EU
    } else if (i >= 35 && i < 45) {
      regionObj = regions[2]; // APAC
    } else if (i >= 45) {
      regionObj = regions[3]; // EMEA
    }

    // 3. Currency is exclusively INR
    let currency = 'INR';

    // 4. Banks selection
    const sourceBankObj = banksData[(i * 3) % banksData.length];
    let destBankObj = banksData[(i * 7 + 1) % banksData.length];
    if (sourceBankObj.name === destBankObj.name) {
      destBankObj = banksData[(i * 7 + 2) % banksData.length];
    }

    // 5. Amount between ₹5,00,000 and ₹85,00,00,000
    const amount = Math.floor(Math.random() * (850000000 - 500000) + 500000);

    // 6. Timestamps in last 24 hours
    const offsetMs = Math.floor(Math.random() * 24 * 60 * 60 * 1000);
    const date = new Date(Date.now() - offsetMs);
    const timestamp = date.toISOString();

    // 7. Response times: 18ms to 340ms
    const latencyMs = Math.floor(Math.random() * (340 - 18) + 18);

    // 8. ID format: TXN-2024-[random_6_digits]-[US/EU/AP/EM]
    const random6Digits = Math.floor(Math.random() * 900000 + 100000);
    const id = `TXN-2024-${random6Digits}-${regionObj.code}`;

    txs.push({
      id,
      amount,
      currency,
      status,
      sourceBank: `${sourceBankObj.name}`,
      sourceSwift: sourceBankObj.swift,
      destinationBank: `${destBankObj.name}`,
      destinationSwift: destBankObj.swift,
      region: regionObj.name,
      timestamp,
      latencyMs
    });
  }

  // Sort by timestamp descending so the most recent is first
  return txs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
};

export const initialTransactions = generateTransactions();

export const initialSystemHealth = [
  { id: 'sys-1', name: 'Payment Network', status: 'UP', latencyMs: 38, uptime: 99.99, region: 'Global', type: 'API Gateway' },
  { id: 'sys-2', name: 'Stock Exchange API', status: 'UP', latencyMs: 44, uptime: 99.97, region: 'US/East', type: 'Brokerage Connection' },
  { id: 'sys-3', name: 'Clearing House', status: 'Degraded', latencyMs: 287, uptime: 98.20, region: 'Europe/West', type: 'Ledger Engine' },
  { id: 'sys-4', name: 'Settlement Engine', status: 'UP', latencyMs: 52, uptime: 99.95, region: 'Asia/Pac', type: 'Liquidity Layer' },
  { id: 'sys-5', name: 'Central Banking API', status: 'UP', latencyMs: 31, uptime: 99.99, region: 'Global', type: 'External Vault Bridge' },
  { id: 'sys-6', name: 'Insurance Network', status: 'UP', latencyMs: 68, uptime: 99.91, region: 'US/East', type: 'Audit Core' },
];

export const initialAlerts = [
  { id: 'ALT-101', severity: 'CRITICAL', name: 'Clearing SLA Breach', affectedSystem: 'Clearing House', message: 'Clearing House settlement delay exceeding SLA threshold of 200ms — current: 287ms', triggered: '4m ago', duration: '4m', timestamp: new Date(Date.now() - 1000 * 60 * 4).toISOString() },
  { id: 'ALT-102', severity: 'CRITICAL', name: 'Deployment Blocked', affectedSystem: 'Payment Network', message: 'Jenkins pipeline failed — deployment to production blocked', triggered: '12m ago', duration: '12m', timestamp: new Date(Date.now() - 1000 * 60 * 12).toISOString() },
  { id: 'ALT-103', severity: 'HIGH', name: 'Node Network Timeout', affectedSystem: 'Payment Network', message: '3 consecutive failed transactions from Node EU-WEST-2 — possible connectivity issue', triggered: '18m ago', duration: '18m', timestamp: new Date(Date.now() - 1000 * 60 * 18).toISOString() },
  { id: 'ALT-104', severity: 'HIGH', name: 'RDS Synchronization Delay', affectedSystem: 'Central Banking API', message: 'RDS replica lag exceeded 30 seconds — potential data sync issue', triggered: '24m ago', duration: '24m', timestamp: new Date(Date.now() - 1000 * 60 * 24).toISOString() },
  { id: 'ALT-105', severity: 'HIGH', name: 'APAC Volume Spike', affectedSystem: 'Stock Exchange API', message: 'Unusual transaction volume spike detected in APAC region — 340% above baseline', triggered: '32m ago', duration: '32m', timestamp: new Date(Date.now() - 1000 * 60 * 32).toISOString() },
  { id: 'ALT-106', severity: 'MEDIUM', name: 'EU Liquidity Buffer Low', affectedSystem: 'Clearing House', message: 'EU reserve pool balance fell below 8% floor limit.', triggered: '41m ago', duration: '41m', timestamp: new Date(Date.now() - 1000 * 60 * 41).toISOString() },
  { id: 'ALT-107', severity: 'MEDIUM', name: 'Vault Authentication Failures', affectedSystem: 'Central Banking API', message: 'Service account vault key authorization failed from node-b12.', triggered: '50m ago', duration: '50m', timestamp: new Date(Date.now() - 1000 * 60 * 50).toISOString() },
  { id: 'ALT-108', severity: 'MEDIUM', name: 'Kubernetes Pod Restart Loop', affectedSystem: 'Settlement Engine', message: 'Container restart count exceeded 3 restarts within 5m in namespace prod-settlements.', triggered: '1h ago', duration: '1h 4m', timestamp: new Date(Date.now() - 1000 * 60 * 64).toISOString() },
  { id: 'ALT-109', severity: 'LOW', name: 'ElasticSearch Disk Space', affectedSystem: 'Payment Network', message: 'Log file system allocation reached 84% maximum storage.', triggered: '1h ago', duration: '1h 12m', timestamp: new Date(Date.now() - 1000 * 60 * 72).toISOString() },
  { id: 'ALT-110', severity: 'LOW', name: 'TLS/SSL Certificate Warning', affectedSystem: 'Insurance Network', message: 'API Gateway logical TLS cert expires in 6 working days.', triggered: '2h ago', duration: '2h', timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString() },
  { id: 'ALT-111', severity: 'LOW', name: 'DNS Lookup Packet Loss', affectedSystem: 'Payment Network', message: 'Minor packet loss during routing lookup resolves on core API router.', triggered: '3h ago', duration: '3h 15m', timestamp: new Date(Date.now() - 1000 * 60 * 195).toISOString() },
  { id: 'ALT-112', severity: 'LOW', name: 'Hourly Snapshot Delayed', affectedSystem: 'Central Banking API', message: 'Hourly DB snapshot sync delayed by 14 minutes.', triggered: '4h ago', duration: '4h 5m', timestamp: new Date(Date.now() - 1000 * 60 * 245).toISOString() },
  { id: 'ALT-113', severity: 'LOW', name: 'WebSockets Spike Warnings', affectedSystem: 'Payment Network', message: 'Active client WebSockets connections exceeded normal threshold limits.', triggered: '5h ago', duration: '5h', timestamp: new Date(Date.now() - 1000 * 60 * 300).toISOString() },
  { id: 'ALT-114', severity: 'LOW', name: 'Insurance API Slow Query', affectedSystem: 'Insurance Network', message: 'Database query on table active_policies exceeded 600ms target.', triggered: '6h ago', duration: '6h', timestamp: new Date(Date.now() - 1000 * 60 * 360).toISOString() },
  { id: 'ALT-115', severity: 'LOW', name: 'Nightly Audit Export Delayed', affectedSystem: 'Settlement Engine', message: 'Audit trails log archive export to AWS S3 bucket delayed.', triggered: '8h ago', duration: '8h', timestamp: new Date(Date.now() - 1000 * 60 * 480).toISOString() }
];

export const initialLiquidity = [
  { id: 'liq-1', market: 'Mumbai Central Reserve (INR)', percent: 92, balance: 14500000000, target: 15000000000, currency: 'INR', status: 'Optimal' },
  { id: 'liq-2', market: 'Delhi Settlement Pool (INR)', percent: 67, balance: 8710000000, target: 13000000000, currency: 'INR', status: 'Warning' },
  { id: 'liq-3', market: 'Bengaluru Clearing Fund (INR)', percent: 78, balance: 11700000000, target: 15000000000, currency: 'INR', status: 'Optimal' },
  { id: 'liq-4', market: 'Kolkata Liquidity Vault (INR)', percent: 84, balance: 4200000000, target: 5000000000, currency: 'INR', status: 'Optimal' },
  { id: 'liq-5', market: 'Chennai Operational Fund (INR)', percent: 45, balance: 2250000000, target: 5000000000, currency: 'INR', status: 'Critical' },
];

const generate30DaysAnalytics = () => {
  const data = [];
  const now = new Date();
  for (let i = 30; i >= 1; i--) {
    const dayDate = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
    const isWeekend = dayDate.getDay() === 0 || dayDate.getDay() === 6;
    
    // Volume range: ₹8,00,000 to ₹24,00,000 per day.
    // Weekdays higher, weekends lower.
    let volumeVal = 0;
    if (isWeekend) {
      volumeVal = Math.floor(Math.random() * (1300000 - 800000) + 800000);
    } else {
      volumeVal = Math.floor(Math.random() * (2400000 - 1600000) + 1600000);
    }
    
    // Success rate: 97% to 99.9%
    const successRate = parseFloat((Math.random() * (99.9 - 97) + 97).toFixed(2));
    
    // Response time: P50=42ms, P95=180ms, P99=340ms (vary slightly)
    const p50 = Math.floor(42 + (Math.random() - 0.5) * 4);
    const p95 = Math.floor(180 + (Math.random() - 0.5) * 16);
    const p99 = Math.floor(340 + (Math.random() - 0.5) * 30);
    
    const dayStr = dayDate.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
    
    data.push({
      day: dayStr,
      Volume: volumeVal,
      Success: successRate,
      Pending: parseFloat((Math.random() * 1.0 + 0.2).toFixed(2)),
      Failed: parseFloat((100 - successRate).toFixed(2)),
      P50: p50,
      P95: p95,
      P99: p99,
    });
  }
  return data;
};

export const initialAnalyticsHistory = {
  tpsOverTime: [
    { time: '10:00', tps: 82100, volume: 21.0 },
    { time: '10:05', tps: 83400, volume: 22.4 },
    { time: '10:10', tps: 81900, volume: 19.8 },
    { time: '10:15', tps: 84200, volume: 24.1 },
    { time: '10:20', tps: 85900, volume: 25.8 },
    { time: '10:25', tps: 84320, volume: 23.5 },
  ],
  dailyHistory: generate30DaysAnalytics(),
  regionalVolumes: [
    { name: 'North America', value: 1150000000 },
    { name: 'Europe', value: 750000000 },
    { name: 'Asia-Pacific', value: 450000000 },
    { name: 'Emerging', value: 100000000 },
  ],
  statusBreakdown: [
    { name: 'Settled', value: 78, color: '#00B37E' },
    { name: 'Pending', value: 14, color: '#F59E0B' },
    { name: 'Failed', value: 8, color: '#EF4444' }
  ],
  latencyTimeline: [
    { day: 'Mon', gateway: 38, engine: 52, risk: 6 },
    { day: 'Tue', gateway: 39, engine: 51, risk: 7 },
    { day: 'Wed', gateway: 38, engine: 54, risk: 6 },
    { day: 'Thu', gateway: 40, engine: 52, risk: 8 },
    { day: 'Fri', gateway: 37, engine: 50, risk: 7 },
    { day: 'Sat', gateway: 31, engine: 45, risk: 5 },
    { day: 'Sun', gateway: 32, engine: 44, risk: 5 },
  ]
};

export const initialSettings = {
  refreshInterval: 2, // 2 seconds update default now
  soundAlerts: true,
  dataMode: 'live-simulation',
  alertThreshold: 'medium',
  enableAuditLogs: true,
};

export const initialDataCenters = [
  { name: 'US-East-1', location: 'N. Virginia, USA', nodes: 85, status: 'UP', load: 68, region: 'North America' },
  { name: 'US-West-2', location: 'Oregon, USA', nodes: 50, status: 'UP', load: 42, region: 'North America' },
  { name: 'EU-Frankfurt', location: 'Frankfurt, DE', nodes: 90, status: 'UP', load: 74, region: 'Europe' },
  { name: 'EU-London', location: 'London, UK', nodes: 70, status: 'UP', load: 61, region: 'Europe' },
  { name: 'APAC-Singapore', location: 'Singapore, SG', nodes: 95, status: 'UP', load: 88, region: 'Asia-Pacific' },
  { name: 'APAC-Tokyo', location: 'Tokyo, JP', nodes: 100, status: 'UP', load: 91, region: 'Asia-Pacific' },
  { name: 'APAC-Sydney', location: 'Sydney, AU', nodes: 40, status: 'UP', load: 35, region: 'Asia-Pacific' },
  { name: 'SA-SaoPaulo', location: 'São Paulo, BR', nodes: 45, status: 'UP', load: 52, region: 'Emerging' },
  { name: 'US-Central-1', location: 'Iowa, USA', nodes: 60, status: 'UP', load: 31, region: 'North America' },
  { name: 'EU-Paris', location: 'Paris, FR', nodes: 55, status: 'UP', load: 58, region: 'Europe' },
  { name: 'EU-Ireland', location: 'Dublin, IE', nodes: 80, status: 'UP', load: 69, region: 'Europe' },
  { name: 'APAC-Mumbai', location: 'Mumbai, IN', nodes: 72, status: 'UP', load: 49, region: 'Asia-Pacific' }
];

export const initialTeamMembers = [
  { id: 'usr-1', name: 'Sarah Jenkins', email: 's.jenkins@chronosgrid.io', role: 'Admin', lastActive: 'Active now', status: 'Active', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80' },
  { id: 'usr-2', name: 'Alex Mercer', email: 'a.mercer@chronosgrid.io', role: 'Operator', lastActive: '12m ago', status: 'Active', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80' },
  { id: 'usr-3', name: 'David Vance', email: 'd.vance@chronosgrid.io', role: 'Viewer', lastActive: '2d ago', status: 'Active', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80' },
  { id: 'usr-4', name: 'Elena Rostova', email: 'e.rostova@chronosgrid.io', role: 'Operator', lastActive: '1h ago', status: 'Active', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80' },
  { id: 'usr-5', name: 'Marcus Sterling', email: 'm.sterling@chronosgrid.io', role: 'Operator', lastActive: '4h ago', status: 'Active', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80' },
  { id: 'usr-6', name: 'Kenji Sato', email: 'k.sato@chronosgrid.io', role: 'Viewer', lastActive: '5h ago', status: 'Active', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&h=100&q=80' },
  { id: 'usr-7', name: 'Linus Torvalds', email: 'l.torvalds@chronosgrid.io', role: 'Admin', lastActive: '1d ago', status: 'Active', avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=100&h=100&q=80' },
  { id: 'usr-8', name: 'Ada Lovelace', email: 'a.lovelace@chronosgrid.io', role: 'Operator', lastActive: '3d ago', status: 'Active', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&h=100&q=80' },
  { id: 'usr-9', name: 'Grace Hopper', email: 'g.hopper@chronosgrid.io', role: 'Viewer', lastActive: '6d ago', status: 'Active', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=100&h=100&q=80' },
  { id: 'usr-10', name: 'Alan Turing', email: 'a.turing@chronosgrid.io', role: 'Operator', lastActive: '10d ago', status: 'Active', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&h=100&q=80' }
];
