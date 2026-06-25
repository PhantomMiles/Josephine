import React from 'react';
import { useReveal } from '../hooks/useReveal';

const PILLARS = [
  {
    title: 'Full-Stack Development',
    body: 'Comfortable end-to-end across React, Next.js, and Node — from database schema to the pixel that ships.',
    tags: ['React.js', 'Node.js', 'PostgreSQL'],
  },
  {
    title: 'Frontend Engineering',
    body: 'Passionate about UI and interaction detail, with Tailwind and component architecture as daily tools.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    title: 'Applied Data & AI',
    body: 'Pursuing an MBA in Data Science for Economics, bringing analytical rigor into product decisions.',
    tags: ['Prisma ORM', 'Git'],
  },
];

const Pillar = ({ pillar, index }) => {
  const [ref, isVisible] = useReveal(0.1, "0px");
  return (
    <div
      ref={ref}
      className={`border-t hairline pt-6 transition-all duration-700
        ${isVisible ? 'animate-fade-up opacity-100' : 'opacity-0 translate-y-6'}
      `}
    >
      <span className="eyebrow text-xs">{String(index + 1).padStart(2, '0')}</span>
      <h3 className="font-display text-xl sm:text-2xl text-ink-100 mt-3">{pillar.title}</h3>
      <p className="text-ink-400 mt-3 leading-relaxed text-sm sm:text-base">{pillar.body}</p>
      <div className="flex flex-wrap gap-2 mt-4">
        {pillar.tags.map((tag) => (
          <span key={tag} className="text-xs font-mono text-ink-400 border hairline rounded px-2 py-1">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export const ExpertiseSection = () => {
  return (
    <section id="expertise" className="px-5 sm:px-8 py-16 sm:py-20 max-w-6xl mx-auto">
      <p className="eyebrow text-xs mb-3">expertise</p>
      <h2 className="font-display text-3xl sm:text-4xl text-ink-100 mb-10 sm:mb-12">My expertise</h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6">
        {PILLARS.map((pillar, i) => (
          <Pillar key={pillar.title} pillar={pillar} index={i} />
        ))}
      </div>
    </section>
  );
};
