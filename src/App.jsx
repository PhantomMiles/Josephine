import React, { useState } from 'react';
import { useAsyncLoader } from './hooks/useAsyncLoader';
import { MainLayout } from './layouts/MainLayout';
import { Marquee } from './components/Marquee';
import { HeroSection } from './components/HeroSection';
import { FeaturedInStrip } from './components/FeaturedInStrip';
import { ExpertiseSection } from './components/ExpertiseSection';
import { PullQuote } from './components/PullQuote';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { data } from './utils/data';

function App() {
  const { loading, isNavigating, triggerProgressIndicator } = useAsyncLoader(1200);
  const [activeFilter, setActiveFilter] = useState('ALL');

  const filteredProjects = activeFilter === 'ALL'
    ? data.projects
    : data.projects.filter((p) => p.status === activeFilter);

  const handleFilterUpdate = (filter) => {
    triggerProgressIndicator(() => setActiveFilter(filter));
  };

  return (
    <MainLayout isNavigating={isNavigating || loading}>
      <HeroSection />
      <Marquee />
      <FeaturedInStrip />
      <ExpertiseSection />
      <PullQuote
        quote="Good code is a conversation between the problem and the person who has to read it next."
        attribution="— Josephine Elonye"
      />
      <ProjectsSection
        loading={loading}
        projects={filteredProjects}
        activeFilter={activeFilter}
        onFilterChange={handleFilterUpdate}
      />
      <ExperienceSection />
      <TestimonialsSection />
      <ContactSection />
    </MainLayout>
  );
}

export default App;
