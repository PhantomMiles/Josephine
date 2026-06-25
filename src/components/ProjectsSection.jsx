import React from 'react';
import { SkeletonCard } from './ui/SkeletonScreen';
import { useReveal } from '../hooks/useReveal';

const statusLabel = (s) => ({
  LIVE_NODE: 'Live',
  STABLE: 'Stable',
  IN_PROGRESS: 'In progress',
}[s] || s);

const ProjectCard = ({ project, index }) => {
  const [ref, isVisible] = useReveal(0.1, "0px");
  return (
    <div
      ref={ref}
      className={`reveal group border hairline rounded-xl p-6 flex flex-col justify-between h-full hover:border-accent/30 transition-colors duration-300
        ${isVisible ? 'animate-fade-up opacity-100' : 'opacity-0 translate-y-6'}
      `}
      style={{ transitionDelay: `${(index % 3) * 80}ms` }}
    >
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl text-ink-100">{project.title}</h3>
          <span className="text-[11px] font-mono text-ink-500 border hairline rounded px-2 py-0.5 shrink-0">
            {statusLabel(project.status)}
          </span>
        </div>
        <p className="text-sm text-ink-400 leading-relaxed">{project.desc}</p>
      </div>

      <div className="pt-6 space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span key={tech} className="text-[11px] font-mono text-ink-500 bg-space-800/60 px-2 py-0.5 rounded">
              {tech}
            </span>
          ))}
        </div>
        {project.link !== '#' && (
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent group-hover:gap-2.5 transition-all"
          >
            Show project
            <i className="fa-solid fa-arrow-right text-xs transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
};

export const ProjectsSection = ({ loading, projects, activeFilter, onFilterChange }) => {
  const filters = ['ALL', 'LIVE_NODE', 'STABLE', 'IN_PROGRESS'];

  return (
    <section id="projects" className="px-5 sm:px-8 py-16 sm:py-20 max-w-6xl mx-auto">
      <p className="eyebrow text-xs mb-3">work</p>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10 sm:mb-12">
        <h2 className="font-display text-3xl sm:text-4xl text-ink-100">My work</h2>

        <div className="-mx-5 sm:mx-0 px-5 sm:px-0 overflow-x-auto scrollbar-none">
          <div className="flex gap-2 min-w-max">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => onFilterChange(filter)}
                className={`px-3 py-1.5 rounded-md text-xs font-mono whitespace-nowrap transition-colors
                  ${activeFilter === filter ? 'bg-accent text-space-950' : 'border hairline text-ink-400 hover:text-ink-100'}`}
              >
                {filter === 'ALL' ? 'All' : statusLabel(filter)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
          : projects.map((project, i) => <ProjectCard key={project.title} project={project} index={i} />)}
      </div>
    </section>
  );
};
