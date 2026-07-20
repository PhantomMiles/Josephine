import React, { useState, useEffect } from 'react';
import { ProgressIndicator } from '../components/ui/ProgressIndicator';

const NAV_ITEMS = [
  { href: '#home',      label: 'Home'       },
  { href: '#expertise', label: 'Expertise'  },
  { href: '#projects',  label: 'Work'       },
  { href: '#experience',label: 'Experience' },
  { href: '#contact',   label: 'Contact'    },
];

/**
 * Floating pill-dock navigation — identical concept to Munachi's portfolio.
 * Hidden when at the very top, fades in as the user scrolls.
 */
const FloatingDock = () => {
  const [visible, setVisible] = useState(false);
  const [active, setActive]   = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 80);

      // Highlight the current section
      const sections = NAV_ITEMS.map((n) => n.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(`#${sections[i]}`);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`nav-dock ${!visible ? 'hidden-dock' : ''}`}
      aria-label="Primary navigation"
    >
      {NAV_ITEMS.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className={`nav-dock-item ${active === item.href ? 'active' : ''}`}
          aria-current={active === item.href ? 'page' : undefined}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
};

export const MainLayout = ({ children, isNavigating }) => {
  return (
    <div className="min-h-screen relative bg-space-950 overflow-x-hidden w-full">
      <ProgressIndicator active={isNavigating} />

      {/* Floating nav dock — visible on both desktop & mobile */}
      <FloatingDock />

      {/* Ambient nebula glow — top-left */}
      <div
        className="ambient-glow absolute top-[-8%] left-0 w-[45vw] h-[45vw] max-w-[560px] max-h-[560px] rounded-full blur-[140px] pointer-events-none"
        style={{ background: 'rgba(139, 92, 246, 0.05)' }}
      />
      {/* Ambient nebula glow — top-right */}
      <div
        className="ambient-glow absolute top-[10%] right-0 w-[35vw] h-[35vw] max-w-[420px] max-h-[420px] rounded-full blur-[160px] pointer-events-none"
        style={{ background: 'rgba(99, 102, 241, 0.04)' }}
      />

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
