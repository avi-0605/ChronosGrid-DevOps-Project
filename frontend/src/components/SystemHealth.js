import React from 'react';

function healthClass(status) {
  switch (status) {
    case 'UP':
      return 'health-up';
    case 'DOWN':
      return 'health-down';
    case 'Degraded':
      return 'health-degraded';
    default:
      return '';
  }
}

function SystemHealth({ services }) {
  return (
    <div className="cg-panel">
      <div className="cg-panel-header">
        <h2>System Health</h2>
        <span className="cg-panel-tag">{services ? services.length : 0} services</span>
      </div>
      <ul className="cg-health-list">
        {services && services.map((svc) => (
          <li key={svc.name} className="cg-health-row">
            <span className={`cg-health-indicator ${healthClass(svc.status)}`} />
            <span className="cg-health-name">{svc.name}</span>
            <span className="cg-health-latency">
              {svc.status === 'DOWN' ? '—' : `${svc.latencyMs}ms`}
            </span>
            <span className={`cg-badge ${healthClass(svc.status)}`}>{svc.status}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SystemHealth;
