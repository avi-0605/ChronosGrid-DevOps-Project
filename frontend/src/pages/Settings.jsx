import React, { useState, useEffect } from 'react';
import {
  FiSliders,
  FiBell,
  FiLock,
  FiKey,
  FiLink,
  FiUsers,
  FiSave,
  FiRotateCw,
  FiUserPlus,
  FiCheckCircle
} from 'react-icons/fi';
import Button from '../components/UI/Button';
import Badge from '../components/UI/Badge';
import Modal from '../components/UI/Modal';
import { SkeletonSettings } from '../components/UI/SkeletonLoader';

const Settings = () => {
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);
  // Active category tab state
  const [activeTab, setActiveTab] = useState('general');

  // General panel state
  const [systemName, setSystemName] = useState('ChronosGrid Operations Core');
  const [timezone, setTimezone] = useState('UTC');
  const [dateFormat, setDateFormat] = useState('YYYY-MM-DD');
  const [currencyDisplay, setCurrencyDisplay] = useState('INR');
  const [refreshInterval, setRefreshInterval] = useState('5');

  // Notifications panel state
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [slackAlerts, setSlackAlerts] = useState(true);
  const [smsCriticalAlerts, setSmsCriticalAlerts] = useState(false);
  const [notificationEmail, setNotificationEmail] = useState('ops-alerts@chronosgrid.io');
  const [slackWebhook, setSlackWebhook] = useState('https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXXXXXX');

  // Security panel state
  const [twoFactorAuth, setTwoFactorAuth] = useState(true);
  const [sessionTimeout, setSessionTimeout] = useState('30');
  const [ipWhitelist, setIpWhitelist] = useState('192.168.1.1/32\n10.0.0.0/8\n185.220.101.44/32');

  // API Keys state
  const [apiKeys, setApiKeys] = useState([
    { id: 'key-1', name: 'Production Feed Key', prefix: 'pk_live_51M...8e9a', created: '2026-01-12', status: 'Active' },
    { id: 'key-2', name: 'Staging Sandbox Key', prefix: 'pk_test_51M...3d2c', created: '2026-05-18', status: 'Active' },
    { id: 'key-3', name: 'Development Local Key', prefix: 'pk_dev_51M...9f0a', created: '2026-06-01', status: 'Revoked' }
  ]);
  const [copiedText, setCopiedText] = useState('');

  // Integrations state
  const [integrations, setIntegrations] = useState([
    { id: 'int-1', name: 'Slack Hook Relay', desc: 'Pipes alert notifications to Slack channels.', logoChar: 'S', connected: true },
    { id: 'int-2', name: 'PagerDuty Alerting', desc: 'Syncs critical severity incidents directly to on-call schedules.', logoChar: 'P', connected: false },
    { id: 'int-3', name: 'Datadog Metrics', desc: 'Relays clearing response times metric streams to dashboards.', logoChar: 'D', connected: false },
    { id: 'int-4', name: 'AWS CloudWatch Storage', desc: 'Synchronizes log archives to persistent S3 configurations.', logoChar: 'A', connected: false }
  ]);

  // Team members state
  const [teamMembers, setTeamMembers] = useState([
    { id: 'usr-1', name: 'Sarah Jenkins', email: 's.jenkins@chronosgrid.io', role: 'Admin', lastActive: 'Active now', status: 'Active', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80' },
    { id: 'usr-2', name: 'Alex Mercer', email: 'a.mercer@chronosgrid.io', role: 'Operator', lastActive: '12m ago', status: 'Active', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80' },
    { id: 'usr-3', name: 'David Vance', email: 'd.vance@chronosgrid.io', role: 'Viewer', lastActive: '2d ago', status: 'Active', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80' },
    { id: 'usr-4', name: 'Elena Rostova', email: 'e.rostova@chronosgrid.io', role: 'Operator', lastActive: '1h ago', status: 'Active', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80' }
  ]);

  // Inviting member state
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const [inviteName, setInviteName] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('Operator');

  // Feedbacks
  const [saveLoading, setSaveLoading] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const triggerSaveNotification = () => {
    setSaveLoading(true);
    setSaveSuccess(false);
    setTimeout(() => {
      setSaveLoading(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }, 800);
  };

  const handleGeneralSubmit = (e) => {
    e.preventDefault();
    triggerSaveNotification();
  };

  const handleNotificationsSubmit = (e) => {
    e.preventDefault();
    triggerSaveNotification();
  };

  const handleSecuritySubmit = (e) => {
    e.preventDefault();
    triggerSaveNotification();
  };

  const handleInviteSubmit = (e) => {
    e.preventDefault();
    if (!inviteName.trim() || !inviteEmail.trim()) return;

    const newMember = {
      id: `usr-${teamMembers.length + 1}`,
      name: inviteName,
      email: inviteEmail,
      role: inviteRole,
      lastActive: 'Pending invite',
      status: 'Invited',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80'
    };

    setTeamMembers(prev => [...prev, newMember]);
    setInviteName('');
    setInviteEmail('');
    setIsInviteOpen(false);
  };

  const handleCopyKey = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(''), 2000);
  };

  const handleRevokeKey = (id) => {
    setApiKeys(prev => prev.map(k => {
      if (k.id === id) {
        return { ...k, status: 'Revoked' };
      }
      return k;
    }));
  };

  const handleGenerateApiKey = () => {
    const newKey = {
      id: `key-${apiKeys.length + 1}`,
      name: `Core API Feed Key #${apiKeys.length + 1}`,
      prefix: `pk_live_${Math.random().toString(36).substring(2, 8)}...${Math.random().toString(36).substring(2, 6)}`,
      created: new Date().toISOString().split('T')[0],
      status: 'Active'
    };
    setApiKeys(prev => [newKey, ...prev]);
  };

  const handleToggleIntegration = (id) => {
    setIntegrations(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, connected: !item.connected };
      }
      return item;
    }));
  };

  const getRoleColor = (role) => {
    if (role === 'Admin') return 'purple';
    if (role === 'Operator') return 'info'; // blue
    return 'neutral'; // gray
  };

  const renderCategoryContent = () => {
    switch (activeTab) {
      case 'notifications':
        return (
          <form onSubmit={handleNotificationsSubmit} className="flex flex-column gap-5">
            <div>
              <h2 style={{ fontSize: '16px', fontWeight: 600 }}>Notification Channels</h2>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Manage alert destinations for clearing metrics and thresholds.</p>
            </div>

            {/* Email alerts toggle */}
            <div className="card flex justify-between align-center" style={{ padding: '16px 20px' }}>
              <div>
                <span className="font-bold text-small">Email Alerts</span>
                <p style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>Send high-frequency operational telemetry logs daily.</p>
              </div>
              <div
                onClick={() => setEmailAlerts(!emailAlerts)}
                style={{
                  width: '40px',
                  height: '20px',
                  borderRadius: '10px',
                  backgroundColor: emailAlerts ? 'var(--success)' : 'var(--border)',
                  position: 'relative',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s'
                }}
              >
                <div style={{
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  backgroundColor: 'white',
                  position: 'absolute',
                  top: '2px',
                  left: emailAlerts ? '22px' : '2px',
                  transition: 'left 0.2s'
                }} />
              </div>
            </div>

            {emailAlerts && (
              <div className="form-group animate-fade-in">
                <label>Notification Email Target</label>
                <input
                  type="email"
                  value={notificationEmail}
                  onChange={(e) => setNotificationEmail(e.target.value)}
                  className="form-control"
                  required
                />
              </div>
            )}

            {/* Slack alerts toggle */}
            <div className="card flex justify-between align-center" style={{ padding: '16px 20px' }}>
              <div>
                <span className="font-bold text-small">Slack Notifications</span>
                <p style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>Pipe alert triggers directly into enterprise channels.</p>
              </div>
              <div
                onClick={() => setSlackAlerts(!slackAlerts)}
                style={{
                  width: '40px',
                  height: '20px',
                  borderRadius: '10px',
                  backgroundColor: slackAlerts ? 'var(--success)' : 'var(--border)',
                  position: 'relative',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s'
                }}
              >
                <div style={{
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  backgroundColor: 'white',
                  position: 'absolute',
                  top: '2px',
                  left: slackAlerts ? '22px' : '2px',
                  transition: 'left 0.2s'
                }} />
              </div>
            </div>

            {slackAlerts && (
              <div className="form-group animate-fade-in">
                <label>Slack Incoming Webhook URL</label>
                <input
                  type="text"
                  value={slackWebhook}
                  onChange={(e) => setSlackWebhook(e.target.value)}
                  className="form-control"
                  required
                />
              </div>
            )}

            {/* SMS alerts toggle */}
            <div className="card flex justify-between align-center" style={{ padding: '16px 20px' }}>
              <div>
                <span className="font-bold text-small">SMS Alerts (Critical Only)</span>
                <p style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>Send cellular warnings on critical infrastructure down-states.</p>
              </div>
              <div
                onClick={() => setSmsCriticalAlerts(!smsCriticalAlerts)}
                style={{
                  width: '40px',
                  height: '20px',
                  borderRadius: '10px',
                  backgroundColor: smsCriticalAlerts ? 'var(--success)' : 'var(--border)',
                  position: 'relative',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s'
                }}
              >
                <div style={{
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  backgroundColor: 'white',
                  position: 'absolute',
                  top: '2px',
                  left: smsCriticalAlerts ? '22px' : '2px',
                  transition: 'left 0.2s'
                }} />
              </div>
            </div>

            <Button type="submit" variant="primary" icon={FiSave} loading={saveLoading} style={{ alignSelf: 'flex-end', backgroundColor: 'var(--accent)', borderColor: 'var(--accent)' }}>
              Save Changes
            </Button>
          </form>
        );

      case 'security':
        return (
          <form onSubmit={handleSecuritySubmit} className="flex flex-column gap-5">
            <div>
              <h2 style={{ fontSize: '16px', fontWeight: 600 }}>Security Settings</h2>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Configure user access control and security Whitelists.</p>
            </div>

            {/* 2FA toggle */}
            <div className="card flex justify-between align-center" style={{ padding: '16px 20px' }}>
              <div>
                <span className="font-bold text-small">Two-Factor Authentication (2FA)</span>
                <p style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>Require time-based authentication keys for logins.</p>
              </div>
              <div
                onClick={() => setTwoFactorAuth(!twoFactorAuth)}
                style={{
                  width: '40px',
                  height: '20px',
                  borderRadius: '10px',
                  backgroundColor: twoFactorAuth ? 'var(--success)' : 'var(--border)',
                  position: 'relative',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s'
                }}
              >
                <div style={{
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  backgroundColor: 'white',
                  position: 'absolute',
                  top: '2px',
                  left: twoFactorAuth ? '22px' : '2px',
                  transition: 'left 0.2s'
                }} />
              </div>
            </div>

            <div className="form-group">
              <label>Console Session Timeout</label>
              <select
                value={sessionTimeout}
                onChange={(e) => setSessionTimeout(e.target.value)}
                className="form-control"
              >
                <option value="15">Log out after 15 minutes of inactivity</option>
                <option value="30">Log out after 30 minutes of inactivity</option>
                <option value="60">Log out after 1 hour of inactivity</option>
                <option value="240">Log out after 4 hours of inactivity</option>
              </select>
            </div>

            <div className="form-group">
              <label>IP Access Whitelist</label>
              <textarea
                value={ipWhitelist}
                onChange={(e) => setIpWhitelist(e.target.value)}
                className="form-control"
                style={{ height: '100px', padding: '10px 12px', fontFamily: 'var(--font-mono)', fontSize: '12.5px', resize: 'vertical' }}
                placeholder="0.0.0.0/0"
              />
            </div>

            <div className="flex justify-between align-center" style={{ borderTop: '1px solid var(--border)', paddingTop: '20px' }}>
              <Button variant="danger" icon={FiRotateCw} style={{ backgroundColor: 'transparent', color: 'var(--danger)', borderColor: 'rgba(239, 68, 68, 0.4)' }}>
                Rotate API Keys
              </Button>
              <Button type="submit" variant="primary" icon={FiSave} loading={saveLoading} style={{ backgroundColor: 'var(--accent)', borderColor: 'var(--accent)' }}>
                Save Changes
              </Button>
            </div>
          </form>
        );

      case 'team':
        return (
          <div className="flex flex-column gap-5">
            <div className="flex justify-between align-center">
              <div>
                <h2 style={{ fontSize: '16px', fontWeight: 600 }}>Team Management</h2>
                <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Access logs and permission controls for corridor operations.</p>
              </div>
              <Button variant="primary" icon={FiUserPlus} onClick={() => setIsInviteOpen(true)} style={{ backgroundColor: 'var(--accent)', borderColor: 'var(--accent)', height: '36px' }}>
                Invite Member
              </Button>
            </div>

            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Operator</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Last Active</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {teamMembers.map(member => (
                    <tr key={member.id}>
                      <td className="flex align-center gap-3">
                        <div className="profile-avatar" style={{ width: '32px', height: '32px', border: 'none' }}>
                          <img src={member.avatar} alt={member.name} />
                        </div>
                        <span className="font-bold">{member.name}</span>
                      </td>
                      <td className="mono text-secondary">{member.email}</td>
                      <td>
                        <Badge status={getRoleColor(member.role)}>{member.role}</Badge>
                      </td>
                      <td className="text-secondary">{member.lastActive}</td>
                      <td>
                        <Badge status={member.status === 'Active' ? 'UP' : 'Degraded'}>
                          {member.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'apikeys':
        return (
          <div className="flex flex-column gap-5">
            <div className="flex justify-between align-center">
              <div>
                <h2 style={{ fontSize: '16px', fontWeight: 600 }}>API Keys Configuration</h2>
                <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Manage authentication tokens for programmatic ledger feeds.</p>
              </div>
              <Button 
                variant="primary" 
                icon={FiKey} 
                onClick={handleGenerateApiKey} 
                style={{ backgroundColor: 'var(--accent)', borderColor: 'var(--accent)', height: '36px' }}
              >
                Generate API Key
              </Button>
            </div>

            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Key Name</th>
                    <th>Secret Prefix</th>
                    <th>Created At</th>
                    <th>Status</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {apiKeys.map(key => (
                    <tr key={key.id}>
                      <td className="font-bold">{key.name}</td>
                      <td className="mono text-secondary">{key.prefix}</td>
                      <td className="mono text-secondary">{key.created}</td>
                      <td>
                        <Badge status={key.status === 'Active' ? 'UP' : 'Down'}>
                          {key.status}
                        </Badge>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <div className="flex gap-2 justify-end">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            onClick={() => handleCopyKey(key.prefix)}
                            style={{ height: '28px', padding: '0 8px', fontSize: '11.5px' }}
                          >
                            {copiedText === key.prefix ? 'Copied' : 'Copy'}
                          </Button>
                          {key.status === 'Active' && (
                            <Button 
                              variant="outline" 
                              size="sm" 
                              onClick={() => handleRevokeKey(key.id)}
                              style={{ height: '28px', padding: '0 8px', fontSize: '11.5px', color: 'var(--danger)', borderColor: 'rgba(239, 68, 68, 0.2)' }}
                            >
                              Revoke
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'integrations':
        return (
          <div className="flex flex-column gap-5">
            <div>
              <h2 style={{ fontSize: '16px', fontWeight: 600 }}>Connected System Integrations</h2>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Configure sync relays to third party operational web systems.</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {integrations.map(item => (
                <div key={item.id} className="card flex flex-column gap-3 justify-between" style={{ padding: '20px' }}>
                  <div className="flex align-center gap-3">
                    <div className="mono font-bold flex align-center justify-center" style={{ width: '40px', height: '40px', borderRadius: '6px', backgroundColor: 'var(--background)', color: 'var(--accent2)', fontSize: '18px' }}>
                      {item.logoChar}
                    </div>
                    <div>
                      <span className="font-bold text-small">{item.name}</span>
                      <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>{item.desc}</p>
                    </div>
                  </div>

                  <div className="flex justify-between align-center" style={{ borderTop: '1px solid var(--border)', paddingTop: '12px', marginTop: '4px' }}>
                    <Badge status={item.connected ? 'UP' : 'neutral'}>
                      {item.connected ? 'Connected' : 'Disconnected'}
                    </Badge>
                    <Button 
                      variant={item.connected ? 'outline' : 'primary'}
                      size="sm"
                      onClick={() => handleToggleIntegration(item.id)}
                      style={{ 
                        height: '28px', 
                        padding: '0 12px', 
                        fontSize: '11.5px',
                        ...(item.connected ? {} : { backgroundColor: 'var(--accent)', borderColor: 'var(--accent)' })
                      }}
                    >
                      {item.connected ? 'Disconnect' : 'Connect'}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'general':
      default:
        return (
          <form onSubmit={handleGeneralSubmit} className="flex flex-column gap-5">
            <div>
              <h2 style={{ fontSize: '16px', fontWeight: 600 }}>General Dashboard Configurations</h2>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Configure global system displays, timelines, and intervals.</p>
            </div>

            <div className="form-group">
              <label>Console System Name</label>
              <input
                type="text"
                value={systemName}
                onChange={(e) => setSystemName(e.target.value)}
                className="form-control"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="form-group">
                <label>Operational Timezone</label>
                <select
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  className="form-control"
                >
                  <option value="UTC">Coordinated Universal Time (UTC)</option>
                  <option value="EST">Eastern Standard Time (EST)</option>
                  <option value="PST">Pacific Standard Time (PST)</option>
                  <option value="GMT">Greenwich Mean Time (GMT)</option>
                </select>
              </div>

              <div className="form-group">
                <label>Date Notation Format</label>
                <select
                  value={dateFormat}
                  onChange={(e) => setDateFormat(e.target.value)}
                  className="form-control"
                >
                  <option value="YYYY-MM-DD">YYYY-MM-DD (2026-06-15)</option>
                  <option value="MM/DD/YYYY">MM/DD/YYYY (06/15/2026)</option>
                  <option value="DD/MM/YYYY">DD/MM/YYYY (15/06/2026)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="form-group">
                <label>Default Currency Unit</label>
                <select
                  value={currencyDisplay}
                  onChange={(e) => setCurrencyDisplay(e.target.value)}
                  className="form-control"
                >
                  <option value="INR">INR (₹)</option>
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                  <option value="JPY">JPY (¥)</option>
                </select>
              </div>

              <div className="form-group">
                <label>Operational Auto-refresh telemetry</label>
                <select
                  value={refreshInterval}
                  onChange={(e) => setRefreshInterval(e.target.value)}
                  className="form-control"
                >
                  <option value="3">High (3 seconds)</option>
                  <option value="5">Normal (5 seconds)</option>
                  <option value="10">Slow (10 seconds)</option>
                  <option value="30">Lazy (30 seconds)</option>
                </select>
              </div>
            </div>

            <Button type="submit" variant="primary" icon={FiSave} loading={saveLoading} style={{ alignSelf: 'flex-end', backgroundColor: 'var(--accent)', borderColor: 'var(--accent)' }}>
              Save Changes
            </Button>
          </form>
        );
    }
  };

  const menuItems = [
    { id: 'general', label: 'General', icon: FiSliders },
    { id: 'notifications', label: 'Notifications', icon: FiBell },
    { id: 'security', label: 'Security', icon: FiLock },
    { id: 'apikeys', label: 'API Keys', icon: FiKey },
    { id: 'integrations', label: 'Integrations', icon: FiLink },
    { id: 'team', label: 'Team Members', icon: FiUsers },
  ];

  return (
    <div className="settings-page flex flex-column gap-6">
      
      {/* Page Header */}
      <div>
        <h1 style={{ color: '#0A2540', fontWeight: 700, fontSize: '32px', marginBottom: '4px' }}>
          System Settings
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
          Configure operational trigger bounds, secure routing networks, and operator memberships.
        </p>
      </div>

      {saveSuccess && (
        <div className="badge badge-success animate-fade-in" style={{ width: '100%', padding: '12px 16px', fontSize: '13px' }}>
          <FiCheckCircle size={14} style={{ marginRight: '6px' }} />
          Configuration successfully saved and committed.
        </div>
      )}

      {isLoading ? (
        <SkeletonSettings />
      ) : (
        <>
          {/* Split Pane settings layout */}
      <div className="flex gap-6" style={{ alignItems: 'stretch' }}>
        
        {/* Left Subnav Sidebar (220px) */}
        <div className="card flex flex-column gap-1" style={{ width: '220px', padding: '12px', flexShrink: 0, height: 'max-content' }}>
          {menuItems.map((item) => {
            const Icon = item.icon;
            
            return (
              <button
                key={item.id}
                onClick={item.disabled ? null : () => setActiveTab(item.id)}
                disabled={item.disabled}
                className="btn btn-outline"
                style={{
                  height: '38px',
                  justifyContent: 'flex-start',
                  border: 'none',
                  backgroundColor: activeTab === item.id ? 'var(--background)' : 'transparent',
                  color: item.disabled ? 'var(--text-muted)' : activeTab === item.id ? 'var(--accent2)' : 'var(--text-secondary)',
                  fontWeight: activeTab === item.id ? 600 : 500,
                  cursor: item.disabled ? 'not-allowed' : 'pointer',
                  opacity: item.disabled ? 0.5 : 1,
                  padding: '0 12px',
                  fontSize: '13px'
                }}
              >
                <Icon size={16} style={{ marginRight: '8px', color: activeTab === item.id ? 'var(--accent2)' : 'inherit' }} />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Right Active Panel Content */}
        <div className="card flex-grow" style={{ padding: '32px', backgroundColor: 'white' }}>
          {renderCategoryContent()}
        </div>

      </div>

      {/* Invite Member Modal */}
      <Modal
        isOpen={isInviteOpen}
        onClose={() => setIsInviteOpen(false)}
        title="Invite New Operations Operator"
      >
        <form onSubmit={handleInviteSubmit} className="flex flex-column gap-4">
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              placeholder="e.g. Richard Hendricks"
              value={inviteName}
              onChange={(e) => setInviteName(e.target.value)}
              className="form-control"
              required
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="e.g. r.hendricks@chronosgrid.io"
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
              className="form-control"
              required
            />
          </div>

          <div className="form-group">
            <label>Corridor Access Role</label>
            <select
              value={inviteRole}
              onChange={(e) => setInviteRole(e.target.value)}
              className="form-control"
            >
              <option value="Admin">Admin (Full write rights)</option>
              <option value="Operator">Operator (Acknowledge and Clears)</option>
              <option value="Viewer">Viewer (Read-only access)</option>
            </select>
          </div>

          <div className="flex justify-end gap-2" style={{ marginTop: '16px', borderTop: '1px solid var(--border)', paddingTop: '16px' }}>
            <Button variant="outline" onClick={() => setIsInviteOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Send Invite
            </Button>
          </div>
        </form>
      </Modal>
        </>
      )}

    </div>
  );
};

export default Settings;
