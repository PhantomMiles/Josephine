import React from 'react';

export const ProgressIndicator = ({ active }) => {
  if (!active) return null;
  return (
    <div className="fixed top-0 left-0 right-0 h-[3px] bg-space-950 z-[9999] overflow-hidden">
      <div className="w-full h-full bg-gradient-to-r from-nebula-cyan via-nebula-purple to-nebula-magenta animate-indeterminate origin-left" />
    </div>
  );
};