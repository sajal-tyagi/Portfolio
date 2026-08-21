import React from 'react';

export default function MetricCard({ label, value, subtext, highlight = false }) {
  return (
    <div 
      style={{
        padding: '1.1rem 1.25rem',
        borderRadius: 'var(--radius-md)',
        background: highlight ? 'var(--primary-light)' : 'var(--bg-subtle)',
        border: highlight ? '1px solid var(--primary-border)' : '1px solid var(--border-light)',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.25rem'
      }}
    >
      <div 
        style={{ 
          fontSize: '0.78rem', 
          fontWeight: 600, 
          textTransform: 'uppercase', 
          letterSpacing: '0.04em',
          color: highlight ? 'var(--primary)' : 'var(--text-muted)'
        }}
      >
        {label}
      </div>
      <div 
        style={{ 
          fontSize: '1.25rem', 
          fontWeight: 800, 
          fontFamily: 'var(--font-heading)',
          color: highlight ? 'var(--primary-hover)' : 'var(--text-main)'
        }}
      >
        {value}
      </div>
      {subtext && (
        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          {subtext}
        </div>
      )}
    </div>
  );
}
