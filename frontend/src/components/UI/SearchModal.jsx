import React, { useState, useEffect, useRef } from 'react';
import { useChronosGrid } from '../../hooks/useRealtime';
import { FiSearch, FiX, FiActivity, FiAlertTriangle, FiArrowRight } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const SearchModal = ({ isOpen, onClose }) => {
  const { transactions, alerts, systemHealth } = useChronosGrid();
  const [query, setQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState([
    'TXN-9F2A',
    'Clearing House',
    'Database latency'
  ]);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Handle keys listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!isOpen) return null;

  // Filter transactions, alerts, systems
  const filteredTxs = query.trim() === '' ? [] : transactions.filter(t => 
    t.id.toLowerCase().includes(query.toLowerCase()) || 
    t.sourceBank.toLowerCase().includes(query.toLowerCase()) ||
    t.destinationBank.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 3);

  const filteredAlerts = query.trim() === '' ? [] : alerts.filter(a => 
    a.name.toLowerCase().includes(query.toLowerCase()) || 
    a.affectedSystem.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 3);

  const filteredSystems = query.trim() === '' ? [] : systemHealth.filter(s => 
    s.name.toLowerCase().includes(query.toLowerCase()) || 
    s.type.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 3);

  const handleResultClick = (path) => {
    if (query.trim() && !recentSearches.includes(query.trim())) {
      setRecentSearches(prev => [query.trim(), ...prev.slice(0, 4)]);
    }
    navigate(path);
    onClose();
  };

  const handleRecentClick = (text) => {
    setQuery(text);
    inputRef.current?.focus();
  };

  const clearRecent = () => {
    setRecentSearches([]);
  };

  return (
    <div className="search-modal-backdrop" onClick={onClose}>
      <div className="search-modal-content" onClick={(e) => e.stopPropagation()}>
        
        {/* Input header */}
        <div className="flex align-center gap-3" style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
          <FiSearch size={20} className="text-secondary" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search transactions, active alerts, service nodes... (Press Esc to close)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              width: '100%',
              border: 'none',
              outline: 'none',
              fontSize: '15px',
              fontFamily: 'var(--font-sans)',
              color: 'var(--text-primary)'
            }}
          />
          <button onClick={onClose} className="icon-btn" style={{ padding: '4px' }}>
            <FiX size={18} />
          </button>
        </div>

        {/* Content results */}
        <div style={{ padding: '20px', maxHeight: '420px', overflowY: 'auto' }}>
          
          {/* Recent searches when empty */}
          {query.trim() === '' && (
            <div className="flex flex-column gap-3">
              <div className="flex justify-between align-center">
                <span className="text-secondary font-semibold text-small">RECENT SEARCHES</span>
                {recentSearches.length > 0 && (
                  <button 
                    onClick={clearRecent} 
                    style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', fontSize: '11px', cursor: 'pointer' }}
                  >
                    Clear All
                  </button>
                )}
              </div>
              {recentSearches.length === 0 ? (
                <p style={{ fontSize: '12.5px', color: 'var(--text-muted)' }}>No recent search logs.</p>
              ) : (
                <div className="flex flex-column gap-1">
                  {recentSearches.map((s, idx) => (
                    <div 
                      key={idx} 
                      onClick={() => handleRecentClick(s)}
                      className="flex align-center justify-between"
                      style={{ padding: '8px 12px', borderRadius: '4px', cursor: 'pointer', backgroundColor: '#F8FAFC', transition: 'background 0.2s' }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#F1F5F9'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#F8FAFC'}
                    >
                      <span className="mono" style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{s}</span>
                      <FiArrowRight size={12} className="text-muted" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Search results */}
          {query.trim() !== '' && (
            <div className="flex flex-column gap-5">
              
              {/* Transactions */}
              {filteredTxs.length > 0 && (
                <div className="flex flex-column gap-2">
                  <span className="text-secondary font-semibold text-small">TRANSACTIONS</span>
                  <div className="flex flex-column gap-1">
                    {filteredTxs.map(t => (
                      <div 
                        key={t.id} 
                        onClick={() => handleResultClick('/transactions')}
                        className="flex justify-between align-center"
                        style={{ padding: '10px 12px', borderRadius: '4px', cursor: 'pointer', backgroundColor: '#F8FAFC' }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#F1F5F9'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#F8FAFC'}
                      >
                        <div className="flex flex-column">
                          <span className="mono font-bold" style={{ fontSize: '13px' }}>{t.id}</span>
                          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{t.sourceBank} → {t.destinationBank}</span>
                        </div>
                        <span className="mono font-semibold" style={{ fontSize: '13px' }}>${t.amount.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Alerts */}
              {filteredAlerts.length > 0 && (
                <div className="flex flex-column gap-2">
                  <span className="text-secondary font-semibold text-small">ACTIVE ALERTS</span>
                  <div className="flex flex-column gap-1">
                    {filteredAlerts.map(a => (
                      <div 
                        key={a.id} 
                        onClick={() => handleResultClick('/alerts')}
                        className="flex justify-between align-center"
                        style={{ padding: '10px 12px', borderRadius: '4px', cursor: 'pointer', backgroundColor: '#F8FAFC' }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#F1F5F9'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#F8FAFC'}
                      >
                        <div className="flex align-center gap-2">
                          <FiAlertTriangle size={15} style={{ color: a.severity === 'CRITICAL' ? 'var(--danger)' : 'var(--warning)' }} />
                          <div className="flex flex-column">
                            <span className="font-bold" style={{ fontSize: '13px' }}>{a.name}</span>
                            <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>System: {a.affectedSystem}</span>
                          </div>
                        </div>
                        <span className="text-small mono" style={{ color: 'var(--text-secondary)' }}>{a.id}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Systems */}
              {filteredSystems.length > 0 && (
                <div className="flex flex-column gap-2">
                  <span className="text-secondary font-semibold text-small">SYSTEM NODES</span>
                  <div className="flex flex-column gap-1">
                    {filteredSystems.map(s => (
                      <div 
                        key={s.id} 
                        onClick={() => handleResultClick('/health')}
                        className="flex justify-between align-center"
                        style={{ padding: '10px 12px', borderRadius: '4px', cursor: 'pointer', backgroundColor: '#F8FAFC' }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#F1F5F9'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#F8FAFC'}
                      >
                        <div className="flex align-center gap-2">
                          <FiActivity size={15} style={{ color: 'var(--accent2)' }} />
                          <div className="flex flex-column">
                            <span className="font-bold" style={{ fontSize: '13px' }}>{s.name}</span>
                            <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Uptime: {s.uptime}%</span>
                          </div>
                        </div>
                        <span className="text-small mono" style={{ color: 'var(--success)' }}>{s.latencyMs}ms</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {filteredTxs.length === 0 && filteredAlerts.length === 0 && filteredSystems.length === 0 && (
                <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '20px 0', fontSize: '13px' }}>
                  No matches found for "{query}".
                </p>
              )}

            </div>
          )}

        </div>

      </div>
    </div>
  );
};

export default SearchModal;
