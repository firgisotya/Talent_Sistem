import React from 'react';

interface ErrorAlertProps {
  message: string;
  onClose?: () => void;
  type?: 'error' | 'warning' | 'info' | 'success';
}

export const ErrorAlert: React.FC<ErrorAlertProps> = ({ 
  message, 
  onClose,
  type = 'error'
}) => {
  const alertTypes = {
    error: 'danger',
    warning: 'warning', 
    info: 'info',
    success: 'success'
  };

  const alertType = alertTypes[type] || 'danger';

  return (
    <div 
      className={`alert alert-${alertType} d-flex justify-content-between align-items-start`}
      role="alert"
    >
      <div>{message}</div>
      {onClose && (
        <button 
          type="button" 
          className="btn-close" 
          aria-label="Close"
          onClick={onClose}
        ></button>
      )}
    </div>
  );
};