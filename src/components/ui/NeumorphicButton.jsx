import React from 'react';

export const NeumorphicButton = ({ variant = 'flat', children, className = '', ...props }) => {
  return (
    <button 
      className={`px-6 py-3 rounded-xl font-medium tracking-wide transition-all duration-200 active:scale-[0.98]
        ${variant === 'flat' ? 'shadow-neumorphic-flat bg-space-900 text-slate-200 hover:text-white' : 'shadow-neumorphic-inset bg-space-950 text-nebula-cyan'}
        ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};