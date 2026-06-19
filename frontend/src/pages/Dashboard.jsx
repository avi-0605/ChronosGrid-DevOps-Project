import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  FiZap,
  FiShield,
  FiBell,
  FiDownload,
  FiPlay,
  FiChevronRight,
  FiCheckCircle,
  FiRefreshCw
} from 'react-icons/fi';
import Button from '../components/UI/Button';
import Badge from '../components/UI/Badge';
import Modal from '../components/UI/Modal';
import { useChronosGrid } from '../hooks/useRealtime';
import CountUp from '../components/UI/CountUp';

const FiIndianRupee = ({ size = 18, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M6 3h12M6 8h12M6 3a6 6 0 0 1 6 6c0 3.3-2.7 6-6 6M9 15l10 7" />
  </svg>
);

const Dashboard = () => {
  const {
    metrics,
    transactions,
    systemHealth,
    alerts,
    liquidity
  } = useChronosGrid();

  // Shimmer Loader state
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Time display state
  const [currentTime, setCurrentTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Flash pulses on metric updates
  const [tpsPulse, setTpsPulse] = useState(false);
  const [volPulse, setVolPulse] = useState(false);
  const [alertsPulse, setAlertsPulse] = useState(false);

  const prevTps = useRef(metrics.transactionsPerSec);
  const prevVol = useRef(metrics.volumeProcessed);
  const prevAlerts = useRef(metrics.activeAlerts);

  useEffect(() => {
    if (prevTps.current !== metrics.transactionsPerSec) {
      setTpsPulse(true);
      const timer = setTimeout(() => setTpsPulse(false), 600);
      prevTps.current = metrics.transactionsPerSec;
      return () => clearTimeout(timer);
    }
  }, [metrics.transactionsPerSec]);

  useEffect(() => {
    if (prevVol.current !== metrics.volumeProcessed) {
      setVolPulse(true);
      const timer = setTimeout(() => setVolPulse(false), 600);
      prevVol.current = metrics.volumeProcessed;
      return () => clearTimeout(timer);
    }
  }, [metrics.volumeProcessed]);

  useEffect(() => {
    if (prevAlerts.current !== metrics.activeAlerts) {
      setAlertsPulse(true);
      const timer = setTimeout(() => setAlertsPulse(false), 600);
      prevAlerts.current = metrics.activeAlerts;
      return () => clearTimeout(timer);
    }
  }, [metrics.activeAlerts]);

  // Interactive diagnostic modal states
  const [showDiagModal, setShowDiagModal] = useState(false);
  const [diagLogs, setDiagLogs] = useState([]);
  const [isRunningDiag, setIsRunningDiag] = useState(false);

  const startDiagnostics = () => {
    setShowDiagModal(true);
    setIsRunningDiag(true);
    setDiagLogs([]);
    
    const steps = [
      'Establishing secure SSL/TLS handshake with gateway nodes...',
      'Verifying HSM cluster key synchronization (Compliance standard FIPS 140-2)...',
      'Pinging down-market settlement connectors (US, EU, APAC, Emerging)...',
      'Validating Clearing House ledger transaction write queue...',
      'Diagnostic scan complete. All primary systems operational (99.98% SLA).'
    ];

    steps.forEach((step, idx) => {
      setTimeout(() => {
        setDiagLogs(prev => [...prev, step]);
        if (idx === steps.length - 1) {
          setIsRunningDiag(false);
        }
      }, (idx + 1) * 600);
    });
  };

  // derived lists from context
  const recentTransactions = transactions.slice(0, 8);
  const systemStatuses = systemHealth;
  const riskAlerts = alerts.slice(0, 3);
  const liquidityMarkets = liquidity.slice(0, 4);

  // Format date helper
  const formatDateTime = (date) => {
    return date.toLocaleString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  };

  // Rendering Shimmer Loader
  if (isLoading) {
    return (
      <div className="dashboard-page flex flex-column gap-6">
        {/* Header Shimmer */}
        <div className="flex justify-between align-center">
          <div style={{ width: '45%' }}>
            <div className="shimmer-wrapper shimmer-title" style={{ height: '36px', width: '80%', marginBottom: '8px' }} />
            <div className="shimmer-wrapper shimmer-line" style={{ width: '100%' }} />
          </div>
          <div className="flex gap-3" style={{ width: '30%' }}>
            <div className="shimmer-wrapper shimmer-line" style={{ height: '40px', borderRadius: '6px' }} />
            <div className="shimmer-wrapper shimmer-line" style={{ height: '40px', borderRadius: '6px' }} />
          </div>
        </div>

        {/* Top metrics shimmer */}
        <div className="grid grid-cols-4 gap-4">
          <div className="shimmer-card">
            <div className="shimmer-wrapper shimmer-title" style={{ width: '60%' }} />
            <div className="shimmer-wrapper shimmer-value" />
            <div className="shimmer-wrapper shimmer-line-short" />
          </div>
          <div className="shimmer-card">
            <div className="shimmer-wrapper shimmer-title" style={{ width: '50%' }} />
            <div className="shimmer-wrapper shimmer-value" />
            <div className="shimmer-wrapper shimmer-line-short" />
          </div>
          <div className="shimmer-card">
            <div className="shimmer-wrapper shimmer-title" style={{ width: '70%' }} />
            <div className="shimmer-wrapper shimmer-value" />
            <div className="shimmer-wrapper shimmer-line-short" />
          </div>
          <div className="shimmer-card">
            <div className="shimmer-wrapper shimmer-title" style={{ width: '40%' }} />
            <div className="shimmer-wrapper shimmer-value" />
            <div className="shimmer-wrapper shimmer-line-short" />
          </div>
        </div>

        {/* Columns Shimmer */}
        <div className="grid grid-cols-2 gap-6" style={{ gridTemplateColumns: '1.2fr 0.8fr' }}>
          <div className="card" style={{ height: '420px', padding: '24px' }}>
            <div className="shimmer-wrapper shimmer-title" style={{ width: '30%', marginBottom: '20px' }} />
            <div className="shimmer-wrapper shimmer-line" style={{ height: '32px', marginBottom: '12px' }} />
            {[...Array(6)].map((_, i) => (
              <div key={i} className="shimmer-wrapper shimmer-line" style={{ height: '36px', marginBottom: '8px' }} />
            ))}
          </div>

          <div className="card" style={{ height: '420px', padding: '24px' }}>
            <div className="shimmer-wrapper shimmer-title" style={{ width: '40%', marginBottom: '20px' }} />
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex justify-between" style={{ marginBottom: '18px' }}>
                <div className="shimmer-wrapper shimmer-line" style={{ height: '24px', width: '50%' }} />
                <div className="shimmer-wrapper shimmer-line" style={{ height: '24px', width: '25%' }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page flex flex-column gap-6">
      {/* SECTION 1 - Page Header */}
      <div className="flex justify-between align-center" style={{ flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ color: '#0A2540', fontWeight: 700, fontSize: '32px', marginBottom: '4px' }}>
            Operations Overview
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
            Real-time financial infrastructure monitoring — Last updated just now
          </p>
        </div>

        <div className="flex align-center gap-4 wrap">
          <span className="mono text-secondary text-small font-semibold">
            {formatDateTime(currentTime)}
          </span>
          <div className="flex gap-2">
            <Button variant="outline" icon={FiDownload}>
              Export Report
            </Button>
            <Button
              variant="primary"
              icon={FiPlay}
              onClick={startDiagnostics}
              style={{ backgroundColor: 'var(--accent)', borderColor: 'var(--accent)' }}
            >
              Run Diagnostics
            </Button>
          </div>
        </div>
      </div>

      {/* SECTION 2 - Top KPI Metric Cards */}
      <div className="grid grid-cols-4 gap-4">
        {/* Card 1 - Transactions Per Second */}
        <div className="card flex flex-column justify-between" style={{ padding: '24px', minHeight: '140px' }}>
          <div className="flex justify-between align-start">
            <div>
              <span className="metric-card-title">Transactions / sec</span>
              <div className={`mono font-bold ${tpsPulse ? 'pulse-flash' : ''}`} style={{ fontSize: '36px', color: '#0A2540', marginTop: '6px', fontFamily: 'var(--font-mono)' }}>
                <CountUp to={metrics.transactionsPerSec} decimals={0} />
              </div>
            </div>
            <div className="metric-card-icon-container" style={{ backgroundColor: 'rgba(0, 179, 126, 0.1)', color: 'var(--accent)' }}>
              <FiZap size={18} />
            </div>
          </div>
          <span className="metric-card-trend trend-up flex align-center gap-1" style={{ fontSize: '12px', width: 'max-content', marginTop: '12px' }}>
            ↑ 12.4% vs yesterday
          </span>
        </div>

        {/* Card 2 - Volume Processed */}
        <div className="card flex flex-column justify-between" style={{ padding: '24px', minHeight: '140px' }}>
          <div className="flex justify-between align-start">
            <div>
              <span className="metric-card-title">Total volume today</span>
              <div className={`mono font-bold ${volPulse ? 'pulse-flash' : ''}`} style={{ fontSize: '36px', color: '#0A2540', marginTop: '6px', fontFamily: 'var(--font-mono)' }}>
                <CountUp to={metrics.volumeProcessed / 1e7} decimals={2} prefix="₹" suffix=" Cr" />
              </div>
            </div>
            <div className="metric-card-icon-container" style={{ backgroundColor: 'rgba(99, 91, 255, 0.1)', color: 'var(--accent2)' }}>
              <FiIndianRupee size={18} />
            </div>
          </div>
          <span className="metric-card-trend trend-up flex align-center gap-1" style={{ fontSize: '12px', width: 'max-content', marginTop: '12px' }}>
            ↑ 8.2% vs yesterday
          </span>
        </div>

        {/* Card 3 - System Uptime */}
        <div className="card flex flex-column justify-between" style={{ padding: '24px', minHeight: '140px' }}>
          <div className="flex justify-between align-start">
            <div>
              <span className="metric-card-title">Uptime last 30 days</span>
              <div className="mono font-bold" style={{ fontSize: '36px', color: '#0A2540', marginTop: '6px', fontFamily: 'var(--font-mono)' }}>
                <CountUp to={metrics.systemUptime} decimals={2} suffix="%" />
              </div>
            </div>
            <div className="metric-card-icon-container" style={{ backgroundColor: 'rgba(59, 130, 246, 0.1)', color: 'var(--info)' }}>
              <FiShield size={18} />
            </div>
          </div>
          {/* Progress bar */}
          <div style={{ width: '100%', height: '6px', backgroundColor: 'var(--background)', borderRadius: '3px', marginTop: '16px', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${metrics.systemUptime}%`, backgroundColor: 'var(--success)', borderRadius: '3px' }} />
          </div>
        </div>

        {/* Card 4 - Active Alerts */}
        <div className="card flex flex-column justify-between" style={{ padding: '24px', minHeight: '140px' }}>
          <div className="flex justify-between align-start">
            <div>
              <span className="metric-card-title">Alerts requiring attention</span>
              <div className={`mono font-bold ${alertsPulse ? 'pulse-flash' : ''}`} style={{ fontSize: '36px', color: metrics.activeAlerts > 0 ? 'var(--danger)' : 'var(--success)', marginTop: '6px', fontFamily: 'var(--font-mono)' }}>
                <CountUp to={metrics.activeAlerts} decimals={0} />
              </div>
            </div>
            <div className="metric-card-icon-container" style={{ backgroundColor: metrics.activeAlerts > 0 ? 'rgba(239, 68, 68, 0.1)' : 'rgba(0, 179, 126, 0.1)', color: metrics.activeAlerts > 0 ? 'var(--danger)' : 'var(--success)' }}>
              <FiBell size={18} />
            </div>
          </div>
          <span className="metric-card-trend flex align-center gap-1" style={{ fontSize: '12px', width: 'max-content', marginTop: '12px', color: 'var(--text-secondary)' }}>
            Active security logs
          </span>
        </div>
      </div>

      {/* SECTION 3 - Two column layout */}
      <div className="grid grid-cols-2 gap-6" style={{ gridTemplateColumns: '1.2fr 0.8fr' }}>
        {/* Left Column - Recent Transactions */}
        <div className="card flex flex-column gap-4" style={{ padding: '24px' }}>
          <div>
            <h2 style={{ fontSize: '16px', fontWeight: 600 }}>Recent Transactions</h2>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Audit trails of clearings settled across corridors.</p>
          </div>

          <div className="table-container" style={{ border: 'none' }}>
            <table className="table">
              <thead>
                <tr>
                  <th>TXN ID</th>
                  <th>Amount</th>
                  <th>From</th>
                  <th>To</th>
                  <th>Status</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                {recentTransactions.map((tx) => (
                  <tr key={tx.id}>
                    <td className="mono font-semibold" style={{ color: 'var(--accent2)' }}>{tx.id}</td>
                    <td className="mono font-bold">
                      {new Intl.NumberFormat('en-IN', { style: 'currency', currency: tx.currency }).format(tx.amount)}
                    </td>
                    <td className="font-semibold">{tx.sourceBank}</td>
                    <td className="font-semibold">{tx.destinationBank}</td>
                    <td>
                      <Badge status={tx.status}>{tx.status}</Badge>
                    </td>
                    <td className="mono text-secondary">
                      {new Date(tx.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Link to="/transactions" className="font-semibold" style={{ alignSelf: 'flex-start', marginTop: '8px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            View all transactions <FiChevronRight size={16} />
          </Link>
        </div>

        {/* Right Column - System Health */}
        <div className="card flex flex-column gap-4" style={{ padding: '24px' }}>
          <div>
            <h2 style={{ fontSize: '16px', fontWeight: 600 }}>System Health</h2>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Status checks of primary network interfaces.</p>
          </div>

          <div className="flex flex-column gap-2">
            {systemStatuses.map((sys, idx) => (
              <div
                key={idx}
                className="flex justify-between align-center"
                style={{
                  padding: '12px 16px',
                  borderRadius: '6px',
                  backgroundColor: sys.status === 'Degraded' ? 'rgba(245, 158, 11, 0.1)' : 'transparent',
                  border: sys.status === 'Degraded' ? '1px dashed rgba(245, 158, 11, 0.3)' : '1px solid transparent'
                }}
              >
                <div className="flex align-center gap-3">
                  <span
                    className="status-dot"
                    style={{
                      backgroundColor: sys.status === 'UP' ? 'var(--success)' : 'var(--warning)',
                      boxShadow: `0 0 6px ${sys.status === 'UP' ? 'var(--success)' : 'var(--warning)'}`
                    }}
                  />
                  <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>{sys.name}</span>
                </div>
                <div className="flex align-center gap-4">
                  <span className="mono text-secondary">{sys.latency}ms</span>
                  <Badge status={sys.status}>{sys.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 4 - Bottom row */}
      <div className="grid grid-cols-3 gap-6">
        {/* Bottom Card 1 - Risk Alerts */}
        <div className="card flex flex-column justify-between gap-4" style={{ padding: '24px' }}>
          <div className="flex flex-column gap-3">
            <div>
              <h2 style={{ fontSize: '16px', fontWeight: 600 }}>Risk Alerts</h2>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Active warnings requiring clearance.</p>
            </div>

            <div className="flex flex-column gap-3" style={{ marginTop: '8px' }}>
              {riskAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="flex flex-column gap-1"
                  style={{
                    paddingLeft: '12px',
                    borderLeft: alert.severity === 'CRITICAL' || alert.severity === 'HIGH' ? '3px solid var(--danger)' : '3px solid var(--warning)'
                  }}
                >
                  <div className="flex align-center gap-2">
                    <Badge status={alert.severity}>{alert.severity}</Badge>
                    <span className="mono text-muted text-small">{alert.triggered}</span>
                  </div>
                  <p className="font-semibold" style={{ fontSize: '12.5px', color: 'var(--text-primary)', marginTop: '2px' }}>
                    {alert.name}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <Link to="/alerts" className="font-semibold" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', marginTop: '12px' }}>
            View all alerts <FiChevronRight size={16} />
          </Link>
        </div>

        {/* Bottom Card 2 - Liquidity Flow */}
        <div className="card flex flex-column gap-4" style={{ padding: '24px' }}>
          <div>
            <h2 style={{ fontSize: '16px', fontWeight: 600 }}>Liquidity Flow</h2>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Asset volumes inside target floors.</p>
          </div>

          <div className="flex flex-column gap-4" style={{ marginTop: '8px' }}>
            {liquidityMarkets.map((market, idx) => (
              <div key={idx} className="flex flex-column gap-2">
                <div className="flex justify-between text-small font-semibold">
                  <span>{market.market.replace(' (INR)', '')}</span>
                  <span className="mono">{market.percent}%</span>
                </div>
                <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--background)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div
                    style={{
                      height: '100%',
                      width: `${Math.min(100, market.percent)}%`,
                      backgroundColor: market.status === 'Optimal' ? 'var(--success)' : market.status === 'Warning' ? 'var(--warning)' : 'var(--danger)',
                      borderRadius: '4px'
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Card 3 - Quick Stats */}
        <div className="card flex flex-column gap-4" style={{ padding: '24px' }}>
          <div>
            <h2 style={{ fontSize: '16px', fontWeight: 600 }}>Quick Stats</h2>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Aggregated operational counts.</p>
          </div>

          <div className="grid grid-cols-2 gap-4" style={{ marginTop: '8px', height: '100%' }}>
            <div className="flex flex-column gap-1" style={{ padding: '8px 12px', backgroundColor: 'var(--background)', borderRadius: '6px' }}>
              <span className="text-secondary text-small" style={{ fontWeight: 600 }}>Active Nodes</span>
              <div className="mono font-bold" style={{ fontSize: '18px', color: 'var(--text-primary)' }}>
                <CountUp to={847} />
              </div>
            </div>
            <div className="flex flex-column gap-1" style={{ padding: '8px 12px', backgroundColor: 'var(--background)', borderRadius: '6px' }}>
              <span className="text-secondary text-small" style={{ fontWeight: 600 }}>Failed Txns</span>
              <div className="mono font-bold" style={{ fontSize: '18px', color: 'var(--danger)' }}>
                <CountUp to={23} />
              </div>
            </div>
            <div className="flex flex-column gap-1" style={{ padding: '8px 12px', backgroundColor: 'var(--background)', borderRadius: '6px' }}>
              <span className="text-secondary text-small" style={{ fontWeight: 600 }}>Avg Response</span>
              <div className="mono font-bold" style={{ fontSize: '18px', color: 'var(--text-primary)' }}>
                <CountUp to={42} suffix="ms" />
              </div>
            </div>
            <div className="flex flex-column gap-1" style={{ padding: '8px 12px', backgroundColor: 'var(--background)', borderRadius: '6px' }}>
              <span className="text-secondary text-small" style={{ fontWeight: 600 }}>Data Centers</span>
              <div className="mono font-bold" style={{ fontSize: '18px', color: 'var(--text-primary)' }}>
                <CountUp to={12} />
              </div>
            </div>
            <div className="flex flex-column gap-1" style={{ padding: '8px 12px', backgroundColor: 'var(--background)', borderRadius: '6px' }}>
              <span className="text-secondary text-small" style={{ fontWeight: 600 }}>Countries</span>
              <div className="mono font-bold" style={{ fontSize: '18px', color: 'var(--text-primary)' }}>
                <CountUp to={47} />
              </div>
            </div>
            <div className="flex flex-column gap-1" style={{ padding: '8px 12px', backgroundColor: 'var(--background)', borderRadius: '6px' }}>
              <span className="text-secondary text-small" style={{ fontWeight: 600 }}>Compliance</span>
              <div className="mono font-bold" style={{ fontSize: '18px', color: 'var(--accent)' }}>
                <CountUp to={98.4} decimals={1} suffix="%" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Diagnostics Modal overlay */}
      <Modal
        isOpen={showDiagModal}
        onClose={() => setShowDiagModal(false)}
        title="Infrastructure Diagnostic Scan Logs"
      >
        <div className="flex flex-column gap-4">
          <div className="mono text-small" style={{
            backgroundColor: '#0F172A',
            color: '#38BDF8',
            padding: '16px',
            borderRadius: '6px',
            height: '180px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
            boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.5)'
          }}>
            {diagLogs.map((log, index) => (
              <div key={index} style={{ whiteSpace: 'pre-wrap' }}>
                {log.includes('complete') ? (
                  <span style={{ color: '#4ADE80', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <FiCheckCircle size={12} /> {log}
                  </span>
                ) : (
                  <span>{log}</span>
                )}
              </div>
            ))}
            {isRunningDiag && (
              <div className="flex align-center gap-2" style={{ color: '#E2E8F0', marginTop: '4px' }}>
                <FiRefreshCw className="spinner-sm spinner-light" style={{ animation: 'spin 1s linear infinite' }} />
                Scanning connections...
              </div>
            )}
          </div>
          <div className="flex justify-end" style={{ marginTop: '12px', borderTop: '1px solid var(--border)', paddingTop: '16px' }}>
            <Button variant="primary" onClick={() => setShowDiagModal(false)} disabled={isRunningDiag}>
              Close
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Dashboard;
