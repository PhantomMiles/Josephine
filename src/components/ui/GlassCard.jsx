import React from 'react';

export const GlassCard = ({ children, className = "" }) => {
  return (
    <div
      className={`glass-panel glass-glow hud-frame p-5 sm:p-6 rounded-2xl transition-all duration-300 hover:translate-y-[-4px] hover:border-hud-cyan/30 ${className}`}
    >
      {children}
    </div>
  );
};
