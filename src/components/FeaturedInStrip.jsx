import React from 'react';

/**
 * FeaturedIn strip — logos of publications, communities, and hackathons
 * where Josephine's work has been featured or recognised.
 */
const FEATURED = [
  { name: 'DEV.TO',        icon: '⬛' },
  { name: 'Hashnode',      icon: '🔵' },
  { name: 'freeCodeCamp',  icon: '🏕️' },
  { name: 'GitHub',        icon: '🐙' },
  { name: 'GOkpara Hackathon', icon: '🏆' },
  { name: 'ESUT',          icon: '🎓' },
];

export const FeaturedInStrip = () => {
  return (
    <section className="px-5 sm:px-8 py-8 max-w-6xl mx-auto">
      <p className="eyebrow text-xs mb-5 text-center sm:text-left">as featured in</p>
      <div className="flex flex-wrap justify-center sm:justify-start gap-x-8 gap-y-3 items-center">
        {FEATURED.map(({ name, icon }) => (
          <span
            key={name}
            className="flex items-center gap-2 font-display text-sm sm:text-base tracking-wide text-ink-500 hover:text-accent transition-colors duration-200 cursor-default"
          >
            <span className="text-base leading-none" aria-hidden="true">{icon}</span>
            {name}
          </span>
        ))}
      </div>
    </section>
  );
};
