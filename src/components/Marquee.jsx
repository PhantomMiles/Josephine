import React from 'react';

const ITEM = 'JOSEPHINE ELONYE';
const REPEAT = 8;

export const Marquee = () => {
  const items = Array.from({ length: REPEAT }).map((_, i) => (
    <span key={i} className="flex items-center shrink-0">
      <span className="font-display text-2xl sm:text-3xl px-6 text-ink-100/90">{ITEM}</span>
      <span className="text-accent text-xl">✦</span>
    </span>
  ));

  return (
    <div className="border-y hairline overflow-hidden bg-space-900/60 py-3" aria-hidden="true">
      <div className="marquee-track">
        {items}
        {items}
      </div>
    </div>
  );
};
