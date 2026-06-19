import React from 'react';
import { useChronosGrid } from '../../hooks/useRealtime';
import { FiCheckCircle, FiAlertTriangle, FiXCircle, FiInfo, FiX } from 'react-icons/fi';

const ToastContainer = () => {
  const { toasts, removeToast } = useChronosGrid();

  const getIcon = (type) => {
    switch (type) {
      case 'success':
        return <FiCheckCircle size={18} style={{ color: 'var(--success)', flexShrink: 0 }} />;
      case 'warning':
        return <FiAlertTriangle size={18} style={{ color: 'var(--warning)', flexShrink: 0 }} />;
      case 'error':
        return <FiXCircle size={18} style={{ color: 'var(--danger)', flexShrink: 0 }} />;
      case 'info':
      default:
        return <FiInfo size={18} style={{ color: 'var(--info)', flexShrink: 0 }} />;
    }
  };

  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast-item toast-${toast.type}`}>
          <div className="flex-grow flex align-center gap-3">
            {getIcon(toast.type)}
            <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-primary)', lineHeight: '1.4' }}>
              {toast.message}
            </span>
          </div>
          <button
            onClick={() => removeToast(toast.id)}
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text-muted)',
              display: 'flex',
              alignItems: 'center',
              padding: '2px',
              marginLeft: '12px'
            }}
          >
            <FiX size={14} />
          </button>
        </div>
      ))}
    </div>
  );
};

export default ToastContainer;
