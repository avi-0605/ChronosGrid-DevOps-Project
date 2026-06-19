import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiPlus, FiFilter, FiDownload } from 'react-icons/fi';
import { useChronosGrid } from '../hooks/useRealtime';
import Table from '../components/UI/Table';
import Badge from '../components/UI/Badge';
import Button from '../components/UI/Button';
import Modal from '../components/UI/Modal';
import { SkeletonTable } from '../components/UI/SkeletonLoader';

const REGIONS = ['North America', 'Europe', 'Asia-Pacific', 'Emerging'];
const CURRENCIES = ['INR', 'USD', 'EUR', 'GBP', 'JPY', 'CHF', 'AUD', 'SGD'];

const Transactions = () => {
  const {
    transactions,
    searchQuery,
    setSearchQuery,
    createTransaction
  } = useChronosGrid();

  // Shimmer loading state
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const [searchParams, setSearchParams] = useSearchParams();

  // Filters state
  const [statusFilter, setStatusFilter] = useState('All');
  const [currencyFilter, setCurrencyFilter] = useState('All');

  // Modal states
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [selectedTx, setSelectedTx] = useState(null);

  // Form state
  const [formAmount, setFormAmount] = useState('');
  const [formCurrency, setFormCurrency] = useState('INR');
  const [formSource, setFormSource] = useState('');
  const [formDest, setFormDest] = useState('');
  const [formRegion, setFormRegion] = useState('Asia-Pacific');
  const [formError, setFormError] = useState('');

  // Check query params to open modal
  useEffect(() => {
    if (searchParams.get('create') === 'true') {
      setIsCreateOpen(true);
      // Remove query param so it doesn't reopen on refresh
      searchParams.delete('create');
      setSearchParams(searchParams);
    }
  }, [searchParams, setSearchParams]);

  // Handle manual creation submit
  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');

    const amt = parseFloat(formAmount);
    if (isNaN(amt) || amt <= 0) {
      setFormError('Amount must be a number greater than 0.');
      return;
    }
    if (!formSource.trim()) {
      setFormError('Source bank name is required.');
      return;
    }
    if (!formDest.trim()) {
      setFormError('Destination bank name is required.');
      return;
    }

    createTransaction({
      amount: amt,
      currency: formCurrency,
      sourceBank: formSource.trim(),
      destinationBank: formDest.trim(),
      region: formRegion
    });

    // Reset and close
    setFormAmount('');
    setFormSource('');
    setFormDest('');
    setIsCreateOpen(false);
  };

  // Row click opens detail modal
  const handleRowClick = (row) => {
    setSelectedTx(row);
    setIsDetailOpen(true);
  };

  // Filter transactions logic
  const filteredTxs = transactions.filter((tx) => {
    // Search query matches ID, source, dest, or region
    const matchesSearch =
      tx.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.sourceBank.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.destinationBank.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.region.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'All' || tx.status === statusFilter;
    const matchesCurrency = currencyFilter === 'All' || tx.currency === currencyFilter;

    return matchesSearch && matchesStatus && matchesCurrency;
  });

  const tableHeaders = [
    {
      key: 'id',
      label: 'TXN REFERENCE',
      render: (val) => <span className="mono font-semibold" style={{ color: 'var(--accent2)' }}>{val}</span>
    },
    {
      key: 'amount',
      label: 'SETTLEMENT AMOUNT',
      render: (val, row) => (
        <span className="mono font-bold">
          {new Intl.NumberFormat('en-IN', { style: 'currency', currency: row.currency }).format(val)}
        </span>
      )
    },
    {
      key: 'sourceBank',
      label: 'SOURCE INST.',
      render: (val) => <span className="font-semibold">{val}</span>
    },
    {
      key: 'destinationBank',
      label: 'BENEFICIARY INST.',
      render: (val) => <span className="font-semibold">{val}</span>
    },
    {
      key: 'region',
      label: 'CORRIDOR',
      render: (val) => <span className="text-secondary">{val}</span>
    },
    {
      key: 'timestamp',
      label: 'TIMESTAMP',
      render: (val) => (
        <span className="mono text-secondary">
          {new Date(val).toLocaleTimeString()} {new Date(val).toLocaleDateString()}
        </span>
      )
    },
    {
      key: 'status',
      label: 'STATUS',
      render: (val) => <Badge status={val}>{val}</Badge>
    }
  ];

  return (
    <div className="transactions-page flex flex-column gap-6">
      {/* Page Header */}
      <div className="flex justify-between align-center">
        <div>
          <h1 style={{ marginBottom: '4px' }}>Settlements Ledger</h1>
          <p>Historical audit trails and manual clearing operations panel.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" icon={FiDownload}>
            Export CSV
          </Button>
          <Button
            variant="primary"
            icon={FiPlus}
            onClick={() => setIsCreateOpen(true)}
          >
            New Settlement
          </Button>
        </div>
      </div>

      {/* Filter Control Bar */}
      <div className="card flex justify-between align-center wrap gap-4" style={{ padding: '16px 24px' }}>
        <div className="flex align-center gap-4 wrap">
          <div className="flex align-center gap-2">
            <FiFilter size={16} className="text-secondary" />
            <span className="font-semibold text-secondary" style={{ fontSize: '13px' }}>Filters:</span>
          </div>
          
          <div className="flex align-center gap-2">
            <label className="text-small text-secondary" style={{ fontWeight: 600 }}>Status</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="form-control"
              style={{ width: '120px', height: '32px', padding: '0 8px', fontSize: '12.5px' }}
            >
              <option value="All">All Statuses</option>
              <option value="Settled">Settled</option>
              <option value="Pending">Pending</option>
              <option value="Failed">Failed</option>
            </select>
          </div>

          <div className="flex align-center gap-2">
            <label className="text-small text-secondary" style={{ fontWeight: 600 }}>Currency</label>
            <select
              value={currencyFilter}
              onChange={(e) => setCurrencyFilter(e.target.value)}
              className="form-control"
              style={{ width: '120px', height: '32px', padding: '0 8px', fontSize: '12.5px' }}
            >
              <option value="All">All Currencies</option>
              {CURRENCIES.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        <span className="mono text-muted text-small">
          Showing {filteredTxs.length} of {transactions.length} operations
        </span>
      </div>

      {/* Main Table / Shimmer Loading / Empty State */}
      {isLoading ? (
        <SkeletonTable rows={10} cols={7} />
      ) : filteredTxs.length === 0 ? (
        <div className="card flex flex-column align-center justify-center gap-3 animate-fade-in" style={{ padding: '64px 32px', textAlign: 'center', backgroundColor: 'white' }}>
          <div style={{ fontSize: '40px' }}>🔍</div>
          <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)' }}>No Transactions Match Filters</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '13.5px', maxWidth: '360px' }}>
            We couldn't find any transaction reference logs matching status "{statusFilter}", currency "{currencyFilter}", or search terms.
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setStatusFilter('All');
              setCurrencyFilter('All');
              setSearchQuery('');
            }}
          >
            Reset Filters
          </Button>
        </div>
      ) : (
        <Table
          headers={tableHeaders}
          data={filteredTxs}
          onRowClick={handleRowClick}
          emptyMessage="No ledger logs matching search criteria."
        />
      )}

      {/* New Transaction Modal */}
      <Modal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        title="Initialize New Settlement"
      >
        <form onSubmit={handleSubmit} className="flex flex-column gap-4">
          {formError && (
            <div className="badge badge-danger" style={{ width: '100%', padding: '8px 12px', fontSize: '12px' }}>
              {formError}
            </div>
          )}

          <div className="form-group">
            <label>Settlement Amount</label>
            <div className="flex align-center gap-2" style={{ position: 'relative' }}>
              <input
                type="number"
                step="0.01"
                placeholder="100,000.00"
                value={formAmount}
                onChange={(e) => setFormAmount(e.target.value)}
                className="form-control"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="form-group">
              <label>Currency</label>
              <select
                value={formCurrency}
                onChange={(e) => setFormCurrency(e.target.value)}
                className="form-control"
              >
                {CURRENCIES.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Corridor / Region</label>
              <select
                value={formRegion}
                onChange={(e) => setFormRegion(e.target.value)}
                className="form-control"
              >
                {REGIONS.map(r => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Originating Clearing Institution (Source)</label>
            <input
              type="text"
              placeholder="e.g. JPMorgan Chase"
              value={formSource}
              onChange={(e) => setFormSource(e.target.value)}
              className="form-control"
              required
            />
          </div>

          <div className="form-group">
            <label>Receiving Settlement Institution (Destination)</label>
            <input
              type="text"
              placeholder="e.g. Deutsche Bank"
              value={formDest}
              onChange={(e) => setFormDest(e.target.value)}
              className="form-control"
              required
            />
          </div>

          <div className="flex justify-end gap-3" style={{ marginTop: '12px', borderTop: '1px solid var(--border)', paddingTop: '16px' }}>
            <Button variant="outline" onClick={() => setIsCreateOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Submit Clearing
            </Button>
          </div>
        </form>
      </Modal>

      {/* Transaction Detail Modal */}
      <Modal
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        title="Settlement Audit Log Summary"
      >
        {selectedTx && (
          <div className="flex flex-column gap-4">
            <div className="flex justify-between align-center" style={{ backgroundColor: 'var(--background)', padding: '12px 16px', borderRadius: '6px' }}>
              <div>
                <span className="text-secondary text-small">Reference ID</span>
                <div className="mono font-semibold" style={{ fontSize: '15px', color: 'var(--accent2)' }}>{selectedTx.id}</div>
              </div>
              <Badge status={selectedTx.status}>{selectedTx.status}</Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-secondary text-small">Settlement Value</span>
                <div className="mono font-bold" style={{ fontSize: '18px' }}>
                  {new Intl.NumberFormat('en-IN', { style: 'currency', currency: selectedTx.currency }).format(selectedTx.amount)}
                </div>
              </div>
              <div>
                <span className="text-secondary text-small">Corridor Corridor</span>
                <div className="font-semibold" style={{ fontSize: '14px' }}>{selectedTx.region}</div>
              </div>
            </div>

            <hr style={{ border: 'none', borderBottom: '1px solid var(--border)' }} />

            <div className="flex flex-column gap-2">
              <div className="flex justify-between">
                <span className="text-secondary text-small">Origin Bank (Source):</span>
                <span className="font-semibold">{selectedTx.sourceBank}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary text-small">Beneficiary Bank (Dest):</span>
                <span className="font-semibold">{selectedTx.destinationBank}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary text-small">Timestamp:</span>
                <span className="mono text-secondary">
                  {new Date(selectedTx.timestamp).toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary text-small">Audit Signature:</span>
                <span className="mono text-secondary">SHA256-{selectedTx.id.toLowerCase()}-audit</span>
              </div>
            </div>

            <div className="flex justify-end" style={{ marginTop: '16px', borderTop: '1px solid var(--border)', paddingTop: '16px' }}>
              <Button variant="primary" onClick={() => setIsDetailOpen(false)}>
                Done
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Transactions;
