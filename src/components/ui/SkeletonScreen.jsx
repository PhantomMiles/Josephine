import React from 'react';

export const SkeletonCard = () => {
  return (
    <div className="glass-panel p-6 rounded-2xl relative overflow-hidden h-[240px] flex flex-col justify-between">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-shimmer" />
      <div className="space-y-3">
        <div className="h-6 w-2/3 bg-space-700 rounded-lg" />
        <div className="space-y-2">
          <div className="h-4 w-full bg-space-700/60 rounded" />
          <div className="h-4 w-5/6 bg-space-700/60 rounded" />
        </div>
      </div>
      <div className="flex gap-2 pt-4">
        <div className="h-6 w-16 bg-space-700 rounded-full" />
        <div className="h-6 w-16 bg-space-700 rounded-full" />
      </div>
    </div>
  );
};