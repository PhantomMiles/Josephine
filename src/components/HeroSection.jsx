import React from 'react';

export const HeroSection = () => {
  return (
    <section id="home" className="px-5 sm:px-8 pt-24 sm:pt-32 pb-12 sm:pb-16 max-w-6xl mx-auto overflow-x-hidden">
      {/* Grid Layout: Stacks on mobile, splits into 2 columns on medium screens */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-10 md:gap-16 items-center">
        
        {/* Left Side: Content column */}
        <div>
          <p className="eyebrow text-xs mb-6">available for select opportunities</p>

          <h1 className="font-display font-semibold text-[2.6rem] sm:text-6xl md:text-7xl leading-[1.05] tracking-tight text-ink-100 max-w-3xl">
            Josephine Elonye.
          </h1>

          <p className="font-display italic text-xl sm:text-2xl text-ink-400 mt-3 max-w-xl">
            Software engineer, front-end &amp; full-stack developer.
          </p>

          <p className="text-ink-400 mt-6 max-w-lg leading-relaxed">
            I build optimized full-stack platforms, engineer application state layers, and render interfaces that feel considered from the first pixel.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-accent text-white font-medium text-sm hover:bg-accent-dim hover:shadow-glow-violet transition-all"
            >
              View my work
              <i className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md border hairline text-ink-100 font-medium text-sm hover:border-accent/40 hover:text-accent transition-colors"
            >
              Get in touch
            </a>
          </div>
        </div>

        {/* Right Side: Image column */}
        <div className="flex justify-center md:justify-end">
          <div className="relative group w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-2xl overflow-hidden border border-space-700 bg-space-900 shadow-card-flat">
            {/* Ambient glow effect using your custom colors */}
            <div className="absolute inset-0 bg-gradient-to-tr from-space-800 to-accent/10 opacity-40 group-hover:opacity-20 transition-opacity duration-500 z-10 pointer-events-none" />
            <img 
              src="/josephine.jpg" // Replace with your actual image path (e.g., src/assets/me.jpg or public URL)
              alt="Josephine Elonye"
              className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
            />
          </div>
        </div>

      </div>
    </section>
  );
};
