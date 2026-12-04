import React from 'react';

export default function GlassCard({ children, className = '', style = {} }) {
  return (
    <div 
      className={`glass-panel ${className}`} 
      style={{ padding: '20px', ...style }}
    >
      {children}
    </div>
  );
}
