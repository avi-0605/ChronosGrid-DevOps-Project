import React from 'react';
import Spinner from './Spinner';

const TableRow = React.memo(({ row, headers, onRowClick, rowIndex }) => {
  return (
    <tr
      onClick={onRowClick ? () => onRowClick(row) : null}
      style={{ cursor: onRowClick ? 'pointer' : 'default' }}
    >
      {headers.map((h, colIndex) => {
        const val = row[h.key];
        return (
          <td key={h.key || colIndex} style={h.style || {}}>
            {h.render ? h.render(val, row) : val}
          </td>
        );
      })}
    </tr>
  );
});

const Table = ({
  headers = [],
  data = [],
  loading = false,
  emptyMessage = 'No records found.',
  onRowClick = null,
  className = '',
}) => {
  return (
    <div className={`table-container ${className}`}>
      <table className="table">
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th key={h.key || i} style={h.style || {}}>
                {h.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={headers.length} style={{ textAlign: 'center', padding: '32px' }}>
                <Spinner size="md" />
              </td>
            </tr>
          ) : data.length === 0 ? (
            <tr>
              <td colSpan={headers.length} style={{ textAlign: 'center', padding: '32px', color: 'var(--text-secondary)' }}>
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row, rowIndex) => (
              <TableRow
                key={row.id || rowIndex}
                row={row}
                headers={headers}
                onRowClick={onRowClick}
                rowIndex={rowIndex}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
export { TableRow };
