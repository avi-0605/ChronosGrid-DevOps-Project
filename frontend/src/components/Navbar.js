import React, { useState, useEffect } from 'react';

function Navbar() {
  const [now, setNow] = useState(new Date());

  // Live clock — tick every second.
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const timeStr = now.toLocaleTimeString('en-US', { hour12: false });
  const dateStr = now.toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <header className="cg-navbar">
      <div className="cg-navbar-brand">
        <span className="cg-logo-mark">◧</span>
        <div className="cg-brand-text">
          <h1 className="cg-title">ChronosGrid Financial Operations</h1>
          <span className="cg-subtitle">Global Settlement &amp; Risk Monitoring</span>
        </div>
      </div>
      <div className="cg-navbar-right">
        <div className="cg-status-pill">
          <span className="cg-status-dot" /> LIVE
        </div>
        <div className="cg-clock">
          <span className="cg-clock-time">{timeStr}</span>
          <span className="cg-clock-date">{dateStr} UTC</span>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
