import React from 'react';

function statusClass(status) {
  switch (status) {
    case 'Settled':
      return 'badge-settled';
    case 'Pending':
      return 'badge-pending';
    case 'Failed':
      return 'badge-failed';
    default:
      return '';
  }
}

function formatAmount(amount) {
  return Number(amount).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  });
}

function formatTime(ts) {
  const d = new Date(ts);
  if (Number.isNaN(d.getTime())) return ts;
  return d.toLocaleString('en-US', { hour12: false });
}

function TransactionTable({ transactions }) {
  return (
    <div className="cg-panel cg-panel-wide">
      <div className="cg-panel-header">
        <h2>Recent Transactions</h2>
        <span className="cg-panel-tag">{transactions ? transactions.length : 0} records</span>
      </div>
      <div className="cg-table-wrap">
        <table className="cg-table">
          <thead>
            <tr>
              <th>Transaction ID</th>
              <th className="cg-num">Amount</th>
              <th>Status</th>
              <th>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {transactions && transactions.length > 0 ? (
              transactions.map((tx) => (
                <tr key={tx.id}>
                  <td className="cg-mono">{tx.id}</td>
                  <td className="cg-num cg-mono">{formatAmount(tx.amount)}</td>
                  <td>
                    <span className={`cg-badge ${statusClass(tx.status)}`}>{tx.status}</span>
                  </td>
                  <td className="cg-muted">{formatTime(tx.timestamp)}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="cg-empty">No transactions available</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TransactionTable;
