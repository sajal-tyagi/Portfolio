import React from 'react';

export default function Badge({ children, variant = 'default', className = '' }) {
  const variantClass = {
    default: 'badge',
    primary: 'badge badge-primary',
    teal: 'badge badge-teal',
    amber: 'badge badge-amber',
    dark: 'badge badge-dark',
  }[variant] || 'badge';

  return (
    <span className={`${variantClass} ${className}`}>
      {children}
    </span>
  );
}
