import React, { useEffect } from 'react';

const LINKS = [
  { href: '#home', label: 'Home', icon: 'fa-solid fa-house' },
  { href: '#projects', label: 'Projects', icon: 'fa-solid fa-diagram-project' },
  { href: '#matrix', label: 'Credentials', icon: 'fa-solid fa-graduation-cap' },
];

export const MobileNav = ({ open, onClose }) => {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-space-950/70 backdrop-blur-sm transition-opacity duration-300 md:hidden
          ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <nav
        id="mobile-nav-drawer"
        className={`fixed top-0 right-0 z-50 h-full w-[78%] max-w-xs glass-panel border-l border-hud-cyan/15 md:hidden
          transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]
          ${open ? 'translate-x-0' : 'translate-x-full'}`}
        aria-label="Mobile navigation"
        aria-hidden={!open}
      >
        <div className="hud-scan-overlay opacity-50" />

        <div className="flex items-center justify-between px-5 h-16 border-b border-white/5">
          <span className="hud-label text-[10px] text-hud-cyan/70">NAV_MATRIX</span>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="w-9 h-9 rounded-lg shadow-neu-inset bg-space-950 flex items-center justify-center text-slate-400 hover:text-hud-cyan transition-colors"
          >
            <i className="fa-solid fa-xmark text-base" aria-hidden="true" />
          </button>
        </div>

        <ul className="flex flex-col gap-2 p-5">
          {LINKS.map((link, i) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={onClose}
                className="flex items-center gap-3 px-4 py-3.5 rounded-xl hud-frame glass-panel text-slate-300 hover:text-hud-cyan hover:border-hud-cyan/30 transition-colors duration-200"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <i className={`${link.icon} text-sm w-4 text-hud-cyan/70`} aria-hidden="true" />
                <span className="hud-label text-[12px]">{link.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="absolute bottom-6 left-5 right-5 hud-label text-[9px] text-slate-600 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-hud-cyan animate-pulse" />
          LINK_ACTIVE
        </div>
      </nav>
    </>
  );
};
