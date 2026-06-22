import React from 'react';
import { GlassCard } from './ui/GlassCard';
import { SkeletonCard } from './ui/SkeletonScreen';

export const ProjectsSection = ({ loading, projects, activeFilter, onFilterChange }) => {
  return (
    <section id="projects" className="py-16 sm:py-20 space-y-6 sm:space-y-8">
      <div className="flex flex-col gap-4">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">Featured Vector Platforms</h2>
          <p className="text-sm text-slate-500 hud-label text-[10px] sm:text-[11px] mt-1">RENDERED_NODES // LIVE_ARCHITECTURE</p>
        </div>

        <div className="-mx-4 sm:mx-0 px-4 sm:px-0 overflow-x-auto scrollbar-none">
          <div className="inline-flex p-1.5 rounded-xl bg-space-950 shadow-neu-inset gap-1 min-w-max">
            {['ALL', 'LIVE_NODE', 'STABLE', 'IN_PROGRESS'].map((filter) => (
              <button
                key={filter}
                onClick={() => onFilterChange(filter)}
                className={`px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-medium hud-label whitespace-nowrap transition-all duration-200
                  ${activeFilter === filter ? 'bg-space-800 text-hud-cyan shadow-sm' : 'text-slate-500 hover:text-slate-300'}`}
              >
                {filter.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {loading ? (
          Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
        ) : (
          projects.map((project, index) => (
            <GlassCard key={index} className="flex flex-col justify-between h-full">
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-lg sm:text-xl font-bold text-slate-100">{project.title}</h3>
                  <span className={`text-[9px] sm:text-[10px] font-mono px-2 py-0.5 rounded border tracking-wider shrink-0
                    ${project.status === 'LIVE_NODE' ? 'border-hud-cyan/30 bg-hud-cyan/10 text-hud-cyan' :
                      project.status === 'STABLE' ? 'border-blue-500/30 bg-blue-500/10 text-blue-400' :
                      'border-hud-amber/30 bg-hud-amber/10 text-hud-amber'}`}
                  >
                    {project.status}
                  </span>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">{project.desc}</p>
              </div>

              <div className="pt-5 sm:pt-6 space-y-3 sm:space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech, i) => (
                    <span key={i} className="text-[10px] sm:text-[11px] font-mono text-slate-400 bg-space-800/60 px-2 py-0.5 rounded">
                      {tech}
                    </span>
                  ))}
                </div>
                {project.link !== '#' && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-hud-cyan hover:underline group"
                  >
                    Access Node
                    <i className="fa-solid fa-arrow-up-right-from-square text-[10px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </GlassCard>
          ))
        )}
      </div>
    </section>
  );
};
