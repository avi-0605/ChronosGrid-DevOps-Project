import React from 'react';
import Spinner from './Spinner';

const Button = ({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  icon: Icon = null,
  className = '',
  ...props
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`btn btn-${variant} btn-${size} ${className}`}
      {...props}
    >
      {loading ? (
        <Spinner size="sm" light={variant !== 'outline'} />
      ) : (
        <>
          {Icon && <Icon className="btn-icon" size={16} />}
          {children}
        </>
      )}
    </button>
  );
};

export default Button;
