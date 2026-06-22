import React from 'react';
import { NeumorphicButton } from './ui/NeumorphicButton';

export const HeroSection = ({ onRefresh }) => {
  return (
    <section id="home" className="py-12 md:py-20 grid grid-cols-1 md:grid-cols-12 gap-12 items-center relative">
      {/* Background Pulsing Plasma Aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-nebula-purple/5 rounded-full blur-[160px] animate-pulse-glow pointer-events-none z-0" />

      {/* Hero Core Copy Node */}
      <div className="md:col-span-7 space-y-6 z-10 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel text-xs text-nebula-cyan tracking-wide transition-all duration-300 hover:border-nebula-cyan/40">
          <span className="w-2 h-2 rounded-full bg-nebula-cyan animate-pulse" />
          AVAILABLE FOR CORE DEPLOYMENTS
        </div>
        
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
          Hi, I'm <span className="bg-gradient-to-r from-white via-slate-200 to-nebula-cyan bg-clip-text text-transparent hover:brightness-125 transition-all duration-500">Josephine Elonye</span>
        </h1>
        
        <p className="text-lg text-slate-400 max-w-xl leading-relaxed">
          A software engineer specialized in compiling highly optimized full-stack platforms, engineering application state layers, and rendering custom modern interfaces.
        </p>
        
        <div className="flex flex-wrap gap-4 pt-2">
          <NeumorphicButton 
            variant="flat" 
            className="transition-transform duration-300 hover:scale-[1.03]"
            onClick={() => window.location.href = '#projects'}
          >
            View System Projects
          </NeumorphicButton>
          <NeumorphicButton 
            variant="inset" 
            className="transition-all duration-300 hover:text-white"
            onClick={onRefresh}
          >
            Refresh Nodes
          </NeumorphicButton>
        </div>
      </div>

      {/* Floating Neumorphic Avatar Container */}
      <div className="md:col-span-5 flex justify-center z-10 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
        <div className="w-72 h-72 md:w-80 md:h-80 rounded-full shadow-neumorphic-flat p-4 relative bg-space-900 animate-float-slow group cursor-none">
          {/* Outer Rotating Glow Border Layer */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-nebula-cyan via-transparent to-nebula-purple opacity-0 group-hover:opacity-30 transition-opacity duration-700 blur-sm" />
          
          <div className="w-full h-full rounded-full overflow-hidden border border-white/10 relative transition-transform duration-500 group-hover:scale-[0.98]">
            <div className="absolute inset-0 bg-gradient-to-t from-space-950 via-space-950/20 to-transparent opacity-60 z-10 transition-opacity duration-500 group-hover:opacity-20" />
            <img 
              src="img/josephine.jpg" 
              alt="Profile matrix" 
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