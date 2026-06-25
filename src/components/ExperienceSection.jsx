import React from 'react';
import { data } from '../utils/data';
import { useReveal } from '../hooks/useReveal';

const TimelineRow = ({ title, org, meta, status, index }) => {
  // Correctly destructure both the ref and the visibility state from the hook
  const [ref, isVisible] = useReveal(0.1, "0px");

  return (
    <div
      ref={ref}
      // Added transition support and conditional visibility/animation classes
      className={`grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-2 sm:gap-6 py-6 border-t hairline first:border-t-0 transition-all duration-700
        ${isVisible ? 'animate-fade-up opacity-100' : 'opacity-0 translate-y-6'}
      `}
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      <div>
        <h3 className="font-display text-lg sm:text-xl text-ink-100">{title}</h3>
        <p className="text-sm text-ink-400 mt-1">{org}</p>
      </div>
      <div className="flex items-start sm:items-center sm:justify-end">
        <span className="text-xs font-mono text-accent border border-accent/20 bg-accent/[0.06] rounded px-2.5 py-1">
          {status}
        </span>
      </div>
      {meta && <p className="text-xs text-ink-500 sm:col-span-2">{meta}</p>}
    </div>
  );
};

export const ExperienceSection = () => {
  const rows = [
    ...data.degrees.map((d) => ({
      title: d.credential,
      org: d.institution,
      status: d.status,
    })),
    ...data.hackathons.map((h) => ({
      title: h.name,
      org: h.role,
      status: h.timeline,
    })),
  ];

  return (
    <section id="experience" className="px-5 sm:px-8 py-16 sm:py-20 max-w-4xl mx-auto">
      <p className="eyebrow text-xs mb-3">experience</p>
      <h2 className="font-display text-3xl sm:text-4xl text-ink-100 mb-8 sm:mb-10">Education & experience</h2>

      <div>
        {rows.map((row, i) => (
          <TimelineRow key={row.title} {...row} index={i} />
        ))}
      </div>
    </section>
  );
};
