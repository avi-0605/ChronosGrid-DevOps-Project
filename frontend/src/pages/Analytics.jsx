import React, { useState, useEffect } from 'react';
import {
  FiCalendar,
  FiTrendingUp,
  FiTrendingDown
} from 'react-icons/fi';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  LineChart,
  Line,
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';
import Table from '../components/UI/Table';
import { SkeletonAnalytics } from '../components/UI/SkeletonLoader';

const Analytics = () => {
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);
  // Date range selector state
  const [dateRange, setDateRange] = useState('30d');

  // 30 days of historical data for AreaChart & Success Rate & Percentiles
  const generateHistoricalData = () => {
    const data = [];
    const baseVolume = 80; // Millions
    const baseSuccess = 96.5;
    
    for (let i = 1; i <= 30; i++) {
      const volumeRand = Math.random() * 30 - 10;
      const successRand = Math.random() * 2 - 1;
      
      data.push({
        day: `Day ${i}`,
        Volume: parseFloat((baseVolume + volumeRand).toFixed(1)),
        Success: parseFloat((baseSuccess + successRand).toFixed(2)),
        Pending: parseFloat((Math.random() * 1.5 + 1.0).toFixed(2)),
        Failed: parseFloat((Math.random() * 0.8 + 0.2).toFixed(2)),
        P50: Math.floor(Math.random() * 10 + 35),
        P95: Math.floor(Math.random() * 30 + 120),
        P99: Math.floor(Math.random() * 80 + 320),
      });
    }
    return data;
  };

  const [historicalData] = useState(generateHistoricalData());

  // Volume by Region data
  const regionalData = [
    { name: 'US', value: 1240, color: '#635BFF' }, // Accent2 (purple)
    { name: 'EU', value: 890, color: '#3B82F6' }, // Info (blue)
    { name: 'APAC', value: 670, color: '#00B37E' }, // Accent (emerald)
    { name: 'EMEA', value: 420, color: '#F59E0B' }, // Warning (amber)
    { name: 'Latam', value: 210, color: '#EF4444' } // Danger (red)
  ];

  // Top 10 banks by transaction volume
  const topBanks = [
    { rank: 1, name: 'State Bank of India', country: 'India', volume: '₹452.1B', transactions: '14,209,000', avgAmount: '₹31,818', change: '+4.2%' },
    { rank: 2, name: 'HDFC Bank', country: 'India', volume: '₹310.8B', transactions: '9,842,000', avgAmount: '₹31,578', change: '+2.8%' },
    { rank: 3, name: 'ICICI Bank', country: 'India', volume: '₹287.4B', transactions: '8,124,000', avgAmount: '₹35,376', change: '+1.5%' },
    { rank: 4, name: 'Axis Bank', country: 'India', volume: '₹240.2B', transactions: '7,450,000', avgAmount: '₹32,241', change: '-0.8%' },
    { rank: 5, name: 'Kotak Mahindra Bank', country: 'India', volume: '₹189.5B', transactions: '5,302,000', avgAmount: '₹35,741', change: '+0.5%' },
    { rank: 6, name: 'Punjab National Bank', country: 'India', volume: '₹165.3B', transactions: '4,890,000', avgAmount: '₹33,803', change: '+3.1%' },
    { rank: 7, name: 'Bank of Baroda', country: 'India', volume: '₹142.1B', transactions: '3,842,000', avgAmount: '₹36,985', change: '+1.8%' },
    { rank: 8, name: 'Union Bank of India', country: 'India', volume: '₹120.4B', transactions: '3,150,000', avgAmount: '₹38,222', change: '-1.4%' },
    { rank: 9, name: 'Canara Bank', country: 'India', volume: '₹98.2B', transactions: '2,904,000', avgAmount: '₹33,815', change: '+0.7%' },
    { rank: 10, name: 'IndusInd Bank', country: 'India', volume: '₹84.6B', transactions: '2,120,000', avgAmount: '₹39,905', change: '+2.1%' }
  ];

  const tableHeaders = [
    { key: 'rank', label: 'RANK', render: (val) => <span className="mono font-bold" style={{ color: 'var(--text-secondary)' }}>#{val}</span> },
    { key: 'name', label: 'BANK INSTITUTION', render: (val) => <span className="font-bold">{val}</span> },
    { key: 'country', label: 'COUNTRY', render: (val) => <span className="text-secondary">{val}</span> },
    { key: 'volume', label: 'TOTAL VOLUME', render: (val) => <span className="mono font-bold">{val}</span> },
    { key: 'transactions', label: 'TRANSACTIONS', render: (val) => <span className="mono text-secondary">{val}</span> },
    { key: 'avgAmount', label: 'AVG AMOUNT', render: (val) => <span className="mono text-secondary">{val}</span> },
    {
      key: 'change',
      label: 'MONTHLY CHANGE',
      render: (val) => {
        const isPositive = val.startsWith('+');
        return (
          <span
            className="flex align-center gap-1 font-semibold text-small"
            style={{ color: isPositive ? 'var(--success)' : 'var(--danger)' }}
          >
            {isPositive ? <FiTrendingUp size={13} /> : <FiTrendingDown size={13} />}
            {val}
          </span>
        );
      }
    }
  ];

  return (
    <div className="analytics-page flex flex-column gap-6">
      
      {/* SECTION 1 - Header + range selectors */}
      <div className="flex justify-between align-center" style={{ flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ color: '#0A2540', fontWeight: 700, fontSize: '32px', marginBottom: '4px' }}>
            System Analytics
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
            Deconstruct volume, latency spreads, error thresholds, and participant trends.
          </p>
        </div>

        <div className="flex align-center gap-3 wrap">
          <div className="flex align-center gap-2">
            <FiCalendar size={16} className="text-secondary" />
            <span className="text-secondary text-small font-semibold">Corridor Log Window:</span>
          </div>
          <div className="flex gap-2">
            {[
              { id: '7d', label: '7d' },
              { id: '30d', label: '30d' },
              { id: '90d', label: '90d' }
            ].map(range => (
              <button
                key={range.id}
                onClick={() => setDateRange(range.id)}
                className={`btn btn-sm ${dateRange === range.id ? 'btn-primary' : 'btn-outline'}`}
                style={{ height: '32px', padding: '0 12px' }}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {isLoading ? (
        <SkeletonAnalytics />
      ) : (
        <>
          {/* SECTION 2 - Charts Grid (2x2) */}
      <div className="grid grid-cols-2 gap-6">
        
        {/* Chart 1 - Transaction Volume Over Time */}
        <div className="card">
          <div style={{ marginBottom: '16px' }}>
            <h2 style={{ fontSize: '15px', fontWeight: 600 }}>Daily Transaction Volume (Millions INR)</h2>
            <p style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Total financial volume settled per working day.</p>
          </div>
          <div style={{ width: '100%', height: '240px', position: 'relative' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={historicalData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="volGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--success)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="var(--success)" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                <XAxis dataKey="day" stroke="var(--text-secondary)" tickLine={false} axisLine={false} style={{ fontSize: '11px' }} />
                <YAxis stroke="var(--text-secondary)" tickLine={false} axisLine={false} style={{ fontSize: '11px', fontFamily: 'var(--font-mono)' }} />
                <Tooltip />
                <Area type="monotone" dataKey="Volume" name="Volume (₹M)" stroke="var(--success)" strokeWidth={2} fillOpacity={1} fill="url(#volGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2 - Transaction Success Rate */}
        <div className="card">
          <div style={{ marginBottom: '16px' }}>
            <h2 style={{ fontSize: '15px', fontWeight: 600 }}>Transaction Status Ratios</h2>
            <p style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Daily settlement rates percentage over time.</p>
          </div>
          <div style={{ width: '100%', height: '240px', position: 'relative' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={historicalData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                <XAxis dataKey="day" stroke="var(--text-secondary)" tickLine={false} axisLine={false} style={{ fontSize: '11px' }} />
                <YAxis stroke="var(--text-secondary)" tickLine={false} axisLine={false} style={{ fontSize: '11px', fontFamily: 'var(--font-mono)' }} />
                <Tooltip />
                <Legend verticalAlign="top" height={36} iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '11px' }} />
                <Line type="monotone" dataKey="Success" name="Settled (%)" stroke="var(--success)" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="Pending" name="Pending (%)" stroke="var(--warning)" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="Failed" name="Failed (%)" stroke="var(--danger)" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3 - Volume by Region */}
        <div className="card">
          <div style={{ marginBottom: '16px' }}>
            <h2 style={{ fontSize: '15px', fontWeight: 600 }}>Operational Volume by Region (Millions INR)</h2>
            <p style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Regional clearing allocation summary.</p>
          </div>
          <div style={{ width: '100%', height: '240px', position: 'relative' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={regionalData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                <XAxis dataKey="name" stroke="var(--text-secondary)" tickLine={false} axisLine={false} style={{ fontSize: '11px' }} />
                <YAxis stroke="var(--text-secondary)" tickLine={false} axisLine={false} style={{ fontSize: '11px', fontFamily: 'var(--font-mono)' }} />
                <Tooltip />
                <Bar dataKey="value" name="Volume (₹M)" radius={[4, 4, 0, 0]} barSize={32}>
                  {regionalData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4 - Response Time Distribution */}
        <div className="card">
          <div style={{ marginBottom: '16px' }}>
            <h2 style={{ fontSize: '15px', fontWeight: 600 }}>Response Time Percentiles (Latency)</h2>
            <p style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>P50, P95, and P99 latency mappings in milliseconds.</p>
          </div>
          <div style={{ width: '100%', height: '240px', position: 'relative' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={historicalData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                <XAxis dataKey="day" stroke="var(--text-secondary)" tickLine={false} axisLine={false} style={{ fontSize: '11px' }} />
                <YAxis stroke="var(--text-secondary)" tickLine={false} axisLine={false} style={{ fontSize: '11px', fontFamily: 'var(--font-mono)' }} />
                <Tooltip />
                <Legend verticalAlign="top" height={36} iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '11px' }} />
                <Line type="monotone" dataKey="P50" name="P50 (Median ms)" stroke="var(--info)" strokeWidth={1.5} dot={false} />
                <Line type="monotone" dataKey="P95" name="P95 (95% ms)" stroke="var(--warning)" strokeWidth={1.8} dot={false} />
                <Line type="monotone" dataKey="P99" name="P99 (99% ms)" stroke="var(--danger)" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* SECTION 3 - Data Table: Top 10 banks */}
      <div className="flex flex-column gap-3">
        <h2 style={{ fontSize: '16px', fontWeight: 600 }}>Top Clearing Banks by Volume (This Month)</h2>
        <Table
          headers={tableHeaders}
          data={topBanks}
          emptyMessage="No clearing banks stats recorded."
        />
      </div>
        </>
      )}

    </div>
  );
};

export default Analytics;
