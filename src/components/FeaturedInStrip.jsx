import React from 'react';
import { data } from '../utils/data';

export const FeaturedInStrip = () => {
  return (
    <section className="px-5 sm:px-8 py-8 max-w-6xl mx-auto">
      <p className="eyebrow text-xs mb-5 text-center sm:text-left">as featured in</p>
      <div className="flex flex-wrap justify-center sm:justify-start gap-x-10 gap-y-3">
        {data.featuredIn.map((name) => (
          <span key={name} className="font-display text-sm sm:text-base tracking-wide text-ink-500">
            {name}
          </span>
        ))}
      </div>
    </section>
  );
};
