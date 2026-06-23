import React, { useEffect } from 'react';
import { faXmark, faHome, faCode, faGraduationCap } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const LINKS = [
  { href: '#home', label: 'Home', icon: faHome },
  { href: '#projects', label: 'Projects', icon: faCode },
  { href: '#matrix', label: 'Credentials', icon: faGraduationCap },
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
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="w-9 h-9 rounded-lg shadow-neu-inset bg-space-950 flex items-center justify-center text-white-400 hover:text-hud-cyan transition-colors"
          >
            <FontAwesomeIcon icon={faXmark} className="text-sm" aria-hidden="true" />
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
                <FontAwesomeIcon icon={link.icon} className="text-sm w-4 text-hud-cyan/70" aria-hidden="true" />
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
