import React, { useState, useEffect, useCallback } from 'react';
import MetricCards from './MetricCards';
import TransactionTable from './TransactionTable';
import SystemHealth from './SystemHealth';
import RiskAlerts from './RiskAlerts';
import LiquidityFlow from './LiquidityFlow';
import {
  fetchMetrics,
  fetchTransactions,
  fetchSystemHealth,
  fetchRiskAlerts,
  fetchLiquidity,
} from '../api';

const REFRESH_MS = 5000;

function Dashboard() {
  const [metrics, setMetrics] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [systemHealth, setSystemHealth] = useState([]);
  const [riskAlerts, setRiskAlerts] = useState([]);
  const [liquidity, setLiquidity] = useState([]);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadAll = useCallback(async () => {
    const [m, t, h, r, l] = await Promise.all([
      fetchMetrics(),
      fetchTransactions(),
      fetchSystemHealth(),
      fetchRiskAlerts(),
      fetchLiquidity(),
    ]);
    setMetrics(m);
    setTransactions(t);
    setSystemHealth(h);
    setRiskAlerts(r);
    setLiquidity(l);
    setLastUpdated(new Date());
    setLoading(false);
  }, []);

  // Initial load + polling every REFRESH_MS.
  useEffect(() => {
    loadAll();
    const interval = setInterval(loadAll, REFRESH_MS);
    return () => clearInterval(interval);
  }, [loadAll]);

  if (loading) {
    return (
      <div className="cg-loading">
        <div className="cg-spinner" />
        <p>Connecting to ChronosGrid settlement network…</p>
      </div>
    );
  }

  return (
    <div className="cg-dashboard">
      <div className="cg-dashboard-head">
        <h2 className="cg-section-title">Operations Overview</h2>
        {lastUpdated && (
          <span className="cg-updated">
            Last updated {lastUpdated.toLocaleTimeString('en-US', { hour12: false })}
          </span>
        )}
      </div>

      <MetricCards metrics={metrics} />

      <div className="cg-grid-main">
        <TransactionTable transactions={transactions} />
        <div className="cg-side-stack">
          <SystemHealth services={systemHealth} />
          <LiquidityFlow markets={liquidity} />
        </div>
      </div>

      <RiskAlerts alerts={riskAlerts} />
    </div>
  );
}

export default Dashboard;
