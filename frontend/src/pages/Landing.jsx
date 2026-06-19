import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FiZap,
  FiShield,
  FiTerminal,
  FiServer,
  FiTrendingUp,
  FiArrowRight,
  FiActivity,
  FiCheckCircle,
  FiSettings
} from 'react-icons/fi';

const Landing = () => {
  const navigate = useNavigate();

  // SEO updates
  useEffect(() => {
    document.title = 'ChronosGrid - High-Frequency INR Settlement Telemetry';
    // Add meta description dynamically
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.getElementsByTagName('head')[0].appendChild(meta);
    }
    meta.content = 'ChronosGrid is a professional, high-performance financial monitoring and real-time transaction settlement telemetry console localized to Indian Rupees.';
  }, []);

  // Live Terminal Log Simulator
  const [terminalLogs, setTerminalLogs] = useState([
    { id: 'log-1', text: 'INGESTION CORE: Initialization completed successfully.', type: 'info' },
    { id: 'log-2', text: 'HSM KEY STORAGE: Compliant keys verified [FIPS 140-2].', type: 'success' },
    { id: 'log-3', text: 'MUMBAI ROUTER: Dynamic latency metrics calibrated at 12ms.', type: 'info' }
  ]);
  const logCounter = useRef(4);
  const terminalContainerRef = useRef(null);

  useEffect(() => {
    const banks = ['SBI', 'HDFC', 'ICICI', 'Axis', 'Kotak', 'PNB', 'Canara', 'Union', 'Yes Bank'];
    const regions = ['MUM', 'DEL', 'BLR', 'CCU', 'MAA'];
    
    const interval = setInterval(() => {
      const source = banks[Math.floor(Math.random() * banks.length)];
      let dest = banks[Math.floor(Math.random() * banks.length)];
      while (dest === source) {
        dest = banks[Math.floor(Math.random() * banks.length)];
      }
      
      const region = regions[Math.floor(Math.random() * regions.length)];
      const amount = Math.floor(Math.random() * (8500000 - 50000) + 50000);
      const latency = Math.floor(Math.random() * (120 - 12) + 12);
      const randomTxId = Math.floor(Math.random() * 900000 + 100000);
      
      const formattedAmount = new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
      }).format(amount);

      const newLogText = `[SECURE] TXN-2026-${randomTxId}-${region} | ${source} -> ${dest} | Val: ${formattedAmount} | ${latency}ms | Settled`;
      
      setTerminalLogs(prev => {
        const currentLogs = [...prev, { id: `log-${logCounter.current++}`, text: newLogText, type: 'success' }];
        if (currentLogs.length > 8) {
          return currentLogs.slice(1);
        }
        return currentLogs;
      });
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  // Scroll to bottom of terminal simulation internally
  useEffect(() => {
    if (terminalContainerRef.current) {
      terminalContainerRef.current.scrollTop = terminalContainerRef.current.scrollHeight;
    }
  }, [terminalLogs]);

  // Handle CTA redirect
  const handleLaunchTerminal = () => {
    navigate('/dashboard');
  };

  return (
    <div 
      className="landing-page-wrapper"
      style={{
        height: '100%',
        overflowY: 'auto',
        backgroundColor: '#F7F9FC',
        color: '#0A2540',
        fontFamily: 'var(--font-sans)',
        scrollBehavior: 'smooth'
      }}
    >
      {/* Floating Header */}
      <header 
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          backdropFilter: 'blur(12px)',
          backgroundColor: 'rgba(255, 255, 255, 0.85)',
          borderBottom: '1px solid var(--border)',
          height: '64px',
          padding: '0 48px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}
      >
        <div className="flex align-center gap-2">
          <div 
            style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              backgroundColor: 'var(--success)',
              boxShadow: '0 0 8px var(--success)',
              animation: 'pulse 2s infinite'
            }}
          />
          <span className="font-bold" style={{ fontSize: '18px', color: '#0A2540', tracking: '-0.03em' }}>
            ChronosGrid
          </span>
          <span 
            className="mono text-muted" 
            style={{ 
              fontSize: '11px', 
              border: '1px solid var(--border)', 
              padding: '2px 6px', 
              borderRadius: '4px',
              backgroundColor: '#FFFFFF',
              marginLeft: '4px'
            }}
          >
            v1.1.0-INR
          </span>
        </div>

        <nav className="flex align-center gap-6" style={{ fontSize: '13.5px', fontWeight: 500 }}>
          <a href="#features" style={{ color: 'var(--text-secondary)', textDecoration: 'none', transition: 'color 0.2s' }}>Features</a>
          <a href="#architecture" style={{ color: 'var(--text-secondary)', textDecoration: 'none', transition: 'color 0.2s' }}>Architecture</a>
          <a href="#status" style={{ color: 'var(--text-secondary)', textDecoration: 'none', transition: 'color 0.2s' }}>System Health</a>
        </nav>

        <button 
          onClick={handleLaunchTerminal}
          className="btn"
          style={{
            backgroundColor: 'transparent',
            border: '1.5px solid var(--accent2)',
            color: 'var(--accent2)',
            fontSize: '13px',
            fontWeight: 600,
            padding: '8px 16px',
            borderRadius: '6px',
            cursor: 'pointer',
            transition: 'all 0.25s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = 'var(--accent2)';
            e.target.style.color = '#FFFFFF';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = 'transparent';
            e.target.style.color = 'var(--accent2)';
          }}
        >
          Console Terminal
        </button>
      </header>

      {/* Hero Section */}
      <section 
        style={{
          position: 'relative',
          padding: '80px 48px 120px 48px',
          background: 'radial-gradient(circle at 80% 20%, rgba(99, 91, 255, 0.07) 0%, transparent 60%), radial-gradient(circle at 10% 80%, rgba(0, 179, 126, 0.05) 0%, transparent 60%)',
          borderBottom: '1px solid var(--border)',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '48px',
          alignItems: 'center',
          maxWidth: '1280px',
          margin: '0 auto'
        }}
      >
        <div className="flex flex-column gap-5">
          <div>
            <div 
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: 'rgba(99, 91, 255, 0.08)',
                color: 'var(--accent2)',
                padding: '6px 12px',
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: 600,
                marginBottom: '16px'
              }}
            >
              <FiZap size={13} />
              <span>INR-COMPLIANT CLEARING CORE</span>
            </div>
            <h1 
              style={{ 
                fontSize: '44px', 
                lineHeight: 1.15, 
                color: '#0A2540', 
                fontWeight: 800,
                letterSpacing: '-0.03em'
              }}
            >
              Indian Rupees Settlement & Telemetry Infrastructure
            </h1>
            <p 
              style={{ 
                color: 'var(--text-secondary)', 
                fontSize: '16px', 
                lineHeight: 1.6, 
                marginTop: '16px',
                maxWidth: '520px'
              }}
            >
              ChronosGrid provides high-frequency financial tracking, multi-market liquidity insights, and automated failover monitoring for enterprise banking corridors.
            </p>
          </div>

          <div className="flex align-center gap-3">
            <button
              onClick={handleLaunchTerminal}
              className="btn flex align-center gap-2"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'white',
                border: 'none',
                padding: '14px 28px',
                borderRadius: '6px',
                fontWeight: 600,
                fontSize: '15px',
                cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(0, 179, 126, 0.3)',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 6px 20px rgba(0, 179, 126, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 14px rgba(0, 179, 126, 0.3)';
              }}
            >
              <span>Launch Terminal Console</span>
              <FiArrowRight size={16} />
            </button>
            
            <div 
              style={{
                border: '1px solid var(--border)',
                padding: '12px 20px',
                borderRadius: '6px',
                backgroundColor: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <div 
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--success)'
                }}
              />
              <span className="mono font-semibold" style={{ fontSize: '13px', color: 'var(--text-primary)' }}>
                Uptime: 99.98% SLA
              </span>
            </div>
          </div>
        </div>

        {/* Live Simulator Preview Card */}
        <div 
          className="card"
          style={{
            backgroundColor: '#0F172A',
            borderRadius: '12px',
            border: '1px solid rgba(255,255,255,0.1)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.25)',
            padding: '24px',
            height: '340px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Terminal Title Bar */}
          <div 
            style={{
              borderBottom: '1px solid rgba(255,255,255,0.08)',
              paddingBottom: '12px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <div className="flex align-center gap-2">
              <FiTerminal size={16} style={{ color: 'var(--accent)' }} />
              <span className="mono font-semibold" style={{ color: '#E2E8F0', fontSize: '12px' }}>
                chronosgrid-ingest-router
              </span>
            </div>
            <div className="flex gap-1.5">
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#EF4444' }} />
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#F59E0B' }} />
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10B981' }} />
            </div>
          </div>

          {/* Terminal Stream Console */}
          <div 
            ref={terminalContainerRef}
            style={{
              flexGrow: 1,
              margin: '16px 0',
              overflowY: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              color: '#38BDF8',
              lineHeight: 1.5
            }}
          >
            {terminalLogs.map((log) => (
              <div 
                key={log.id} 
                style={{ 
                  color: log.type === 'success' ? '#4ADE80' : log.type === 'error' ? '#F87171' : '#38BDF8',
                  textShadow: log.type === 'success' ? '0 0 2px rgba(74, 222, 128, 0.4)' : 'none',
                  transition: 'all 0.3s ease'
                }}
              >
                {log.text}
              </div>
            ))}
          </div>

          {/* Terminal Stats Badge Footer */}
          <div 
            style={{
              borderTop: '1px solid rgba(255,255,255,0.08)',
              paddingTop: '12px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: '11px'
            }}
          >
            <div className="flex align-center gap-2" style={{ color: '#94A3B8' }}>
              <FiServer size={12} />
              <span>Node Load: 42%</span>
            </div>
            <div className="flex align-center gap-2" style={{ color: 'var(--accent)' }}>
              <FiActivity size={12} />
              <span>SLA Core: Online</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section 
        id="features"
        style={{
          padding: '100px 48px',
          maxWidth: '1280px',
          margin: '0 auto',
          borderBottom: '1px solid var(--border)'
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <h2 style={{ fontSize: '28px', color: '#0A2540', fontWeight: 700 }}>
            Engineered for Sovereign Clearance Limits
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '15px', marginTop: '12px', maxWidth: '600px', margin: '12px auto 0 auto' }}>
            A unified financial ecosystem designed to monitor high-frequency transactions, mitigate routing errors, and balance liquidity nodes.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
          {/* Card 1: Sub-Second Settlements */}
          <div 
            className="card flex flex-column gap-3"
            style={{
              padding: '32px',
              backgroundColor: '#FFFFFF',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              transition: 'all 0.25s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.boxShadow = 'var(--shadow-hover)';
              e.currentTarget.style.borderColor = 'var(--accent2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
              e.currentTarget.style.borderColor = 'var(--border)';
            }}
          >
            <div className="flex align-center justify-center" style={{ width: '40px', height: '40px', borderRadius: '6px', backgroundColor: 'rgba(99, 91, 255, 0.08)', color: 'var(--accent2)' }}>
              <FiZap size={20} />
            </div>
            <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#0A2540' }}>Sub-Second Audits</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '13.5px', lineHeight: 1.5 }}>
              Ingest, catalog, and trace financial transfers between Indian institutions in under 2 seconds. Features integrated search & audit log extraction filters.
            </p>
          </div>

          {/* Card 2: Crore-Scaled Liquidity */}
          <div 
            className="card flex flex-column gap-3"
            style={{
              padding: '32px',
              backgroundColor: '#FFFFFF',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              transition: 'all 0.25s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.boxShadow = 'var(--shadow-hover)';
              e.currentTarget.style.borderColor = 'var(--accent)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
              e.currentTarget.style.borderColor = 'var(--border)';
            }}
          >
            <div className="flex align-center justify-center" style={{ width: '40px', height: '40px', borderRadius: '6px', backgroundColor: 'rgba(0, 179, 126, 0.08)', color: 'var(--accent)' }}>
              <FiTrendingUp size={20} />
            </div>
            <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#0A2540' }}>Crore-Scaled Liquidity</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '13.5px', lineHeight: 1.5 }}>
              Track metropolitan reserve vaults (Mumbai, Delhi, Bengaluru) formatted with Indian numbering units. Automatically fires warnings on low buffer ratios.
            </p>
          </div>

          {/* Card 3: Automated Risk Checks */}
          <div 
            className="card flex flex-column gap-3"
            style={{
              padding: '32px',
              backgroundColor: '#FFFFFF',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              transition: 'all 0.25s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.boxShadow = 'var(--shadow-hover)';
              e.currentTarget.style.borderColor = 'var(--danger)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
              e.currentTarget.style.borderColor = 'var(--border)';
            }}
          >
            <div className="flex align-center justify-center" style={{ width: '40px', height: '40px', borderRadius: '6px', backgroundColor: 'rgba(239, 68, 68, 0.08)', color: 'var(--danger)' }}>
              <FiShield size={20} />
            </div>
            <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#0A2540' }}>Infrastructure Safety</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '13.5px', lineHeight: 1.5 }}>
              Monitors node load parameters across global data centers. Triggers automated Slack alerts and incident logs during pipeline faults.
            </p>
          </div>

          {/* Card 4: System Configurations */}
          <div 
            className="card flex flex-column gap-3"
            style={{
              padding: '32px',
              backgroundColor: '#FFFFFF',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              transition: 'all 0.25s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.boxShadow = 'var(--shadow-hover)';
              e.currentTarget.style.borderColor = 'var(--accent2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
              e.currentTarget.style.borderColor = 'var(--border)';
            }}
          >
            <div className="flex align-center justify-center" style={{ width: '40px', height: '40px', borderRadius: '6px', backgroundColor: 'rgba(99, 91, 255, 0.08)', color: 'var(--accent2)' }}>
              <FiSettings size={20} />
            </div>
            <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#0A2540' }}>Granular Control</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '13.5px', lineHeight: 1.5 }}>
              Adjust operational auto-refresh intervals, rotate API authorization feed keys, configure SMS/Email relays, and control session whitelists.
            </p>
          </div>
        </div>
      </section>

      {/* Technical Architecture Topology Section */}
      <section 
        id="architecture"
        style={{
          padding: '100px 48px',
          backgroundColor: '#FFFFFF',
          borderBottom: '1px solid var(--border)'
        }}
      >
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: '0.8fr 1.2fr', gap: '64px', alignItems: 'center' }}>
          <div>
            <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--accent2)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Telemetry Architecture</span>
            <h2 style={{ fontSize: '28px', color: '#0A2540', fontWeight: 700, marginTop: '8px' }}>
              High-Frequency Clearing Lifecycle
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14.5px', lineHeight: 1.6, marginTop: '16px' }}>
              The ChronosGrid routing core validates inbound SWIFT/IFSC transactions against standard hardware security modules (HSM) compliance keys before queuing them in the high-availability clearing house engine.
            </p>
            
            <div className="flex flex-column gap-3" style={{ marginTop: '24px' }}>
              <div className="flex align-center gap-2">
                <FiCheckCircle size={16} style={{ color: 'var(--success)' }} />
                <span style={{ fontSize: '13.5px', fontWeight: 500 }}>FIPS 140-2 Compliant Key Authorization</span>
              </div>
              <div className="flex align-center gap-2">
                <FiCheckCircle size={16} style={{ color: 'var(--success)' }} />
                <span style={{ fontSize: '13.5px', fontWeight: 500 }}>SLA Breach Alerts Queue Under 200ms</span>
              </div>
              <div className="flex align-center gap-2">
                <FiCheckCircle size={16} style={{ color: 'var(--success)' }} />
                <span style={{ fontSize: '13.5px', fontWeight: 500 }}>SHA-256 Block Verification Handshake</span>
              </div>
            </div>
          </div>

          {/* Interactive SVG Diagram */}
          <div 
            style={{
              backgroundColor: '#F8FAFC',
              border: '1px solid var(--border)',
              borderRadius: '12px',
              padding: '32px',
              display: 'flex',
              justifyContent: 'center',
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            <svg viewBox="0 0 600 320" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ overflow: 'visible' }}>
              {/* Box 1: Ingestion Router */}
              <rect x="20" y="110" width="130" height="80" rx="6" fill="#0A2540" stroke="var(--border)" strokeWidth="1" />
              <text x="85" y="145" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="var(--font-sans)">Inbound Route</text>
              <text x="85" y="165" textAnchor="middle" fill="var(--accent)" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)">IFSC Gateway</text>

              {/* Arrow 1 */}
              <path d="M150 150 H 200" stroke="var(--text-muted)" strokeWidth="2" strokeDasharray="4 4" fill="none" />
              <polygon points="200,150 192,146 192,154" fill="var(--text-muted)" />

              {/* Box 2: HSM Cluster Compliance */}
              <rect x="210" y="110" width="150" height="80" rx="6" fill="#FFFFFF" stroke="var(--accent2)" strokeWidth="2" />
              <text x="285" y="145" textAnchor="middle" fill="#0A2540" fontSize="12" fontWeight="600" fontFamily="var(--font-sans)">HSM Compliance</text>
              <text x="285" y="165" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontFamily="var(--font-sans)">FIPS 140-2 Lock</text>

              {/* Arrow 2 */}
              <path d="M360 150 H 410" stroke="var(--text-muted)" strokeWidth="2" strokeDasharray="4 4" fill="none" />
              <polygon points="410,150 402,146 402,154" fill="var(--text-muted)" />

              {/* Box 3: Clearing Engine */}
              <rect x="420" y="110" width="150" height="80" rx="6" fill="#FFFFFF" stroke="var(--accent)" strokeWidth="2" />
              <text x="495" y="145" textAnchor="middle" fill="#0A2540" fontSize="12" fontWeight="600" fontFamily="var(--font-sans)">Clearing Core</text>
              <text x="495" y="165" textAnchor="middle" fill="var(--success)" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)">Settled Ledger</text>

              {/* External Ring: Alerts Engine */}
              <path d="M285 110 V 50 H 495 V 110" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="3 3" fill="none" />
              <rect x="340" y="25" width="100" height="40" rx="4" fill="rgba(239, 68, 68, 0.08)" stroke="var(--danger)" strokeWidth="1" />
              <text x="390" y="48" textAnchor="middle" fill="var(--danger)" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">Risk Engine</text>

              {/* Glowing Pulse Dot */}
              <circle cx="150" cy="150" r="5" fill="var(--accent2)" opacity="0.8">
                <animate attributeName="cx" from="150" to="210" dur="2s" repeatCount="indefinite" />
              </circle>
              <circle cx="360" cy="150" r="5" fill="var(--accent)" opacity="0.8">
                <animate attributeName="cx" from="360" to="420" dur="2s" repeatCount="indefinite" />
              </circle>
            </svg>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section 
        id="status"
        style={{
          padding: '120px 48px',
          background: 'radial-gradient(circle at 50% 50%, rgba(99, 91, 255, 0.04) 0%, transparent 70%)',
          borderBottom: '1px solid var(--border)',
          textAlign: 'center'
        }}
      >
        <div style={{ maxWidth: '640px', margin: '0 auto' }} className="flex flex-column align-center gap-5">
          <h2 style={{ fontSize: '32px', color: '#0A2540', fontWeight: 800, letterSpacing: '-0.02em' }}>
            Scale Your Settlement Telemetry Today
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: 1.6 }}>
            Access the ChronosGrid console viewport directly to monitor pending bank settlements, check cluster health, and verify HSM signatures.
          </p>

          <button
            onClick={handleLaunchTerminal}
            className="btn flex align-center gap-2"
            style={{
              backgroundColor: '#0A2540',
              color: 'white',
              border: 'none',
              padding: '16px 36px',
              borderRadius: '6px',
              fontWeight: 600,
              fontSize: '15px',
              cursor: 'pointer',
              boxShadow: '0 4px 16px rgba(10, 37, 64, 0.25)',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 6px 22px rgba(10, 37, 64, 0.35)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 4px 16px rgba(10, 37, 64, 0.25)';
            }}
          >
            <span>Launch Ingestion Console</span>
            <FiTerminal size={15} />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer 
        style={{
          padding: '48px 48px',
          backgroundColor: '#FFFFFF',
          borderTop: '1px solid var(--border)',
          fontSize: '13px',
          color: 'var(--text-secondary)'
        }}
      >
        <div 
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '24px'
          }}
        >
          <div>
            <span className="font-bold" style={{ color: '#0A2540' }}>ChronosGrid Financial</span>
            <p style={{ marginTop: '4px', fontSize: '12px', color: 'var(--text-muted)' }}>
              © 2026 ChronosGrid Operations. All rights reserved.
            </p>
          </div>

          <div className="flex gap-4" style={{ fontSize: '12.5px' }}>
            <span style={{ borderRight: '1px solid var(--border)', paddingRight: '16px' }}>Compliance: FIPS 140-2</span>
            <span style={{ borderRight: '1px solid var(--border)', paddingRight: '16px' }}>SLA Target: 99.98%</span>
            <span>Security Signature: SHA256-verified</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
