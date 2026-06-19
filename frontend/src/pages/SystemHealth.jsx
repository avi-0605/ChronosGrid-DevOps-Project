import React, { useState, useEffect } from 'react';
import {
  FiAlertTriangle,
  FiClock,
  FiRefreshCw,
  FiServer,
  FiChevronRight
} from 'react-icons/fi';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';
import Button from '../components/UI/Button';
import Badge from '../components/UI/Badge';
import { SkeletonSystemHealth } from '../components/UI/SkeletonLoader';
import CountUp from '../components/UI/CountUp';

const SystemHealth = () => {
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  // Config states
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [lastChecked, setLastChecked] = useState(new Date().toLocaleTimeString());
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Sparkline mock data for the service cards
  const sparklineUp = [
    { value: 38 }, { value: 42 }, { value: 40 }, { value: 45 }, { value: 41 }, { value: 43 },
    { value: 39 }, { value: 44 }, { value: 42 }, { value: 40 }, { value: 38 }, { value: 42 }
  ];
  const sparklineDegraded = [
    { value: 180 }, { value: 190 }, { value: 185 }, { value: 195 }, { value: 190 }, { value: 187 },
    { value: 210 }, { value: 240 }, { value: 480 }, { value: 390 }, { value: 310 }, { value: 287 }
  ];

  // 6 Services detailed state
  const services = [
    { name: 'Payment Network', status: 'UP', uptime: '99.99%', latency: '42ms', errorRate: '0.01%', reqSec: 1420, lastIncident: '12d ago', sparkline: sparklineUp },
    { name: 'Stock Exchange API', status: 'UP', uptime: '99.97%', latency: '38ms', errorRate: '0.02%', reqSec: 840, lastIncident: '1d ago', sparkline: sparklineUp },
    { name: 'Clearing House', status: 'Degraded', uptime: '98.2%', latency: '287ms', errorRate: '1.8%', reqSec: 340, lastIncident: '2h ago', sparkline: sparklineDegraded, note: 'Investigating latency spike' },
    { name: 'Settlement Engine', status: 'UP', uptime: '99.95%', latency: '55ms', errorRate: '0.03%', reqSec: 1100, lastIncident: '5d ago', sparkline: sparklineUp },
    { name: 'Central Banking API', status: 'UP', uptime: '99.99%', latency: '29ms', errorRate: '0.01%', reqSec: 250, lastIncident: 'None', sparkline: sparklineUp },
    { name: 'Insurance Network', status: 'UP', uptime: '99.91%', latency: '67ms', errorRate: '0.04%', reqSec: 180, lastIncident: '18d ago', sparkline: sparklineUp }
  ];

  // 12 Data Centers Grid list
  const dataCenters = [
    { name: 'US-East-1', location: 'N. Virginia, USA', nodes: 85, status: 'UP', load: 68 },
    { name: 'US-West-2', location: 'Oregon, USA', nodes: 50, status: 'UP', load: 42 },
    { name: 'EU-Frankfurt', location: 'Frankfurt, DE', nodes: 90, status: 'UP', load: 74 },
    { name: 'EU-London', location: 'London, UK', nodes: 70, status: 'UP', load: 61 },
    { name: 'APAC-Singapore', location: 'Singapore, SG', nodes: 95, status: 'UP', load: 88 },
    { name: 'APAC-Tokyo', location: 'Tokyo, JP', nodes: 100, status: 'UP', load: 91 },
    { name: 'APAC-Sydney', location: 'Sydney, AU', nodes: 40, status: 'UP', load: 35 },
    { name: 'SA-SaoPaulo', location: 'São Paulo, BR', nodes: 45, status: 'UP', load: 52 },
    { name: 'US-Central-1', location: 'Iowa, USA', nodes: 60, status: 'UP', load: 31 },
    { name: 'EU-Paris', location: 'Paris, FR', nodes: 55, status: 'UP', load: 58 },
    { name: 'EU-Ireland', location: 'Dublin, IE', nodes: 80, status: 'UP', load: 69 },
    { name: 'APAC-Mumbai', location: 'Mumbai, IN', nodes: 72, status: 'UP', load: 49 }
  ];

  // Response Time line chart data (last 24 hours with Clearing House spike 2h ago)
  const lineChartData = [
    { time: '00:00', 'Payment Network': 40, 'Clearing House': 180, 'Settlement Engine': 52 },
    { time: '02:00', 'Payment Network': 42, 'Clearing House': 185, 'Settlement Engine': 54 },
    { time: '04:00', 'Payment Network': 38, 'Clearing House': 178, 'Settlement Engine': 50 },
    { time: '06:00', 'Payment Network': 41, 'Clearing House': 182, 'Settlement Engine': 55 },
    { time: '08:00', 'Payment Network': 43, 'Clearing House': 190, 'Settlement Engine': 56 },
    { time: '10:00', 'Payment Network': 45, 'Clearing House': 195, 'Settlement Engine': 58 },
    { time: '12:00', 'Payment Network': 40, 'Clearing House': 188, 'Settlement Engine': 53 },
    { time: '14:00', 'Payment Network': 42, 'Clearing House': 192, 'Settlement Engine': 54 },
    { time: '16:00', 'Payment Network': 39, 'Clearing House': 180, 'Settlement Engine': 51 },
    { time: '18:00', 'Payment Network': 41, 'Clearing House': 185, 'Settlement Engine': 55 },
    { time: '20:00', 'Payment Network': 43, 'Clearing House': 480, 'Settlement Engine': 57 }, // Latency spike around 2h ago
    { time: '22:00', 'Payment Network': 42, 'Clearing House': 287, 'Settlement Engine': 55 }
  ];

  // Simulation effect for auto-refresh
  useEffect(() => {
    if (!autoRefresh) return;
    const interval = setInterval(() => {
      setLastChecked(new Date().toLocaleTimeString());
    }, 6000);
    return () => clearInterval(interval);
  }, [autoRefresh]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      setLastChecked(new Date().toLocaleTimeString());
    }, 800);
  };

  const getStatusColor = (status) => {
    if (status === 'UP') return 'var(--success)';
    if (status === 'Degraded') return 'var(--warning)';
    return 'var(--danger)';
  };

  return (
    <div className="system-health-page flex flex-column gap-6">
      
      {/* SECTION 1 - Header */}
      <div className="flex justify-between align-center" style={{ flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ color: '#0A2540', fontWeight: 700, fontSize: '32px', marginBottom: '4px' }}>
            Infrastructure Health
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
            47 nodes across 12 data centers — 5 continents
          </p>
        </div>

        <div className="flex align-center gap-4 wrap">
          {/* Auto-refresh toggle */}
          <div className="flex align-center gap-2">
            <span className="text-secondary text-small font-semibold">Auto-refresh</span>
            <button
              onClick={() => setAutoRefresh(!autoRefresh)}
              className="btn btn-outline"
              style={{
                height: '32px',
                padding: '0 12px',
                fontSize: '12px',
                borderColor: autoRefresh ? 'var(--success)' : 'var(--border)',
                backgroundColor: autoRefresh ? 'rgba(0, 179, 126, 0.08)' : 'transparent',
                color: autoRefresh ? 'var(--success)' : 'var(--text-secondary)',
                fontWeight: 600
              }}
            >
              {autoRefresh ? 'ON' : 'OFF'}
            </button>
          </div>

          <span className="mono text-muted text-small flex align-center gap-1">
            <FiClock size={13} /> Last Checked: {lastChecked}
          </span>

          <Button
            variant="primary"
            icon={FiRefreshCw}
            loading={isRefreshing}
            onClick={handleRefresh}
            style={{ backgroundColor: 'var(--accent)', borderColor: 'var(--accent)' }}
          >
            Run Health Check
          </Button>
        </div>
      </div>

      {isLoading ? (
        <SkeletonSystemHealth />
      ) : (
        <>
          {/* SECTION 2 - Overall Health Score Banner */}
      <div className="card text-center flex flex-column align-center gap-4" style={{ padding: '32px', backgroundColor: 'white' }}>
        <div>
          <div className="mono font-bold" style={{ fontSize: '64px', color: 'var(--success)', lineHeight: 1 }}>
            <CountUp to={99.8} decimals={1} suffix="%" />
          </div>
          <h2 style={{ fontSize: '18px', fontWeight: 700, color: '#0A2540', marginTop: '8px' }}>
            All critical systems operational
          </h2>
        </div>

        <div className="flex justify-center gap-8 wrap" style={{ width: '100%', maxWidth: '800px', borderTop: '1px solid var(--border)', paddingTop: '20px' }}>
          <div className="flex flex-column align-center">
            <span className="text-secondary text-small" style={{ fontWeight: 600 }}>System Uptime</span>
            <span className="mono font-bold" style={{ fontSize: '18px', color: 'var(--text-primary)', marginTop: '4px' }}><CountUp to={99.98} decimals={2} suffix="%" /></span>
          </div>
          <div style={{ width: '1px', backgroundColor: 'var(--border)', alignSelf: 'stretch' }} />
          
          <div className="flex flex-column align-center">
            <span className="text-secondary text-small" style={{ fontWeight: 600 }}>Avg Response</span>
            <span className="mono font-bold" style={{ fontSize: '18px', color: 'var(--text-primary)', marginTop: '4px' }}><CountUp to={42} decimals={0} suffix="ms" /></span>
          </div>
          <div style={{ width: '1px', backgroundColor: 'var(--border)', alignSelf: 'stretch' }} />

          <div className="flex flex-column align-center">
            <span className="text-secondary text-small" style={{ fontWeight: 600 }}>Active Nodes</span>
            <span className="mono font-bold" style={{ fontSize: '18px', color: 'var(--text-primary)', marginTop: '4px' }}><CountUp to={847} decimals={0} /> / 850</span>
          </div>
          <div style={{ width: '1px', backgroundColor: 'var(--border)', alignSelf: 'stretch' }} />

          <div className="flex flex-column align-center">
            <span className="text-secondary text-small" style={{ fontWeight: 600 }}>Incidents Today</span>
            <span className="mono font-bold" style={{ fontSize: '18px', color: 'var(--danger)', marginTop: '4px' }}><CountUp to={2} decimals={0} /></span>
          </div>
        </div>
      </div>

      {/* SECTION 3 - Services Grid (2x3 grid) */}
      <div className="grid grid-cols-3 gap-6">
        {services.map((service, idx) => {
          const isDegraded = service.status === 'Degraded';
          
          return (
            <div
              key={idx}
              className="card flex flex-column justify-between gap-4"
              style={{
                padding: '24px',
                borderLeft: isDegraded ? '4px solid var(--warning)' : '1px solid var(--border)',
                backgroundColor: isDegraded ? 'rgba(245, 158, 11, 0.04)' : 'white'
              }}
            >
              <div className="flex justify-between align-start">
                <div className="flex flex-column gap-1">
                  <span className="font-bold" style={{ fontSize: '15px', color: '#0A2540' }}>{service.name}</span>
                  <span className="text-muted text-small font-semibold">Last Incident: {service.lastIncident}</span>
                </div>
                <Badge status={service.status}>{service.status}</Badge>
              </div>

              {/* Sparkline area */}
              <div className="flex flex-column gap-1">
                <span className="text-secondary text-small" style={{ fontWeight: 600 }}>Latency Trend (24h)</span>
                <div style={{ height: '40px', width: '100%', overflow: 'hidden', marginTop: '4px' }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={service.sparkline}>
                      <Line
                        type="monotone"
                        dataKey="value"
                        stroke={isDegraded ? 'var(--warning)' : 'var(--accent)'}
                        strokeWidth={1.5}
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2" style={{ borderTop: '1px solid var(--border)', paddingTop: '12px' }}>
                <div>
                  <span className="text-secondary text-small">Uptime</span>
                  <div className="mono font-semibold text-small" style={{ color: 'var(--text-primary)' }}>{service.uptime}</div>
                </div>
                <div>
                  <span className="text-secondary text-small">Req/sec</span>
                  <div className="mono font-semibold text-small" style={{ color: 'var(--text-primary)' }}>{service.reqSec}/s</div>
                </div>
                <div>
                  <span className="text-secondary text-small">Error Rate</span>
                  <div className="mono font-semibold text-small" style={{ color: isDegraded ? 'var(--danger)' : 'var(--text-primary)' }}>
                    {service.errorRate}
                  </div>
                </div>
              </div>

              {isDegraded && (
                <div className="flex align-center gap-2" style={{ backgroundColor: '#FEF3C7', padding: '6px 12px', borderRadius: '4px', border: '1px dashed rgba(245,158,11,0.3)' }}>
                  <FiAlertTriangle size={14} style={{ color: 'var(--warning)', flexShrink: 0 }} />
                  <span className="font-semibold" style={{ fontSize: '11px', color: 'var(--text-primary)' }}>{service.note}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* SECTION 4 - Two columns (Chart & Incident Log) */}
      <div className="grid grid-cols-2 gap-6" style={{ gridTemplateColumns: '1.2fr 0.8fr' }}>
        
        {/* Left Column - Response Time Chart */}
        <div className="card flex flex-column gap-4" style={{ padding: '24px' }}>
          <div>
            <h2 style={{ fontSize: '16px', fontWeight: 600 }}>Response Time Timeline</h2>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Hourly latency check logs across core connectors.</p>
          </div>

          <div style={{ width: '100%', height: '280px', position: 'relative' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                <XAxis
                  dataKey="time"
                  stroke="var(--text-secondary)"
                  tickLine={false}
                  axisLine={false}
                  dy={10}
                  style={{ fontSize: '11px' }}
                />
                <YAxis
                  stroke="var(--text-secondary)"
                  tickLine={false}
                  axisLine={false}
                  dx={-5}
                  style={{ fontSize: '11px', fontFamily: 'var(--font-mono)' }}
                />
                <Tooltip />
                <Legend verticalAlign="top" height={36} iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '12px' }} />
                <Line
                  type="monotone"
                  dataKey="Payment Network"
                  stroke="var(--success)"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="Clearing House"
                  stroke="var(--warning)"
                  strokeWidth={2.5}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="Settlement Engine"
                  stroke="var(--accent2)"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Column - Incident Log */}
        <div className="card flex flex-column justify-between gap-4" style={{ padding: '24px' }}>
          <div className="flex flex-column gap-3">
            <div>
              <h2 style={{ fontSize: '16px', fontWeight: 600 }}>Incident Log</h2>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Historical audit alerts from threat vectors.</p>
            </div>

            <div className="flex flex-column gap-3" style={{ marginTop: '8px' }}>
              
              {/* Incident 1 */}
              <div
                className="flex justify-between align-start"
                style={{
                  padding: '12px',
                  borderLeft: '3px solid var(--danger)',
                  backgroundColor: 'rgba(239, 68, 68, 0.03)',
                  borderRadius: '0 4px 4px 0'
                }}
              >
                <div className="flex flex-column gap-1">
                  <span className="font-bold text-small" style={{ color: 'var(--text-primary)' }}>
                    Clearing House latency elevated
                  </span>
                  <span className="mono text-muted text-small">
                    2h ago &middot; Priority: P2
                  </span>
                </div>
                <Badge status="degraded">ONGOING</Badge>
              </div>

              {/* Incident 2 */}
              <div
                className="flex justify-between align-start"
                style={{
                  padding: '12px',
                  borderLeft: '3px solid var(--warning)',
                  backgroundColor: '#F8FAFC',
                  borderRadius: '0 4px 4px 0'
                }}
              >
                <div className="flex flex-column gap-1">
                  <span className="font-bold text-small" style={{ color: 'var(--text-primary)' }}>
                    Payment Network packet loss
                  </span>
                  <span className="mono text-muted text-small">
                    8h ago &middot; Priority: P3 &middot; Duration: 4min
                  </span>
                </div>
                <Badge status="success">RESOLVED</Badge>
              </div>

              {/* Incident 3 */}
              <div
                className="flex justify-between align-start"
                style={{
                  padding: '12px',
                  borderLeft: '3px solid var(--warning)',
                  backgroundColor: '#F8FAFC',
                  borderRadius: '0 4px 4px 0'
                }}
              >
                <div className="flex flex-column gap-1">
                  <span className="font-bold text-small" style={{ color: 'var(--text-primary)' }}>
                    Stock Exchange API timeout
                  </span>
                  <span className="mono text-muted text-small">
                    1d ago &middot; Priority: P2 &middot; Duration: 12min
                  </span>
                </div>
                <Badge status="success">RESOLVED</Badge>
              </div>

            </div>
          </div>

          <a href="#incidents" className="font-semibold" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            View full incident history <FiChevronRight size={16} />
          </a>
        </div>
      </div>

      {/* SECTION 5 - Node Status Map (text-based grid) */}
      <div className="flex flex-column gap-4">
        <h2 style={{ fontSize: '16px', fontWeight: 600 }}>Data Center Node Map</h2>
        
        <div className="grid grid-cols-4 gap-4">
          {dataCenters.map((dc, idx) => (
            <div key={idx} className="card flex flex-column gap-3" style={{ padding: '16px 20px', backgroundColor: 'white' }}>
              <div className="flex justify-between align-center">
                <div className="flex align-center gap-2">
                  <FiServer size={14} className="text-secondary" />
                  <span className="font-bold" style={{ fontSize: '14px', color: '#0A2540' }}>{dc.name}</span>
                </div>
                <span className="status-dot" style={{ backgroundColor: getStatusColor(dc.status) }} />
              </div>

              <div className="flex flex-column gap-1" style={{ fontSize: '12.5px' }}>
                <div className="flex justify-between">
                  <span className="text-secondary">Location:</span>
                  <span className="font-semibold text-right">{dc.location}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary">Active Nodes:</span>
                  <span className="mono font-semibold">{dc.nodes} nodes</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary">Core Load:</span>
                  <span className="mono font-semibold">{dc.load}%</span>
                </div>
              </div>

              {/* DC Load progress bar */}
              <div style={{ width: '100%', height: '6px', backgroundColor: 'var(--background)', borderRadius: '3px', overflow: 'hidden', marginTop: '4px' }}>
                <div
                  style={{
                    height: '100%',
                    width: `${dc.load}%`,
                    backgroundColor: dc.load > 90 ? 'var(--danger)' : dc.load > 75 ? 'var(--warning)' : 'var(--accent2)',
                    borderRadius: '3px'
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
        </>
      )}

    </div>
  );
};

export default SystemHealth;
