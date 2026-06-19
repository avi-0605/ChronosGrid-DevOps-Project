import React, { useState, useEffect } from 'react';
import { FiCheckCircle, FiPlus, FiCornerDownRight } from 'react-icons/fi';
import { useChronosGrid } from '../hooks/useRealtime';
import Badge from '../components/UI/Badge';
import Button from '../components/UI/Button';
import Chart from '../components/UI/Chart';
import Modal from '../components/UI/Modal';
import { SkeletonLiquidity } from '../components/UI/SkeletonLoader';

const Liquidity = () => {
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const { liquidity } = useChronosGrid();

  // Rebalance modal state
  const [activeMarket, setActiveMarket] = useState(null);
  const [rebalanceAmount, setRebalanceAmount] = useState('');
  const [rebalanceSource, setRebalanceSource] = useState('Global Reserve Vault');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const handleRebalanceSubmit = (e) => {
    e.preventDefault();
    if (!rebalanceAmount || isNaN(parseFloat(rebalanceAmount))) return;

    setIsSubmitting(true);
    setSuccessMsg('');

    // Simulate transfer delay
    setTimeout(() => {
      setIsSubmitting(false);
      const amt = parseFloat(rebalanceAmount);
      
      // Update market balance (we simulate by triggering success banner)
      setSuccessMsg(`Successfully cleared ${new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: activeMarket.currency
      }).format(amt)} rebalance from ${rebalanceSource} to ${activeMarket.market}!`);
      
      // Clear amount
      setRebalanceAmount('');
    }, 1200);
  };

  const getStatusColor = (status) => {
    if (status === 'Optimal') return 'var(--success)';
    if (status === 'Warning') return 'var(--warning)';
    return 'var(--danger)';
  };

  // Convert liquidity data to chart format
  const chartData = liquidity.map(l => ({
    name: l.market.replace(' (INR)', ''),
    'Current Balance (Cr)': parseFloat((l.balance / 10000000).toFixed(1)),
    'Target Floor (Cr)': parseFloat((l.target / 10000000).toFixed(1)),
  }));

  const pieData = liquidity.map(l => ({
    name: l.market.replace(' (INR)', ''),
    value: l.balance,
  }));

  // Format currency helpers
  const formatBalance = (bal, cur) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: cur,
      maximumFractionDigits: 0
    }).format(bal);
  };

  return (
    <div className="liquidity-page flex flex-column gap-6">
      {/* Page Header */}
      <div>
        <h1 style={{ marginBottom: '4px' }}>Reserve Liquidity Panel</h1>
        <p>Real-time cross-market settlement balances, target reserve floors, and rebalancing options.</p>
      </div>

      {isLoading ? (
        <SkeletonLiquidity />
      ) : (
        <>
          {/* Two Column Layout: Charts at the top */}
      <div className="grid grid-cols-2 gap-6">
        <div className="card">
          <h2 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '20px' }}>Liquidity vs Target Reserve Floor</h2>
          <Chart
            type="bar"
            data={chartData}
            xKey="name"
            yKeys={[
              { key: 'Current Balance (Cr)', label: 'Current Balance (Cr ₹)', color: 'var(--accent)' },
              { key: 'Target Floor (Cr)', label: 'Target Floor (Cr ₹)', color: 'var(--text-secondary)' }
            ]}
            height={280}
          />
        </div>

        <div className="card flex flex-column justify-between">
          <h2 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '10px' }}>Reserve Holdings Distribution</h2>
          <Chart
            type="pie"
            data={pieData}
            height={250}
          />
        </div>
      </div>

      {/* Markets Table/Grid */}
      <div className="flex flex-column gap-4">
        <h2 style={{ fontSize: '16px', fontWeight: 600 }}>Regional Settlement Accounts</h2>
        
        <div className="flex flex-column gap-3">
          {liquidity.map((m) => {
            const pct = Math.min(100, m.percent);
            
            return (
              <div key={m.id} className="card flex flex-column gap-3">
                <div className="flex justify-between align-center">
                  <div className="flex align-center gap-3">
                    <h3 style={{ fontSize: '15px', fontWeight: 600 }}>{m.market}</h3>
                    <Badge status={m.status}>{m.status}</Badge>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    icon={FiPlus}
                    onClick={() => {
                      setActiveMarket(m);
                      setSuccessMsg('');
                    }}
                  >
                    Rebalance Reserves
                  </Button>
                </div>

                <div className="grid grid-cols-3 gap-6" style={{ margin: '8px 0' }}>
                  <div>
                    <span className="text-secondary text-small">Settlement Balance</span>
                    <div className="mono font-bold" style={{ fontSize: '16px', color: 'var(--text-primary)' }}>
                      {formatBalance(m.balance, m.currency)}
                    </div>
                  </div>
                  <div>
                    <span className="text-secondary text-small">Reserve Floor Target</span>
                    <div className="mono font-semibold" style={{ fontSize: '15px', color: 'var(--text-secondary)' }}>
                      {formatBalance(m.target, m.currency)}
                    </div>
                  </div>
                  <div>
                    <span className="text-secondary text-small">Buffer Ratio</span>
                    <div className="mono font-bold" style={{ fontSize: '16px', color: getStatusColor(m.status) }}>
                      {pct}%
                    </div>
                  </div>
                </div>

                {/* Progress bar */}
                <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--background)', borderRadius: '4px', overflow: 'hidden', position: 'relative' }}>
                  <div
                    style={{
                      height: '100%',
                      width: `${pct}%`,
                      backgroundColor: getStatusColor(m.status),
                      borderRadius: '4px',
                      transition: 'width 0.5s ease'
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Rebalance Modal */}
      <Modal
        isOpen={activeMarket !== null}
        onClose={() => setActiveMarket(null)}
        title={activeMarket ? `Rebalance Reserve Pool: ${activeMarket.currency}` : 'Reserve Rebalance'}
      >
        {activeMarket && (
          <form onSubmit={handleRebalanceSubmit} className="flex flex-column gap-4">
            {successMsg ? (
              <div className="card flex align-center gap-2" style={{ backgroundColor: '#E6F8F2', border: 'none', padding: '12px 16px' }}>
                <FiCheckCircle size={20} style={{ color: 'var(--success)', flexShrink: 0 }} />
                <p style={{ color: 'var(--text-primary)', fontSize: '13px' }}>{successMsg}</p>
              </div>
            ) : (
              <>
                <div style={{ backgroundColor: 'var(--background)', padding: '12px', borderRadius: '4px', fontSize: '13px' }}>
                  <div className="flex justify-between" style={{ marginBottom: '4px' }}>
                    <span className="text-secondary">Current Balance:</span>
                    <span className="mono font-semibold">{formatBalance(activeMarket.balance, activeMarket.currency)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary">SLA Reserve Target:</span>
                    <span className="mono font-semibold">{formatBalance(activeMarket.target, activeMarket.currency)}</span>
                  </div>
                </div>

                <div className="form-group">
                  <label>Fund Transfer Amount ({activeMarket.currency})</label>
                  <input
                    type="number"
                    placeholder="e.g. 50,000,000"
                    value={rebalanceAmount}
                    onChange={(e) => setRebalanceAmount(e.target.value)}
                    className="form-control"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Source Capital Pool</label>
                  <select
                    value={rebalanceSource}
                    onChange={(e) => setRebalanceSource(e.target.value)}
                    className="form-control"
                  >
                    <option value="Global Reserve Vault">Global Reserve Vault (INR pool)</option>
                    <option value="Transatlantic Buffer Asset Pool">Transatlantic Buffer Asset Pool</option>
                    <option value="APAC Corridor Reserve Fund">APAC Corridor Reserve Fund</option>
                  </select>
                </div>

                <div className="flex align-center gap-2 text-muted" style={{ padding: '0 4px' }}>
                  <FiCornerDownRight size={14} />
                  <span style={{ fontSize: '11.5px' }}>Vault transfer will update ledger balances within 1 working second.</span>
                </div>
              </>
            )}

            <div className="flex justify-end gap-3" style={{ marginTop: '12px', borderTop: '1px solid var(--border)', paddingTop: '16px' }}>
              <Button
                variant="outline"
                onClick={() => setActiveMarket(null)}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              {successMsg ? (
                <Button
                  variant="primary"
                  onClick={() => setActiveMarket(null)}
                >
                  Done
                </Button>
              ) : (
                <Button
                  variant="primary"
                  type="submit"
                  loading={isSubmitting}
                >
                  Clear Transfer
                </Button>
              )}
            </div>
          </form>
        )}
      </Modal>
        </>
      )}
    </div>
  );
};

export default Liquidity;
