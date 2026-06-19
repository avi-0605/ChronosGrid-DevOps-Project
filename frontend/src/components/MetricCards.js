import React from 'react';

const CARD_META = [
  { key: 'transactionsPerSec', label: 'Transactions / sec', icon: '⚡', accent: 'cyan', format: (v) => Number(v).toLocaleString('en-US') },
  { key: 'volumeProcessed', label: 'Volume Processed', icon: '💲', accent: 'green', format: (v) => v },
  { key: 'systemUptime', label: 'System Uptime', icon: '⏱', accent: 'blue', format: (v) => v },
  { key: 'activeAlerts', label: 'Active Alerts', icon: '⚠', accent: 'amber', format: (v) => v },
];

function MetricCards({ metrics }) {
  if (!metrics) return null;

  return (
    <section className="cg-metric-grid">
      {CARD_META.map((card) => (
        <div key={card.key} className={`cg-metric-card accent-${card.accent}`}>
          <div className="cg-metric-icon">{card.icon}</div>
          <div className="cg-metric-body">
            <span className="cg-metric-value">{card.format(metrics[card.key])}</span>
            <span className="cg-metric-label">{card.label}</span>
          </div>
        </div>
      ))}
    </section>
  );
}

export default MetricCards;
