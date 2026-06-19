import React from 'react';

function severityClass(severity) {
  switch (severity) {
    case 'HIGH':
      return 'sev-high';
    case 'MEDIUM':
      return 'sev-medium';
    case 'LOW':
      return 'sev-low';
    default:
      return '';
  }
}

function RiskAlerts({ alerts }) {
  return (
    <div className="cg-panel">
      <div className="cg-panel-header">
        <h2>Risk Alerts</h2>
        <span className="cg-panel-tag">{alerts ? alerts.length : 0} active</span>
      </div>
      <ul className="cg-alert-list">
        {alerts && alerts.length > 0 ? (
          alerts.map((alert) => (
            <li key={alert.id} className={`cg-alert ${severityClass(alert.severity)}`}>
              <div className="cg-alert-top">
                <span className={`cg-badge ${severityClass(alert.severity)}`}>{alert.severity}</span>
                <span className="cg-alert-title">{alert.title}</span>
              </div>
              <p className="cg-alert-desc">{alert.description}</p>
            </li>
          ))
        ) : (
          <li className="cg-empty">No active risk alerts</li>
        )}
      </ul>
    </div>
  );
}

export default RiskAlerts;
