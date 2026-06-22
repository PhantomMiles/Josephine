import React from 'react';
import { NeumorphicButton } from './ui/NeumorphicButton';

export const HeroSection = ({ onRefresh }) => {
  return (
    <section id="home" className="py-10 sm:py-12 md:py-20 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-hud-violet/5 rounded-full blur-[160px] animate-pulse-glow pointer-events-none z-0" />

      <div className="md:col-span-7 space-y-5 sm:space-y-6 z-10 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel hud-label text-[10px] sm:text-[11px] text-hud-cyan transition-all duration-300 hover:border-hud-cyan/40">
          <span className="relative w-2 h-2 shrink-0">
            <span className="absolute inset-0 rounded-full bg-hud-cyan" />
            <span className="absolute inset-0 rounded-full bg-hud-cyan animate-ping-slow" />
          </span>
          AVAILABLE FOR CORE DEPLOYMENTS
        </div>

        <h1 className="font-display text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight leading-tight">
          Hi, I'm{' '}
          <span className="bg-gradient-to-r from-white via-slate-200 to-hud-cyan bg-clip-text text-transparent hover:brightness-125 transition-all duration-500">
            Josephine Elonye
          </span>
        </h1>

        <p className="text-base sm:text-lg text-slate-400 max-w-xl leading-relaxed">
          A software engineer specialized in compiling highly optimized full-stack platforms, engineering application state layers, and rendering custom modern interfaces.
        </p>

        <div className="flex flex-wrap gap-3 sm:gap-4 pt-2">
          <NeumorphicButton
            variant="flat"
            className="transition-transform duration-300 hover:scale-[1.03] w-full sm:w-auto justify-center text-sm sm:text-base"
            onClick={() => window.location.href = '#projects'}
          >
            <i className="fa-solid fa-server text-hud-cyan/80 text-sm" aria-hidden="true" />
            View System Projects
          </NeumorphicButton>
          <NeumorphicButton
            variant="inset"
            className="transition-all duration-300 hover:text-white w-full sm:w-auto justify-center text-sm sm:text-base"
            onClick={onRefresh}
          >
            <i className="fa-solid fa-rotate text-sm" aria-hidden="true" />
            Refresh Nodes
          </NeumorphicButton>
        </div>
      </div>

      <div className="md:col-span-5 flex justify-center z-10 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
        <div className="hud-frame hud-frame-active w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full shadow-neu-flat p-3 sm:p-4 relative bg-space-900 animate-float-slow group cursor-pointer md:cursor-none">
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-hud-cyan via-transparent to-hud-violet opacity-0 group-hover:opacity-25 transition-opacity duration-700 blur-sm" />

          <div className="w-full h-full rounded-full overflow-hidden border border-hud-cyan/15 relative transition-transform duration-500 group-hover:scale-[0.98]">
            <div className="hud-scan-overlay z-10" />
            <div className="absolute inset-0 bg-gradient-to-t from-space-950 via-space-950/20 to-transparent opacity-60 z-10 transition-opacity duration-500 group-hover:opacity-20" />
            <img
              src="/josephine.jpg"
              alt="Profile portrait"
              className="w-full h-full object-cover scale-105 transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
              onError={(e) => {
                e.target.src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80";
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
