import React, { useState } from 'react';
import { useAsyncLoader } from './hooks/useAsyncLoader';
import { MainLayout } from './layouts/MainLayout';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CredentialsSection } from './components/CredentialsSection';
import { data } from './utils/data';

function App() {
  const { loading, isNavigating, triggerProgressIndicator } = useAsyncLoader(1600);
  const [activeFilter, setActiveFilter] = useState('ALL');

  const filteredProjects = activeFilter === 'ALL' 
    ? data.projects 
    : data.projects.filter(p => p.status === activeFilter);

  const handleFilterUpdate = (filter) => {
    triggerProgressIndicator(() => {
      setActiveFilter(filter);
    });
  };

  return (
    <MainLayout isNavigating={isNavigating || loading}>
      <HeroSection onRefresh={() => handleFilterUpdate('ALL')} />
      
      {/* Skill Matrix Strip */}
      <section className="py-10 border-y border-white/5">
        <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 mb-6">Engine Core Stack Components</h2>
        <div className="flex flex-wrap gap-3">
          {data.skills.map((skill, index) => (
            <span key={index} className="px-4 py-2 rounded-xl text-sm font-medium glass-panel bg-space-900/20 text-slate-300">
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
  );
}

export default App;