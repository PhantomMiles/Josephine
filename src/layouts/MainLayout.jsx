import React from 'react';
import { ProgressIndicator } from '../components/ui/ProgressIndicator';

export const MainLayout = ({ children, isNavigating }) => {
  return (
    <div className="min-h-screen relative bg-space-950">
      <ProgressIndicator active={isNavigating} />
      
      {/* Background Cosmic Ambience */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-nebula-purple/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-5%] w-[40vw] h-[40vw] bg-nebula-cyan/10 rounded-full blur-[100px] pointer-events-none" />

      <header className="sticky top-0 w-full z-40 glass-panel border-b border-white/5 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-xl font-bold tracking-wider bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            JOSEPHINE
          </div>
          <nav className="flex gap-8 text-sm font-medium text-slate-400">
            <a href="#home" className="hover:text-white transition-colors">Home</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#matrix" className="hover:text-white transition-colors">Credentials</a>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 relative z-10">
        {children}
      </main>

      <footer className="border-t border-white/5 bg-space-950/80 py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Josephine. All rights reserved.
      </footer>
    </div>
  );
};