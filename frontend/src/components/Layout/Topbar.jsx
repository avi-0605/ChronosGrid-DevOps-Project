import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { FiBell, FiCheckCircle, FiSearch, FiHelpCircle } from 'react-icons/fi';
import SearchBar from '../UI/SearchBar';
import HelpGuideModal from '../UI/HelpGuideModal';
import { useChronosGrid } from '../../hooks/useRealtime';

const Topbar = ({ onSearchClick }) => {
  const location = useLocation();
  const {
    searchQuery,
    overallSystemStatus,
    alerts,
    acknowledgeAlert
  } = useChronosGrid();

  const [showNotifications, setShowNotifications] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  // Generate breadcrumb path
  const getBreadcrumbs = () => {
    const path = location.pathname.substring(1);
    if (!path) return 'Dashboard';
    
    // Capitalize first letter of each word
    return path
      .split('/')
      .map(segment => segment.charAt(0).toUpperCase() + segment.slice(1).replace('-', ' '))
      .join(' / ');
  };

  const getStatusColor = () => {
    if (overallSystemStatus === 'Healthy') return 'var(--success)';
    if (overallSystemStatus === 'Degraded') return 'var(--warning)';
    return 'var(--danger)';
  };

  return (
    <header className="topbar flex align-center justify-between">
      <div className="topbar-left flex align-center gap-3">
        <nav className="breadcrumbs">
          <span className="breadcrumb-root">ChronosGrid</span>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-active">{getBreadcrumbs()}</span>
        </nav>
        
        {/* Pulsing Live indicator dot */}
        <div className="flex align-center gap-2 status-pill" style={{ padding: '4px 10px', borderRadius: '20px' }}>
          <span className="live-pulse-dot" />
          <span className="mono font-bold" style={{ fontSize: '10px', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>LIVE</span>
        </div>
      </div>

      <div className="topbar-center flex-grow flex justify-center">
        {/* Desktop search input mask */}
        <div className="topbar-search-desktop flex-grow flex justify-center" onClick={onSearchClick} style={{ cursor: 'pointer', maxWidth: '380px' }}>
          <SearchBar
            value={searchQuery}
            onChange={() => {}}
            placeholder="Search global operations... (Ctrl+K)"
            style={{ width: '100%', cursor: 'pointer' }}
            readOnly
          />
        </div>
        
        {/* Mobile search button */}
        <button className="topbar-search-trigger icon-btn" onClick={onSearchClick} style={{ display: 'none' }}>
          <FiSearch size={20} />
        </button>
      </div>

      <div className="topbar-right flex align-center gap-4">
        {/* Status Pill */}
        <div className="status-pill flex align-center gap-2">
          <span
            className="status-dot"
            style={{
              backgroundColor: getStatusColor(),
              boxShadow: `0 0 8px ${getStatusColor()}`
            }}
          />
          <span className="status-text font-small">
            {overallSystemStatus === 'Healthy' && 'All Systems Operational'}
            {overallSystemStatus === 'Degraded' && 'Systems Degraded'}
            {overallSystemStatus === 'Critical' && 'System Outage Active'}
          </span>
        </div>

        {/* Help Guide Button */}
        <button
          className="icon-btn flex align-center justify-center"
          onClick={() => setIsHelpOpen(true)}
          title="Open Operational Guide"
          style={{ marginRight: '4px' }}
        >
          <FiHelpCircle size={20} />
        </button>

        {/* Notifications */}
        <div className="notification-container" style={{ position: 'relative' }}>
          <button
            className="icon-btn flex align-center justify-center"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <FiBell size={20} />
            {alerts.length > 0 && (
              <span className="notification-badge mono flex align-center justify-center">
                {alerts.length}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="notification-dropdown card">
              <div className="notification-header flex align-center justify-between">
                <h3>Active Alerts</h3>
                <span className="mono text-muted">{alerts.length} items</span>
              </div>
              <div className="notification-list">
                {alerts.length === 0 ? (
                  <div className="notification-empty flex flex-column align-center justify-center gap-2">
                    <FiCheckCircle size={24} style={{ color: 'var(--success)' }} />
                    <p>No active alerts. All clear!</p>
                  </div>
                ) : (
                  alerts.slice(0, 5).map((alert) => (
                    <div key={alert.id} className="notification-item flex justify-between gap-3">
                      <div className="flex flex-column gap-1">
                        <div className="flex align-center gap-2">
                          <span className={`alert-indicator ${alert.severity.toLowerCase()}`} />
                          <span className="alert-title">{alert.name}</span>
                        </div>
                        <p className="alert-desc">{alert.message || alert.description}</p>
                      </div>
                      <button
                        className="btn btn-outline btn-sm text-small"
                        onClick={() => acknowledgeAlert(alert.id)}
                        style={{ height: '26px', padding: '0 8px' }}
                      >
                        Acknowledge
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User avatar */}
        <div className="user-avatar-container">
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80"
            alt="Sarah Jenkins"
            className="user-avatar"
          />
        </div>
      </div>
      
      <HelpGuideModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />
    </header>
  );
};

export default Topbar;
