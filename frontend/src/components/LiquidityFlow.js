import React from 'react';

function barClass(percent) {
  if (percent >= 80) return 'liq-high';
  if (percent >= 60) return 'liq-mid';
  return 'liq-low';
}

function LiquidityFlow({ markets }) {
  return (
    <div className="cg-panel">
      <div className="cg-panel-header">
        <h2>Liquidity Flow</h2>
        <span className="cg-panel-tag">Real-time</span>
      </div>
      <div className="cg-liquidity-list">
        {markets && markets.map((m) => (
          <div key={m.market} className="cg-liquidity-row">
            <div className="cg-liquidity-meta">
              <span className="cg-liquidity-name">{m.market}</span>
              <span className="cg-liquidity-pct">{m.percent}%</span>
            </div>
            <div className="cg-progress-track">
              <div
                className={`cg-progress-fill ${barClass(m.percent)}`}
                style={{ width: `${m.percent}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LiquidityFlow;
