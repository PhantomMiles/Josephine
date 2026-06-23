import React, { useEffect, useState } from 'react';
import { ProgressIndicator } from '../components/ui/ProgressIndicator';
import { MobileNav } from '../components/MobileNav';
import { faBars } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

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
  const [navOpen, setNavOpen] = useState(false);

  return (
    <div className="min-h-screen relative bg-space-950 overflow-x-hidden">
      <ProgressIndicator active={isNavigating} />
      <MobileNav open={navOpen} onClose={() => setNavOpen(false)} />

      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-hud-violet/8 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-5%] w-[40vw] h-[40vw] bg-hud-cyan/8 rounded-full blur-[100px] pointer-events-none" />

      {/* HUD telemetry strip — collapses to essentials on mobile */}
      <div className="relative z-40 border-b border-hud-cyan/10 bg-space-950/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-7 flex items-center justify-between hud-label text-[9px] sm:text-[10px] text-slate-500">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-hud-cyan animate-pulse" />
            LINK_ACTIVE
          </span>
          <span className="hidden md:inline">SECTOR: ENUGU_NG // LOCAL_TIME {timeStr}</span>
          <span className="hidden sm:inline">BUILD 2.6.0</span>
          <span className="sm:hidden">{timeStr}</span>
        </div>
      </div>

      <header className="sticky top-0 w-full z-30 glass-panel border-b border-white/5 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
          <div className="font-display text-lg sm:text-xl font-bold tracking-wider bg-gradient-to-r from-white to-hud-cyan bg-clip-text text-transparent">
            JOSEPHINE
          </div>

          <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-400 hud-label  text-[11px]">
            <a href="#home" className="hover:text-hud-cyan transition-colors">Home</a>
            <a href="#projects" className="hover:text-hud-cyan transition-colors">Projects</a>
            <a href="#matrix" className="hover:text-hud-cyan transition-colors">Credentials</a>
          </nav>

          <button
            onClick={() => setNavOpen(true)}
            aria-label="Open menu"
            aria-expanded={navOpen}
            aria-controls="mobile-nav-drawer"
            className="md:hidden w-10 h-10 rounded-lg shadow-neu-flat-sm bg-space-900 flex items-center justify-center text-slate-300 hover:text-hud-cyan transition-colors active:scale-95"
          >
           <FontAwesomeIcon icon={faBars} />
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12 relative z-10">
        {children}
      </main>

      <footer className="border-t border-white/5 bg-space-950/80 py-8 text-center hud-label text-[9px] sm:text-[10px] text-slate-500 px-4">
        © {new Date().getFullYear()} JOSEPHINE_ELONYE // ALL_RIGHTS_RESERVED
      </footer>
    </div>
  );
};
