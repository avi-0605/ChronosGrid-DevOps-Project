import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  FiShield,
  FiGrid,
  FiRepeat,
  FiActivity,
  FiBell,
  FiDroplet,
  FiBarChart2,
  FiSettings
} from 'react-icons/fi';
import { useChronosGrid } from '../../hooks/useRealtime';

const Sidebar = () => {
  const { metrics } = useChronosGrid();

  const navItems = [
    { to: '/dashboard', label: 'Dashboard', icon: FiGrid },
    { to: '/transactions', label: 'Transactions', icon: FiRepeat },
    { to: '/health', label: 'System Health', icon: FiActivity },
    { to: '/alerts', label: 'Alerts', icon: FiBell, badgeKey: 'activeAlerts' },
    { to: '/liquidity', label: 'Liquidity', icon: FiDroplet },
    { to: '/analytics', label: 'Analytics', icon: FiBarChart2 },
    { to: '/settings', label: 'Settings', icon: FiSettings },
  ];

  return (
    <aside className="sidebar flex flex-column justify-between">
      <div>
        <div className="sidebar-logo flex align-center gap-3">
          <FiShield size={24} className="logo-icon" />
          <span className="logo-text">ChronosGrid</span>
        </div>
        
        <nav className="sidebar-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            const badgeVal = item.badgeKey ? metrics[item.badgeKey] : 0;
            
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `sidebar-link flex align-center justify-between ${isActive ? 'active' : ''}`
                }
              >
                <div className="flex align-center gap-3">
                  <Icon size={18} />
                  <span>{item.label}</span>
                </div>
                {badgeVal > 0 && (
                  <span className="sidebar-badge mono flex align-center justify-center">
                    {badgeVal}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="sidebar-profile flex align-center gap-3">
        <div className="profile-avatar">
          <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80" alt="Sarah Jenkins" />
        </div>
        <div className="profile-details flex flex-column">
          <span className="profile-name">Sarah Jenkins</span>
          <span className="profile-role">Risk Operations Manager</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
