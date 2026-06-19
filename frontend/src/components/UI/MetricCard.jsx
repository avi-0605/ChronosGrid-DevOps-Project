import React, { useState, useEffect, useRef } from 'react';
import { FiTrendingUp, FiTrendingDown } from 'react-icons/fi';

const MetricCard = React.memo(({
  title,
  value,
  change,
  isPositive = true,
  subtitle,
  icon: Icon,
  className = '',
}) => {
  const [pulse, setPulse] = useState(false);
  const prevValue = useRef(value);

  useEffect(() => {
    if (prevValue.current !== value) {
      setPulse(true);
      const timer = setTimeout(() => setPulse(false), 600);
      prevValue.current = value;
      return () => clearTimeout(timer);
    }
  }, [value]);

  return (
    <div className={`card metric-card flex flex-column justify-between ${className}`}>
      <div className="flex justify-between align-center">
        <span className="metric-card-title">{title}</span>
        {Icon && (
          <div className="metric-card-icon-container">
            <Icon size={18} className="metric-card-icon" />
          </div>
        )}
      </div>
      
      <div className="metric-card-value-container">
        <div className={`metric-card-value mono ${pulse ? 'pulse-flash' : ''}`}>{value}</div>
      </div>

      <div className="flex align-center gap-2">
        {change !== undefined && (
          <span className={`metric-card-trend flex align-center gap-1 ${isPositive ? 'trend-up' : 'trend-down'}`}>
            {isPositive ? <FiTrendingUp size={14} /> : <FiTrendingDown size={14} />}
            {change}%
          </span>
        )}
        <span className="metric-card-subtitle">{subtitle}</span>
      </div>
    </div>
  );
});

export default MetricCard;
