import React, { useState, useEffect } from 'react';
import {
  FiVolumeX,
  FiPlus,
  FiTrash2,
  FiEdit3,
  FiInfo,
  FiArrowUp,
  FiArrowDown
} from 'react-icons/fi';
import Badge from '../components/UI/Badge';
import Button from '../components/UI/Button';
import Modal from '../components/UI/Modal';
import { SkeletonAlerts } from '../components/UI/SkeletonLoader';
import CountUp from '../components/UI/CountUp';

const Alerts = () => {
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);
  // Initial active alerts matching requested summary counts (1 Critical, 2 High, 5 Medium, 12 Low)
  const [activeAlerts, setActiveAlerts] = useState([
    { id: 'ALT-101', severity: 'CRITICAL', name: 'Database connection failure', affectedSystem: 'System Core DB', message: 'Primary RDS instance connection timed out after 5000ms.', triggered: '4m ago', duration: '4m' },
    { id: 'ALT-102', severity: 'HIGH', name: 'EU liquidity reserve breach', affectedSystem: 'Clearing House Settlement', message: 'EU reserve pool balance fell below 8% floor.', triggered: '12m ago', duration: '12m' },
    { id: 'ALT-103', severity: 'HIGH', name: 'CPU threshold exceeded', affectedSystem: 'Payment Network Gateway', message: 'Kubernetes pod avg CPU usage reached 92% across replica pools.', triggered: '18m ago', duration: '18m' },
    { id: 'ALT-104', severity: 'MEDIUM', name: 'Central Banking API timeout', affectedSystem: 'Central Banking API', message: 'Downstream endpoint returned HTTP 504 Gateway Timeout.', triggered: '24m ago', duration: '24m' },
    { id: 'ALT-105', severity: 'MEDIUM', name: 'High replication lag', affectedSystem: 'System Core DB', message: 'PostgreSQL replication delay spiked to 2.4 seconds.', triggered: '32m ago', duration: '32m' },
    { id: 'ALT-106', severity: 'MEDIUM', name: 'Vault authentication failure', affectedSystem: 'Vault Secret Engine', message: 'Service account authorization failed from node-b12.', triggered: '41m ago', duration: '41m' },
    { id: 'ALT-107', severity: 'MEDIUM', name: 'Brokerage connection delay', affectedSystem: 'Stock Exchange API', message: 'Clearing connection response time exceeded 250ms SLA.', triggered: '50m ago', duration: '50m' },
    { id: 'ALT-108', severity: 'MEDIUM', name: 'Pod restart loop', affectedSystem: 'Settlement Engine', message: 'Container restart count exceeded 3 restarts within 5m.', triggered: '1h ago', duration: '1h 4m' },
    { id: 'ALT-109', severity: 'LOW', name: 'Disk queue size alert', affectedSystem: 'System Core DB', message: 'Log file system allocation reached 84% maximum storage.', triggered: '1h ago', duration: '1h 12m' },
    { id: 'ALT-110', severity: 'LOW', name: 'SSL Certificate expiration', affectedSystem: 'Insurance Network', message: 'API Gateway logical TLS cert expires in 6 working days.', triggered: '2h ago', duration: '2h' },
    { id: 'ALT-111', severity: 'LOW', name: 'DNS resolution anomaly', affectedSystem: 'Payment Network Gateway', message: 'Minor packet loss during routing lookup resolves.', triggered: '3h ago', duration: '3h 15m' },
    { id: 'ALT-112', severity: 'LOW', name: 'Backup synchronization warning', affectedSystem: 'System Core DB', message: 'Hourly snapshot sync delayed by 14 minutes.', triggered: '4h ago', duration: '4h 5m' },
    { id: 'ALT-113', severity: 'LOW', name: 'High API request rate', affectedSystem: 'Payment Network Gateway', message: 'Requests per second exceeded normal baselines.', triggered: '5h ago', duration: '5h' },
    { id: 'ALT-114', severity: 'LOW', name: 'Queue size warning', affectedSystem: 'Settlement Engine', message: 'Settlement queue length reached 140 elements.', triggered: '6h ago', duration: '6h' },
    { id: 'ALT-115', severity: 'LOW', name: 'Security log archive delay', affectedSystem: 'Vault Secret Engine', message: 'Nightly audit logs not exported to S3 storage bucket.', triggered: '8h ago', duration: '8h' },
    { id: 'ALT-116', severity: 'LOW', name: 'Memory usage warning', affectedSystem: 'Insurance Network', message: 'Redis cache memory allocation reached 78% limit.', triggered: '9h ago', duration: '9h' },
    { id: 'ALT-117', severity: 'LOW', name: 'Clearing API slow query', affectedSystem: 'Clearing House Settlement', message: 'Database query on table historical_clearing exceeded 800ms.', triggered: '10h ago', duration: '10h' },
    { id: 'ALT-118', severity: 'LOW', name: 'Network throughput drop', affectedSystem: 'Payment Network Gateway', message: 'Gateway egress bandwidth decreased by 15% momentarily.', triggered: '11h ago', duration: '11h' },
    { id: 'ALT-119', severity: 'LOW', name: 'Audit log sync delay', affectedSystem: 'Vault Secret Engine', message: 'Audit trail synchronization task delayed by 25 minutes.', triggered: '12h ago', duration: '12h' },
    { id: 'ALT-120', severity: 'LOW', name: 'Stale configuration cache', affectedSystem: 'System Core DB', message: 'Distributed node config cache not refreshed in 180s.', triggered: '14h ago', duration: '14h' }
  ]);

  // Alert Rules Configuration
  const [rules, setRules] = useState([
    { id: 'R-1', condition: 'CPU > 80% for 5min', severity: 'HIGH', active: true },
    { id: 'R-2', condition: 'Error rate > 5% for 2min', severity: 'CRITICAL', active: true },
    { id: 'R-3', condition: 'Response time > 500ms', severity: 'MEDIUM', active: false },
    { id: 'R-4', condition: 'Pod restart > 3 times', severity: 'HIGH', active: true },
    { id: 'R-5', condition: 'Database connection fails', severity: 'CRITICAL', active: true }
  ]);

  // Interactive states
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [severityFilter, setSeverityFilter] = useState('All');
  const [showCreateRuleModal, setShowCreateRuleModal] = useState(false);
  const [sortOrder, setSortOrder] = useState('desc'); // 'desc' (CRITICAL first) or 'asc' (LOW first)
  
  // Rule creation states
  const [newRuleCondition, setNewRuleCondition] = useState('');
  const [newRuleSeverity, setNewRuleSeverity] = useState('CRITICAL');

  // Severity weights for sorting
  const severityWeight = {
    'CRITICAL': 4,
    'HIGH': 3,
    'MEDIUM': 2,
    'LOW': 1
  };

  // Filter & sort alerts logic
  const filteredAlerts = [...activeAlerts]
    .filter(alert => {
      if (severityFilter === 'All') return true;
      return alert.severity === severityFilter;
    })
    .sort((a, b) => {
      const weightA = severityWeight[a.severity] || 0;
      const weightB = severityWeight[b.severity] || 0;
      return sortOrder === 'desc' ? weightB - weightA : weightA - weightB;
    });

  // Action methods
  const acknowledgeAlert = (id) => {
    setActiveAlerts(prev => prev.filter(a => a.id !== id));
  };

  const silenceAlert = (id) => {
    setActiveAlerts(prev => prev.map(a => {
      if (a.id === id) {
        return { ...a, message: `[SILENCED] ${a.message}` };
      }
      return a;
    }));
  };

  const silenceAllAlerts = () => {
    setActiveAlerts(prev => prev.map(a => ({
      ...a,
      message: `[SILENCED] ${a.message}`
    })));
  };

  const handleCreateRule = (e) => {
    e.preventDefault();
    if (!newRuleCondition.trim()) return;

    const newRule = {
      id: `R-${rules.length + 1}`,
      condition: newRuleCondition,
      severity: newRuleSeverity,
      active: true
    };

    setRules(prev => [...prev, newRule]);
    setNewRuleCondition('');
    setShowCreateRuleModal(false);
  };

  const toggleRuleActive = (id) => {
    setRules(prev => prev.map(r => {
      if (r.id === id) {
        return { ...r, active: !r.active };
      }
      return r;
    }));
  };

  const deleteRule = (id) => {
    setRules(prev => prev.filter(r => r.id !== id));
  };

  // Severity counts
  const criticalCount = activeAlerts.filter(a => a.severity === 'CRITICAL').length;
  const highCount = activeAlerts.filter(a => a.severity === 'HIGH').length;
  const mediumCount = activeAlerts.filter(a => a.severity === 'MEDIUM').length;
  const lowCount = activeAlerts.filter(a => a.severity === 'LOW').length;

  return (
    <div className="alerts-page flex flex-column gap-6">
      
      {/* SECTION 1 - Header */}
      <div className="flex justify-between align-center" style={{ flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ color: '#0A2540', fontWeight: 700, fontSize: '32px', marginBottom: '4px' }}>
            Risk & Alert Center
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
            Unresolved security alarms, SLA breaches, and threshold alerts.
          </p>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" icon={FiVolumeX} onClick={silenceAllAlerts}>
            Silence All
          </Button>
          <Button
            variant="primary"
            icon={FiPlus}
            onClick={() => setShowCreateRuleModal(true)}
            style={{ backgroundColor: 'var(--accent)', borderColor: 'var(--accent)' }}
          >
            Create Alert Rule
          </Button>
        </div>
      </div>

      {isLoading ? (
        <SkeletonAlerts />
      ) : (
        <>
          {/* SECTION 2 - Alert Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        {/* Critical */}
        <div className="card flex align-center gap-4" style={{ borderLeft: '4px solid var(--danger)', padding: '20px 24px' }}>
          <div className="mono font-bold" style={{ fontSize: '36px', color: 'var(--danger)', lineHeight: 1 }}>
            <CountUp to={criticalCount} decimals={0} />
          </div>
          <div>
            <span className="text-secondary text-small" style={{ fontWeight: 600 }}>CRITICAL THREATS</span>
            <p className="text-muted text-small" style={{ marginTop: '2px' }}>Requires immediate fix</p>
          </div>
        </div>

        {/* High */}
        <div className="card flex align-center gap-4" style={{ borderLeft: '4px solid var(--warning)', padding: '20px 24px' }}>
          <div className="mono font-bold" style={{ fontSize: '36px', color: 'var(--warning)', lineHeight: 1 }}>
            <CountUp to={highCount} decimals={0} />
          </div>
          <div>
            <span className="text-secondary text-small" style={{ fontWeight: 600 }}>HIGH SEVERITY</span>
            <p className="text-muted text-small" style={{ marginTop: '2px' }}>Incident logs active</p>
          </div>
        </div>

        {/* Medium */}
        <div className="card flex align-center gap-4" style={{ borderLeft: '4px solid #E59866', padding: '20px 24px' }}>
          <div className="mono font-bold" style={{ fontSize: '36px', color: '#E59866', lineHeight: 1 }}>
            <CountUp to={mediumCount} decimals={0} />
          </div>
          <div>
            <span className="text-secondary text-small" style={{ fontWeight: 600 }}>MEDIUM ALERTS</span>
            <p className="text-muted text-small" style={{ marginTop: '2px' }}>Queue warnings</p>
          </div>
        </div>

        {/* Low */}
        <div className="card flex align-center gap-4" style={{ borderLeft: '4px solid var(--info)', padding: '20px 24px' }}>
          <div className="mono font-bold" style={{ fontSize: '36px', color: 'var(--info)', lineHeight: 1 }}>
            <CountUp to={lowCount} decimals={0} />
          </div>
          <div>
            <span className="text-secondary text-small" style={{ fontWeight: 600 }}>LOW ALERTS</span>
            <p className="text-muted text-small" style={{ marginTop: '2px' }}>Standard anomalies</p>
          </div>
        </div>
      </div>

      {/* Filter severity tabs */}
      <div className="card flex align-center gap-2" style={{ padding: '16px 24px' }}>
        <span className="text-secondary text-small font-semibold">Filter:</span>
        <div className="flex gap-2">
          {['All', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'].map(sev => (
            <button
              key={sev}
              onClick={() => setSeverityFilter(sev)}
              className={`btn btn-sm ${severityFilter === sev ? 'btn-primary' : 'btn-outline'}`}
              style={{ height: '30px', padding: '0 12px' }}
            >
              {sev}
            </button>
          ))}
        </div>
      </div>

      {/* SECTION 3 - Active Alerts Table */}
      {filteredAlerts.length === 0 ? (
        <div className="card flex flex-column align-center justify-center gap-3 animate-fade-in" style={{ padding: '64px 32px', textAlign: 'center', backgroundColor: 'white' }}>
          <div style={{ fontSize: '40px' }}>🛡️</div>
          <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)' }}>No Alerts Found</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '13.5px', maxWidth: '360px' }}>
            All systems operational. No active alarms match the severity filter "{severityFilter}".
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSeverityFilter('All')}
          >
            Reset Filters
          </Button>
        </div>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th
                  onClick={() => setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')}
                  style={{ cursor: 'pointer', userSelect: 'none' }}
                >
                  <div className="flex align-center gap-1">
                    Severity {sortOrder === 'asc' ? <FiArrowUp size={13} /> : <FiArrowDown size={13} />}
                  </div>
                </th>
                <th>Alert Name</th>
                <th>Affected System</th>
                <th>Message</th>
                <th>Triggered</th>
                <th>Duration</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAlerts.map(alert => {
                const isCritical = alert.severity === 'CRITICAL';
                
                return (
                  <tr
                    key={alert.id}
                    style={{
                      borderLeft: isCritical ? '3px solid var(--danger)' : '3px solid transparent',
                      backgroundColor: isCritical ? 'rgba(239, 68, 68, 0.02)' : 'transparent'
                    }}
                  >
                    <td>
                      <Badge status={alert.severity}>{alert.severity}</Badge>
                    </td>
                    <td className="font-bold">{alert.name}</td>
                    <td className="font-semibold">{alert.affectedSystem}</td>
                    <td style={{ maxWidth: '320px', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                      {alert.message}
                    </td>
                    <td className="mono text-secondary">{alert.triggered}</td>
                    <td className="mono text-secondary">{alert.duration}</td>
                    <td>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => acknowledgeAlert(alert.id)}
                          style={{ height: '28px', padding: '0 8px', fontSize: '11.5px' }}
                        >
                          Acknowledge
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => silenceAlert(alert.id)}
                          style={{ height: '28px', padding: '0 8px', fontSize: '11.5px' }}
                        >
                          Silence 1h
                        </Button>
                        <Button
                          variant="secondary"
                          size="sm"
                          icon={FiInfo}
                          onClick={() => setSelectedAlert(alert)}
                          style={{ height: '28px', padding: '0 8px', fontSize: '11.5px' }}
                        >
                          View Details
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* SECTION 4 - Alert Rules Configuration */}
      <div className="card flex flex-column gap-4" style={{ padding: '24px' }}>
        <div>
          <h2 style={{ fontSize: '16px', fontWeight: 600 }}>Operational Trigger Rules</h2>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Standard configurations parsing infrastructure status metrics.</p>
        </div>

        <div className="flex flex-column gap-2">
          {rules.map((rule) => (
            <div
              key={rule.id}
              className="flex justify-between align-center"
              style={{
                padding: '12px 20px',
                borderRadius: '6px',
                backgroundColor: 'var(--background)',
                border: '1px solid var(--border)'
              }}
            >
              <div className="flex align-center gap-4">
                <span className="mono text-muted text-small">{rule.id}</span>
                <Badge status={rule.severity}>{rule.severity}</Badge>
                <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>{rule.condition}</span>
              </div>

              <div className="flex align-center gap-4">
                {/* Switch toggle */}
                <div
                  onClick={() => toggleRuleActive(rule.id)}
                  style={{
                    width: '40px',
                    height: '20px',
                    borderRadius: '10px',
                    backgroundColor: rule.active ? 'var(--success)' : 'var(--border)',
                    position: 'relative',
                    cursor: 'pointer',
                    transition: 'background-color 0.2s'
                  }}
                >
                  <div
                    style={{
                      width: '16px',
                      height: '16px',
                      borderRadius: '50%',
                      backgroundColor: 'white',
                      position: 'absolute',
                      top: '2px',
                      left: rule.active ? '22px' : '2px',
                      transition: 'left 0.2s'
                    }}
                  />
                </div>

                <div className="flex gap-2">
                  <button className="icon-btn" style={{ padding: '4px' }}><FiEdit3 size={15} /></button>
                  <button className="icon-btn" style={{ padding: '4px', color: 'var(--danger)' }} onClick={() => deleteRule(rule.id)}><FiTrash2 size={15} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Alert Details Modal */}
      <Modal
        isOpen={selectedAlert !== null}
        onClose={() => setSelectedAlert(null)}
        title={selectedAlert ? `Alert Details: ${selectedAlert.id}` : 'Alert Log Details'}
      >
        {selectedAlert && (
          <div className="flex flex-column gap-4">
            <div style={{ backgroundColor: 'var(--background)', padding: '12px 16px', borderRadius: '6px' }}>
              <div className="flex align-center gap-2" style={{ marginBottom: '6px' }}>
                <Badge status={selectedAlert.severity}>{selectedAlert.severity}</Badge>
                <span className="font-bold">{selectedAlert.name}</span>
              </div>
              <p className="mono font-semibold text-small" style={{ color: 'var(--accent2)' }}>System target: {selectedAlert.affectedSystem}</p>
            </div>

            <div className="flex flex-column gap-2" style={{ fontSize: '13px' }}>
              <span className="text-secondary font-semibold">Message Log:</span>
              <p style={{ backgroundColor: '#F8FAFC', padding: '12px', borderRadius: '4px', border: '1px solid var(--border)', lineHeight: '1.4' }}>
                {selectedAlert.message}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-secondary text-small">Trigger Time</span>
                <div className="font-semibold">{selectedAlert.triggered}</div>
              </div>
              <div>
                <span className="text-secondary text-small">Active Duration</span>
                <div className="mono font-semibold">{selectedAlert.duration}</div>
              </div>
            </div>

            <div className="flex justify-end gap-2" style={{ marginTop: '16px', borderTop: '1px solid var(--border)', paddingTop: '16px' }}>
              <Button variant="outline" onClick={() => setSelectedAlert(null)}>
                Close
              </Button>
              <Button
                variant="primary"
                onClick={() => {
                  acknowledgeAlert(selectedAlert.id);
                  setSelectedAlert(null);
                }}
              >
                Acknowledge Alert
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Create Rule Modal */}
      <Modal
        isOpen={showCreateRuleModal}
        onClose={() => setShowCreateRuleModal(false)}
        title="Configure Operational Trigger Rule"
      >
        <form onSubmit={handleCreateRule} className="flex flex-column gap-4">
          <div className="form-group">
            <label>Rule Condition</label>
            <input
              type="text"
              placeholder="e.g. Memory usage > 90% for 3min"
              value={newRuleCondition}
              onChange={(e) => setNewRuleCondition(e.target.value)}
              className="form-control"
              required
            />
          </div>

          <div className="form-group">
            <label>Severity Level</label>
            <select
              value={newRuleSeverity}
              onChange={(e) => setNewRuleSeverity(e.target.value)}
              className="form-control"
            >
              <option value="CRITICAL">CRITICAL</option>
              <option value="HIGH">HIGH</option>
              <option value="MEDIUM">MEDIUM</option>
              <option value="LOW">LOW</option>
            </select>
          </div>

          <div className="flex justify-end gap-2" style={{ marginTop: '16px', borderTop: '1px solid var(--border)', paddingTop: '16px' }}>
            <Button variant="outline" onClick={() => setShowCreateRuleModal(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Save Rule
            </Button>
          </div>
        </form>
      </Modal>
        </>
      )}

    </div>
  );
};

export default Alerts;
