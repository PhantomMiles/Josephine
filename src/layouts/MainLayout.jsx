import React, { useState } from 'react';
import { ProgressIndicator } from '../components/ui/ProgressIndicator';
import { MobileNav } from '../components/MobileNav';

const NAV_ITEMS = [
  { href: '#home', label: 'home' },
  { href: '#expertise', label: 'expertise' },
  { href: '#projects', label: 'work' },
  { href: '#experience', label: 'experience' },
];

export const MainLayout = ({ children, isNavigating }) => {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <div className="min-h-screen relative bg-space-950 overflow-x-hidden w-full">
      <ProgressIndicator active={isNavigating} />
      <MobileNav open={navOpen} onClose={() => setNavOpen(false)} navItems={NAV_ITEMS} />

      <div className="ambient-glow absolute top-[-8%] left-0 w-[45vw] h-[45vw] max-w-[560px] max-h-[560px] bg-accent/[0.04] rounded-full blur-[140px] pointer-events-none" />

      <header className="sticky top-0 w-full z-30 bg-space-950/80 backdrop-blur-md border-b hairline">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between">
          <a href="#home" className="font-display text-lg sm:text-xl font-semibold tracking-tight text-ink-100">
            Josephine Elonye
          </a>

          <nav className="hidden md:flex gap-7 text-sm">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="eyebrow text-xs hover:text-accent transition-colors text-ink-400">
                {item.label}
              </a>
            ))}
          </nav>

          <button
            onClick={() => setNavOpen(true)}
            aria-label="Open menu"
            aria-expanded={navOpen}
            aria-controls="mobile-nav-drawer"
            className="md:hidden w-10 h-10 rounded-md border hairline flex items-center justify-center text-ink-400 hover:text-accent hover:border-accent/30 transition-colors active:scale-95"
          >
            <i className="fa-solid fa-bars-staggered text-base" aria-hidden="true" />
          </button>
        </div>
      </header>

      <main className="relative z-10">
        {children}
      </main>

      <footer className="border-t hairline py-10 px-5 text-center">
        <p className="text-ink-500 text-sm">
          © {new Date().getFullYear()} Josephine Elonye. All rights reserved.
        </p>
      </footer>
    </div>
  );
};
