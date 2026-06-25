import React, { useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons';

export const MobileNav = ({ open, onOpen, onClose, navItems }) => {
  // Prevent page scrolling behind the drawer panel when it is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      {/* 1. MAIN MOBILENAV HEADER (Contains the open bars button) */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-space-950/80 backdrop-blur-md border-b hairline z-30 px-5 flex items-center justify-between md:hidden">
        <a href="#home" className="font-display font-semibold text-ink-100 tracking-tight">
          JE.
        </a>
        
        <button
          onClick={onOpen} // Triggers opening the drawer
          aria-label="Open menu"
          className="w-9 h-9 rounded-md border hairline flex items-center justify-center text-ink-400 hover:text-accent transition-colors"
        >
          <FontAwesomeIcon icon={faBars} className="text-base" />
        </button>
      </header>

      {/* 2. BACKDROP OVERLAY */}
      <div
        className={`fixed inset-0 z-40 bg-space-950/80 backdrop-blur-sm transition-opacity duration-300 md:hidden
          ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* 3. SIDE SLIDE DRAWER PANEL */}
      <nav
        id="mobile-nav-drawer"
        className={`fixed top-0 right-0 z-50 h-full w-[78%] max-w-xs bg-space-900 border-l hairline md:hidden
          transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]
          ${open ? 'translate-x-0' : 'translate-x-full'}`}
        aria-label="Mobile navigation"
        aria-hidden={!open}
      >
        <div className="flex items-center justify-between px-5 h-16 border-b hairline">
          <span className="eyebrow text-xs">menu</span>
          <button
            onClick={onClose} // Triggers closing the drawer
            aria-label="Close menu"
            className="w-9 h-9 rounded-md border hairline flex items-center justify-center text-ink-400 hover:text-accent transition-colors"
          >
           <FontAwesomeIcon icon={faXmark} className="text-base" />
          </button>
        </div>

        <ul className="flex flex-col p-5 gap-1">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={onClose}
                className="block px-3 py-3.5 rounded-md text-ink-100 hover:text-accent hover:bg-white/[0.03] transition-colors"
              >
                <span className="eyebrow text-sm">{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
};
