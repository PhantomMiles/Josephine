import React, { useEffect, useState } from 'react';
import { ProgressIndicator } from '../components/ui/ProgressIndicator';

const useClock = () => {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return time;
};

export const MainLayout = ({ children, isNavigating }) => {
  const time = useClock();
  const timeStr = time.toLocaleTimeString('en-GB', { hour12: false });

  return (
    <div className="min-h-screen relative bg-space-950">
      <ProgressIndicator active={isNavigating} />

      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-hud-violet/8 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-5%] w-[40vw] h-[40vw] bg-hud-cyan/8 rounded-full blur-[100px] pointer-events-none" />

      {/* HUD telemetry strip */}
      <div className="relative z-40 border-b border-hud-cyan/10 bg-space-950/90">
        <div className="max-w-7xl mx-auto px-6 h-7 flex items-center justify-between hud-label text-[10px] text-slate-500">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-hud-cyan animate-pulse" />
            LINK_ACTIVE
          </span>
          <span className="hidden sm:inline">SECTOR: ENUGU_NG // LOCAL_TIME {timeStr}</span>
          <span>BUILD 2.6.0</span>
        </div>
      </div>

      <header className="sticky top-0 w-full z-30 glass-panel border-b border-white/5 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="font-display text-xl font-bold tracking-wider bg-gradient-to-r from-white to-hud-cyan bg-clip-text text-transparent">
            JOSEPHINE
          </div>
          <nav className="flex gap-8 text-sm font-medium text-slate-400 hud-label text-[11px]">
            <a href="#home" className="hover:text-hud-cyan transition-colors">Home</a>
            <a href="#projects" className="hover:text-hud-cyan transition-colors">Projects</a>
            <a href="#matrix" className="hover:text-hud-cyan transition-colors">Credentials</a>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 relative z-10">
        {children}
      </main>

      <footer className="border-t border-white/5 bg-space-950/80 py-8 text-center hud-label text-[10px] text-slate-500">
        © {new Date().getFullYear()} JOSEPHINE_ELONYE // ALL_RIGHTS_RESERVED
      </footer>
    </div>
  );
};
