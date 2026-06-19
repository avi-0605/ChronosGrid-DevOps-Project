import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';

const Chart = ({
  type = 'line',
  data = [],
  xKey = '',
  yKeys = [], // array of { key, label, color }
  height = 300,
  colors = ['#635BFF', '#00B37E', '#3B82F6', '#EF4444', '#F59E0B'],
}) => {
  if (!data || data.length === 0) {
    return (
      <div className="flex align-center justify-center" style={{ height, color: 'var(--text-secondary)' }}>
        No chart data available
      </div>
    );
  }

  // Custom Tooltip component for consistent premium aesthetics
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div
          className="chart-tooltip"
          style={{
            backgroundColor: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: '6px',
            padding: '10px 14px',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          <p className="label" style={{ fontWeight: 600, fontSize: '12px', color: 'var(--text-primary)', marginBottom: '4px' }}>
            {label}
          </p>
          {payload.map((item, index) => (
            <div key={index} className="flex align-center gap-2" style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              <span
                style={{
                  display: 'inline-block',
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: item.color || item.payload.fill || colors[index % colors.length],
                }}
              />
              <span>{item.name}:</span>
              <span className="mono" style={{ fontWeight: 600, color: 'var(--text-primary)', marginLeft: 'auto' }}>
                {typeof item.value === 'number' && item.value > 1000
                  ? item.value.toLocaleString()
                  : item.value}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  const renderChart = () => {
    switch (type) {
      case 'area':
        return (
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              {yKeys.map((yk, idx) => (
                <linearGradient key={yk.key} id={`grad-${yk.key}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={yk.color || colors[idx % colors.length]} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={yk.color || colors[idx % colors.length]} stopOpacity={0.0} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
            <XAxis
              dataKey={xKey}
              stroke="var(--text-secondary)"
              tickLine={false}
              axisLine={false}
              dy={10}
              style={{ fontSize: '11px', fontFamily: 'var(--font-sans)' }}
            />
            <YAxis
              stroke="var(--text-secondary)"
              tickLine={false}
              axisLine={false}
              dx={-5}
              style={{ fontSize: '11px', fontFamily: 'var(--font-mono)' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend verticalAlign="top" height={36} iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '12px' }} />
            {yKeys.map((yk, idx) => (
              <Area
                key={yk.key}
                name={yk.label || yk.key}
                type="monotone"
                dataKey={yk.key}
                stroke={yk.color || colors[idx % colors.length]}
                strokeWidth={2}
                fillOpacity={1}
                fill={`url(#grad-${yk.key})`}
              />
            ))}
          </AreaChart>
        );

      case 'bar':
        return (
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
            <XAxis
              dataKey={xKey}
              stroke="var(--text-secondary)"
              tickLine={false}
              axisLine={false}
              dy={10}
              style={{ fontSize: '11px', fontFamily: 'var(--font-sans)' }}
            />
            <YAxis
              stroke="var(--text-secondary)"
              tickLine={false}
              axisLine={false}
              dx={-5}
              style={{ fontSize: '11px', fontFamily: 'var(--font-mono)' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend verticalAlign="top" height={36} iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '12px' }} />
            {yKeys.map((yk, idx) => (
              <Bar
                key={yk.key}
                name={yk.label || yk.key}
                dataKey={yk.key}
                fill={yk.color || colors[idx % colors.length]}
                radius={[4, 4, 0, 0]}
                barSize={24}
              />
            ))}
          </BarChart>
        );

      case 'pie':
        // For pie chart, data is structured as [{ name, value }, ...]
        return (
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={4}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color || colors[index % colors.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend verticalAlign="bottom" height={36} iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '12px' }} />
          </PieChart>
        );

      case 'line':
      default:
        return (
          <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
            <XAxis
              dataKey={xKey}
              stroke="var(--text-secondary)"
              tickLine={false}
              axisLine={false}
              dy={10}
              style={{ fontSize: '11px', fontFamily: 'var(--font-sans)' }}
            />
            <YAxis
              stroke="var(--text-secondary)"
              tickLine={false}
              axisLine={false}
              dx={-5}
              style={{ fontSize: '11px', fontFamily: 'var(--font-mono)' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend verticalAlign="top" height={36} iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '12px' }} />
            {yKeys.map((yk, idx) => (
              <Line
                key={yk.key}
                name={yk.label || yk.key}
                type="monotone"
                dataKey={yk.key}
                stroke={yk.color || colors[idx % colors.length]}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 5, strokeWidth: 0 }}
              />
            ))}
          </LineChart>
        );
    }
  };

  return (
    <div style={{ width: '100%', height, position: 'relative' }}>
      <ResponsiveContainer width="100%" height="100%">
        {renderChart()}
      </ResponsiveContainer>
    </div>
  );
};

export default Chart;
