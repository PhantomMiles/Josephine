import React from 'react';
import { useReveal } from '../hooks/useReveal';

export const PullQuote = ({ quote, attribution }) => {
  const [ref, isVisible] = useReveal(0.1, "0px");
  return (
    <section className="px-5 sm:px-8 py-14 sm:py-20 max-w-4xl mx-auto">
      <blockquote ref={ref} className={`reveal border-l-2 border-accent pl-6 sm:pl-8 transition-all duration-700
        ${isVisible ? 'animate-fade-up opacity-100' : 'opacity-0 translate-y-6'}
      `}>
        <p className="font-display italic text-xl sm:text-3xl text-ink-100 leading-snug">
          "{quote}"
        </p>
        {attribution && (
          <footer className="eyebrow text-xs mt-4">{attribution}</footer>
        )}
      </blockquote>
    </section>
  );
};
