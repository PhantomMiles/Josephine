import React, { useEffect, useState } from 'react';

const BOOT_LINES = [
  'INIT // PORTFOLIO_KERNEL v2.6',
  'MOUNTING ASSET STREAMS...',
  'AUTH NODE: JOSEPHINE_ELONYE — VERIFIED',
  'SYSTEMS NOMINAL',
];

export const BootSequence = ({ onComplete }) => {
  const [lineIndex, setLineIndex] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (lineIndex < BOOT_LINES.length - 1) {
      const t = setTimeout(() => setLineIndex((i) => i + 1), 320);
      return () => clearTimeout(t);
    }
    const exitTimer = setTimeout(() => setExiting(true), 500);
    const doneTimer = setTimeout(() => onComplete?.(), 900);
    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [lineIndex, onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[10000] bg-space-950 flex items-center justify-center transition-opacity duration-500 ${
        exiting ? 'opacity-0' : 'opacity-100'
      }`}
      aria-hidden="true"
    >
      <div className="absolute inset-0 hud-scan-overlay" />
      <div className="font-mono text-xs sm:text-sm text-hud-cyan/80 space-y-2 px-6">
        {BOOT_LINES.slice(0, lineIndex + 1).map((line, i) => (
          <p key={i} className={i === lineIndex ? 'hud-caret' : 'opacity-50'}>
            {'>'} {line}
          </p>
        ))}
      </div>
    </div>
  );
};
