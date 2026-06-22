import React from 'react';

export const ProgressIndicator = ({ active }) => {
  if (!active) return null;
  return (
    <div className="fixed top-0 left-0 right-0 z-[9999]" role="status" aria-live="polite">
      <div className="h-[3px] bg-space-950 overflow-hidden relative">
        <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-hud-cyan to-hud-violet animate-indeterminate" />
      </div>
      <div className="absolute top-1.5 right-4 hud-label text-[10px] text-hud-cyan/70 bg-space-950/80 px-2 py-0.5 rounded-sm border border-hud-cyan/20">
        SYNCING<span className="hud-caret" />
      </div>
    </div>
  );
};
