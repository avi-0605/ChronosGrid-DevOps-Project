import React from 'react';

const Badge = React.memo(({ children, status = 'success', className = '' }) => {
  // Map commonly used keywords to the design system badge variants
  const getVariant = (val) => {
    const s = String(val).toLowerCase();
    if (s === 'admin' || s === 'purple') {
      return 'purple';
    }
    if (s === 'viewer' || s === 'gray' || s === 'neutral') {
      return 'neutral';
    }
    if (s === 'operator' || s === 'blue') {
      return 'info';
    }
    if (s === 'settled' || s === 'up' || s === 'healthy' || s === 'optimal' || s === 'success') {
      return 'success';
    }
    if (s === 'pending' || s === 'warning' || s === 'degraded' || s === 'medium') {
      return 'warning';
    }
    if (s === 'failed' || s === 'down' || s === 'critical' || s === 'high' || s === 'danger') {
      return 'danger';
    }
    return 'info'; // default fallback for 'low', 'info', etc.
  };

  const variant = getVariant(status);

  return (
    <span className={`badge badge-${variant} ${className}`}>
      {children}
    </span>
  );
});

export default Badge;
