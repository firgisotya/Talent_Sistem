import React from 'react';

interface LoadingSpinnerProps {
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ 
  size = 'medium', 
  className = '' 
}) => {
  const sizeClasses = {
    small: 'spinner-border-sm',
    medium: '',
    large: 'spinner-border-lg'
  };

  return (
    <div className={`d-flex justify-content-center align-items-center ${className}`}>
      <div 
        className={`spinner-border ${sizeClasses[size]}`}
        style={{ width: size === 'small' ? '1.5rem' : size === 'large' ? '3rem' : '2rem', 
                 height: size === 'small' ? '1.5rem' : size === 'large' ? '3rem' : '2rem' }}
        role="status"
      >
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );
};