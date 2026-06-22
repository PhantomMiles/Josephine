import React from 'react';

export const NeumorphicButton = ({ variant = 'flat', children, className = '', ...props }) => {
  return (
    <button
      className={`relative min-h-[44px] px-5 sm:px-6 py-3 rounded-xl font-medium tracking-wide transition-all duration-200 active:scale-[0.97] overflow-hidden group flex items-center
        ${variant === 'flat'
          ? 'shadow-neu-flat bg-space-900 text-slate-200 hover:text-white'
          : 'shadow-neu-inset bg-space-950 text-hud-cyan'}
        ${className}`}
      {...props}
    >
      <span className="relative z-10 inline-flex items-center gap-2 mx-auto">{children}</span>
      <span className="absolute inset-0 bg-hud-cyan/0 group-hover:bg-hud-cyan/5 transition-colors duration-300" />
    </button>
  );
};
