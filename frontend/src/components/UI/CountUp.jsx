import React, { useState, useEffect, useRef } from 'react';

const CountUp = ({ to, duration = 1000, decimals = 0, prefix = '', suffix = '' }) => {
  const [value, setValue] = useState(to);
  const prevTo = useRef(to);

  useEffect(() => {
    let startTimestamp = null;
    const fromVal = prevTo.current;
    const toVal = to;
    prevTo.current = to;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setValue(fromVal + progress * (toVal - fromVal));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [to, duration]);

  const formattedValue = value.toFixed(decimals);
  const parts = formattedValue.split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const displayValue = parts.join('.');

  return <>{prefix}{displayValue}{suffix}</>;
};

export default CountUp;
