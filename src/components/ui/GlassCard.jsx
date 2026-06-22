import React from 'react';

export const GlassCard = ({ children, className = "" }) => {
  return (
    <div className={`glass-panel glass-glow p-6 rounded-2xl transition-all duration-300 hover:translate-y-[-4px] hover:border-white/20 ${className}`}>
      {children}
    </div>
  );
};