import React from 'react';

const Spinner = ({ size = 'md', light = false, className = '' }) => {
  return (
    <span
      className={`spinner spinner-${size} ${
        light ? 'spinner-light' : 'spinner-dark'
      } ${className}`}
      role="status"
      aria-label="loading"
    />
  );
};

export default Spinner;
