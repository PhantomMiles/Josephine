import React, { useState } from 'react';
import { useAsyncLoader } from './hooks/useAsyncLoader';
import { MainLayout } from './layouts/MainLayout';
import { BootSequence } from './components/BootSequence';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CredentialsSection } from './components/CredentialsSection';
import { data } from './utils/data';

function App() {
  const { loading, isNavigating, triggerProgressIndicator } = useAsyncLoader(1600);
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [booted, setBooted] = useState(false);

  const filteredProjects = activeFilter === 'ALL'
    ? data.projects
    : data.projects.filter(p => p.status === activeFilter);

  const handleFilterUpdate = (filter) => {
    triggerProgressIndicator(() => {
      setActiveFilter(filter);
    });
  };

  return (
    <>
      {!booted && <BootSequence onComplete={() => setBooted(true)} />}
      <MainLayout isNavigating={isNavigating || loading}>
        <HeroSection onRefresh={() => handleFilterUpdate('ALL')} />

        <section className="py-8 sm:py-10 border-y border-white/5">
          <h2 className="hud-label text-[10px] sm:text-xs text-slate-500 mb-5 sm:mb-6">Engine Core Stack Components</h2>
          <div className="flex flex-wrap gap-2.5 sm:gap-3">
            {data.skills.map((skill, index) => (
              <span
                key={index}
                className="px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-medium glass-panel bg-space-900/20 text-slate-300 hover:text-hud-cyan hover:border-hud-cyan/30 transition-colors duration-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        <ProjectsSection
          loading={loading}
          projects={filteredProjects}
          activeFilter={activeFilter}
          onFilterChange={handleFilterUpdate}
        />

        <CredentialsSection />
      </MainLayout>
    </>
  );
}

export default App;
