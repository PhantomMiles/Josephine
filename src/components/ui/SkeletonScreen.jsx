import React from 'react';

export const SkeletonCard = () => {
  return (
    <div
      className="glass-panel hud-frame hud-frame-active rounded-2xl p-6 h-[240px] flex flex-col justify-between"
      role="status"
      aria-label="Loading project data"
    >
      <div className="space-y-3 skeleton-shimmer">
        <div className="h-6 w-2/3 bg-space-700/80 rounded-lg" />
        <div className="space-y-2">
          <div className="h-4 w-full bg-space-700/50 rounded" />
          <div className="h-4 w-5/6 bg-space-700/50 rounded" />
        </div>
      </div>
      <div className="space-y-3">
        <div className="hud-label text-[10px] text-hud-cyan/40">DECODING_STACK</div>
        <div className="flex gap-2 skeleton-shimmer">
          <div className="h-6 w-16 bg-space-700/80 rounded-full" />
          <div className="h-6 w-16 bg-space-700/80 rounded-full" />
        </div>
      </div>
    </div>
  );
};
