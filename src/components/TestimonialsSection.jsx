import React from 'react';
import { data } from '../utils/data';
import { useReveal } from '../hooks/useReveal';

const TestimonialCard = ({ t, index }) => {
  const [ref, isVisible] = useReveal(0.1, "0px");
  return (
    <div
      ref={ref}
      className={`reveal border hairline rounded-xl p-6 sm:p-7 transition-all duration-700
        ${isVisible ? 'animate-fade-up opacity-100' : 'opacity-0 translate-y-6'}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <i className="fa-solid fa-quote-left text-accent/40 text-xl" aria-hidden="true" />
      <p className="text-ink-100 mt-4 leading-relaxed text-[15px] sm:text-base">{t.quote}</p>
      <div className="mt-5 pt-4 border-t hairline">
        <p className="text-sm font-medium text-ink-100">{t.name}</p>
        <p className="eyebrow text-xs mt-0.5">{t.role}</p>
      </div>
    </div>
  );
};

export const TestimonialsSection = () => {
  return (
    <section className="px-5 sm:px-8 py-16 sm:py-20 max-w-6xl mx-auto">
      <p className="eyebrow text-xs mb-3">what people say</p>
      <h2 className="font-display text-3xl sm:text-4xl text-ink-100 mb-10 sm:mb-12">Kind words</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
        {data.testimonials.map((t, i) => (
          <TestimonialCard key={t.name + i} t={t} index={i} />
        ))}
      </div>
    </section>
  );
};
