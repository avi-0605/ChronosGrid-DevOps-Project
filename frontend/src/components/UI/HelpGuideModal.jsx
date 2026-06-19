import React, { useState } from 'react';
import Modal from './Modal';
import {
  FiMap,
  FiBookOpen,
  FiPlay,
  FiZap,
  FiTrendingUp,
  FiShield,
  FiSettings,
  FiActivity,
  FiCpu
} from 'react-icons/fi';

const HelpGuideModal = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('tour');

  const tabItems = [
    { id: 'tour', label: '🗺️ Dashboard Tour', icon: FiMap },
    { id: 'glossary', label: '📖 Telemetry Glossary', icon: FiBookOpen },
    { id: 'manual', label: '💡 Sandbox Actions', icon: FiPlay }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'glossary':
        return (
          <div className="flex flex-column gap-4 animate-fade-in" style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>
            <p>ChronosGrid displays several specialized financial metrics. Here is what they represent:</p>
            
            <div className="flex flex-column gap-3" style={{ marginTop: '4px' }}>
              <div style={{ borderLeft: '3px solid var(--accent)', paddingLeft: '12px' }}>
                <span className="font-bold" style={{ color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <FiZap size={14} style={{ color: 'var(--accent)' }} /> Transactions Per Second (TPS)
                </span>
                <p style={{ marginTop: '2px', fontSize: '12.5px' }}>
                  The speed at which settlements are processed across our pipeline. Average speed fluctuates dynamically around 84,000 tx/sec.
                </p>
              </div>

              <div style={{ borderLeft: '3px solid var(--accent2)', paddingLeft: '12px' }}>
                <span className="font-bold" style={{ color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  ₹ Crore Scaling
                </span>
                <p style={{ marginTop: '2px', fontSize: '12.5px' }}>
                  Large volumes are formatted in Indian Rupee Crores (Cr) to align with standard Indian banking formats. 
                  <code style={{ fontFamily: 'var(--font-mono)', backgroundColor: 'var(--background)', padding: '2px 4px', borderRadius: '4px', fontSize: '11.5px', marginLeft: '4px' }}>
                    1 Crore = ₹1,00,00,000 (10 Million)
                  </code>.
                </p>
              </div>

              <div style={{ borderLeft: '3px solid var(--info)', paddingLeft: '12px' }}>
                <span className="font-bold" style={{ color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <FiActivity size={14} style={{ color: 'var(--info)' }} /> Latency & SLA Limits
                </span>
                <p style={{ marginTop: '2px', fontSize: '12.5px' }}>
                  Transaction response speeds (e.g. 38ms). The maximum target delay limit is 200ms. If any node exceeds 200ms, its status changes to <strong>Degraded</strong>.
                </p>
              </div>

              <div style={{ borderLeft: '3px solid var(--warning)', paddingLeft: '12px' }}>
                <span className="font-bold" style={{ color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  Buffer Ratio & Reserve Floors
                </span>
                <p style={{ marginTop: '2px', fontSize: '12.5px' }}>
                  The percentage of cash remaining inside our city vaults relative to SLA targets. If a vault (e.g., Chennai) drops below 50%, a **Critical** warning triggers.
                </p>
              </div>
            </div>
          </div>
        );

      case 'manual':
        return (
          <div className="flex flex-column gap-4 animate-fade-in" style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>
            <p>ChronosGrid is a fully simulated interactive dashboard. Here is how you can use it to test states:</p>
            
            <div className="flex flex-column gap-4" style={{ marginTop: '4px' }}>
              <div className="card" style={{ padding: '16px', backgroundColor: 'var(--background)', border: 'none' }}>
                <span className="font-bold" style={{ color: 'var(--text-primary)' }}>1. Rebalance Settlement Vaults</span>
                <p style={{ marginTop: '4px', fontSize: '12.5px' }}>
                  Go to the <strong>Reserve Liquidity</strong> page. You will see some vaults are under Warning (Orange) or Critical (Red). Click **"Rebalance Reserves"** to transfer funds and restore them to Optimal status!
                </p>
              </div>

              <div className="card" style={{ padding: '16px', backgroundColor: 'var(--background)', border: 'none' }}>
                <span className="font-bold" style={{ color: 'var(--text-primary)' }}>2. Inject Custom Settlements</span>
                <p style={{ marginTop: '4px', fontSize: '12.5px' }}>
                  Go to the <strong>Settlements Ledger</strong> page. Click **"New Settlement"** to create a custom transaction with amounts and banks. The ledger and daily volumes will update in real time.
                </p>
              </div>

              <div className="card" style={{ padding: '16px', backgroundColor: 'var(--background)', border: 'none' }}>
                <span className="font-bold" style={{ color: 'var(--text-primary)' }}>3. Silence Critical Alerts</span>
                <p style={{ marginTop: '4px', fontSize: '12.5px' }}>
                  Go to the <strong>Risk & Alert Center</strong>. You will see list of active alarms. Click **"Acknowledge"** or **"Silence All"** to clear them, which will immediately update the active alerts counter at the top.
                </p>
              </div>
            </div>
          </div>
        );

      case 'tour':
      default:
        return (
          <div className="flex flex-column gap-4 animate-fade-in" style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>
            <p>ChronosGrid tracks high-frequency Rupee settlements. Use the sidebar menu to explore different views:</p>
            
            <div className="grid grid-cols-2 gap-4" style={{ marginTop: '4px' }}>
              <div className="card flex flex-column gap-2" style={{ padding: '16px', border: '1px solid var(--border)' }}>
                <span className="font-bold" style={{ color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <FiCpu size={14} style={{ color: 'var(--accent2)' }} /> Operations Overview
                </span>
                <p style={{ fontSize: '12px', lineHeight: 1.4 }}>
                  The main dashboard displaying overall transactions speeds, active alerts, and quick diagnostics tools.
                </p>
              </div>

              <div className="card flex flex-column gap-2" style={{ padding: '16px', border: '1px solid var(--border)' }}>
                <span className="font-bold" style={{ color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <FiBookOpen size={14} style={{ color: 'var(--accent)' }} /> Settlements Ledger
                </span>
                <p style={{ fontSize: '12px', lineHeight: 1.4 }}>
                  Full searchable audit trail for settlements. Displays banks, SWIFT codes, timestamps, and manual clearance creation.
                </p>
              </div>

              <div className="card flex flex-column gap-2" style={{ padding: '16px', border: '1px solid var(--border)' }}>
                <span className="font-bold" style={{ color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <FiActivity size={14} style={{ color: 'var(--info)' }} /> Infrastructure Health
                </span>
                <p style={{ fontSize: '12px', lineHeight: 1.4 }}>
                  Node status checks across 12 datacenters. Shows response speeds for stock exchanges and core payment gateways.
                </p>
              </div>

              <div className="card flex flex-column gap-2" style={{ padding: '16px', border: '1px solid var(--border)' }}>
                <span className="font-bold" style={{ color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <FiShield size={14} style={{ color: 'var(--danger)' }} /> Risk & Alerts
                </span>
                <p style={{ fontSize: '12px', lineHeight: 1.4 }}>
                  Incidents monitoring queue. Lists rules like CPU limits, error rate logs, and container loop failures.
                </p>
              </div>

              <div className="card flex flex-column gap-2" style={{ padding: '16px', border: '1px solid var(--border)' }}>
                <span className="font-bold" style={{ color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <FiTrendingUp size={14} style={{ color: 'var(--accent)' }} /> Reserve Liquidity
                </span>
                <p style={{ fontSize: '12px', lineHeight: 1.4 }}>
                  Visualizes metropolitan settlement funds. Rebalance pool buffers to meet dynamic SLA threshold floors.
                </p>
              </div>

              <div className="card flex flex-column gap-2" style={{ padding: '16px', border: '1px solid var(--border)' }}>
                <span className="font-bold" style={{ color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <FiSettings size={14} style={{ color: 'var(--text-secondary)' }} /> System Settings
                </span>
                <p style={{ fontSize: '12px', lineHeight: 1.4 }}>
                  Configure timezone format defaults, whitelists, notification triggers, and rotate programmatic API keys.
                </p>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      title="ChronosGrid Operations Manual & Help Center"
    >
      <div className="flex flex-column gap-5" style={{ minWidth: '540px', maxWidth: '640px' }}>
        
        {/* Tab Selector */}
        <div 
          className="flex gap-2" 
          style={{ 
            borderBottom: '1px solid var(--border)', 
            paddingBottom: '8px'
          }}
        >
          {tabItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className="btn"
                style={{
                  height: '34px',
                  border: 'none',
                  backgroundColor: isActive ? 'var(--background)' : 'transparent',
                  color: isActive ? 'var(--accent2)' : 'var(--text-secondary)',
                  fontWeight: isActive ? 600 : 500,
                  padding: '0 16px',
                  fontSize: '13px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'all 0.2s'
                }}
              >
                <Icon size={14} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Body */}
        <div style={{ minHeight: '260px' }}>
          {renderTabContent()}
        </div>

        {/* Footer actions */}
        <div 
          className="flex justify-end gap-2" 
          style={{ 
            borderTop: '1px solid var(--border)', 
            paddingTop: '16px',
            marginTop: '12px'
          }}
        >
          <button 
            className="btn"
            onClick={onClose}
            style={{
              height: '36px',
              padding: '0 16px',
              borderRadius: '6px',
              backgroundColor: '#0A2540',
              color: '#FFFFFF',
              fontWeight: 600,
              fontSize: '13px',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            I Understand, Close Guide
          </button>
        </div>

      </div>
    </Modal>
  );
};

export default HelpGuideModal;
