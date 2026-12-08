import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGitAlt, faJs, faNodeJs, faReact, faTailwindCss, faTypescript } from '@fortawesome/free-brands-svg-icons';
import { ArrowRight, ArrowUp, ArrowUpRight, Code2, Database, Download, Globe2, Menu, X } from 'lucide-react';
import { data } from './utils/data';
import { InquiryForm, SignIn, Workspace } from './Workspace';

const skillBrands = {
  React: faReact,
  'Node.js': faNodeJs,
  TypeScript: faTypescript,
  JavaScript: faJs,
  'Tailwind CSS': faTailwindCss,
  Git: faGitAlt,
};

function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  useEffect(() => {
    const updateVisibility = () => setShowBackToTop(window.scrollY > 420);
    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);
  useEffect(() => {
    const shell = document.querySelector('.portfolio-shell');
    const targets = shell?.querySelectorAll('[data-reveal]') ?? [];
    if (!shell || !targets.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      targets.forEach((target) => target.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
    targets.forEach((target, index) => {
      target.style.setProperty('--reveal-delay', `${Math.min(index % 3, 2) * 85}ms`);
      observer.observe(target);
    });
    shell.classList.add('motion-ready');
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const hero = document.querySelector('.hero');
    const image = hero?.querySelector('.portrait-frame img');
    if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    hero.classList.add('hero-motion-ready', 'hero-motion-loading');
    const revealHero = () => {
      requestAnimationFrame(() => hero.classList.add('hero-motion-loaded'));
      window.setTimeout(() => hero.classList.remove('hero-motion-loading'), 1100);
    };
    const onLoad = async () => {
      try { await image?.decode(); } catch { /* Keep the hero motion if the image decoder is unavailable. */ }
      revealHero();
    };
    if (document.readyState === 'complete') onLoad();
    else window.addEventListener('load', onLoad, { once: true });

    let frame = 0;
    const updateSpread = () => {
      frame = 0;
      const top = hero.getBoundingClientRect().top + window.scrollY;
      const progress = Math.max(0, Math.min(1, (window.scrollY - top) / Math.max(hero.offsetHeight * 0.72, 1)));
      const spread = progress * (window.innerWidth <= 760 ? 24 : 72);
      hero.style.setProperty('--hero-copy-shift', `${(-spread).toFixed(1)}px`);
      hero.style.setProperty('--hero-image-shift', `${spread.toFixed(1)}px`);
    };
    const scheduleSpread = () => {
      if (!frame) frame = window.requestAnimationFrame(updateSpread);
    };
    window.addEventListener('scroll', scheduleSpread, { passive: true });
    window.addEventListener('resize', scheduleSpread);
    scheduleSpread();
    return () => {
      window.removeEventListener('load', onLoad);
      window.removeEventListener('scroll', scheduleSpread);
      window.removeEventListener('resize', scheduleSpread);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const layers = document.querySelectorAll('[data-parallax]');
    if (!layers.length) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const viewportHeight = window.innerHeight || 1;
      layers.forEach((layer) => {
        const bounds = layer.getBoundingClientRect();
        if (bounds.bottom < 0 || bounds.top > viewportHeight) return;
        const distanceFromCenter = (bounds.top + bounds.height / 2 - viewportHeight / 2) / (viewportHeight / 2);
        const speed = Number(layer.dataset.parallaxSpeed || 28);
        const offset = Math.max(-speed, Math.min(speed, -distanceFromCenter * speed));
        layer.style.setProperty('--parallax-y', `${offset.toFixed(1)}px`);
      });
    };
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    scheduleUpdate();
    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const targets = [
      ...document.querySelectorAll('.project-card'),
      ...document.querySelectorAll('.portrait-wrap'),
    ];
    const onPointerMove = (event) => {
      if (event.pointerType === 'touch') return;
      const element = event.currentTarget;
      const bounds = element.getBoundingClientRect();
      const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
      const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
      element.style.setProperty('--portrait-tilt-x', `${((0.5 - y) * 5).toFixed(2)}deg`);
      element.style.setProperty('--portrait-tilt-y', `${((x - 0.5) * 8).toFixed(2)}deg`);
      element.style.setProperty('--project-tilt-x', `${((0.5 - y) * 5).toFixed(2)}deg`);
      element.style.setProperty('--project-tilt-y', `${((x - 0.5) * 7).toFixed(2)}deg`);
    };
    const onPointerLeave = (event) => {
      ['--portrait-tilt-x', '--portrait-tilt-y', '--project-tilt-x', '--project-tilt-y'].forEach((property) => event.currentTarget.style.setProperty(property, '0deg'));
    };
    targets.forEach((target) => {
      target.addEventListener('pointermove', onPointerMove);
      target.addEventListener('pointerleave', onPointerLeave);
    });
    return () => targets.forEach((target) => {
      target.removeEventListener('pointermove', onPointerMove);
      target.removeEventListener('pointerleave', onPointerLeave);
    });
  }, []);
  return <div className="portfolio-shell">
    <header className="site-nav wrap">
      <a href="#top" className="wordmark" aria-label="Ifunanyachukwu Elonye home"><span className="wordmark-mark"><img src="/ifelonye-mark.svg" alt="" /></span><span className="wordmark-name">Ifunanyachukwu Elonye</span></a>
      <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
        <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
        <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        <a href="#services" onClick={() => setMenuOpen(false)}>What I do</a>
        <a href="#credentials" onClick={() => setMenuOpen(false)}>Credentials</a>
        <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
      </nav>
    </header>

    <main id="top">
      <section className="hero wrap">
        <div className="hero-copy" data-reveal>
          <div className="hero-copy-inner">
            <h1>I design and build digital products that feel <em>clear, capable, and human.</em></h1>
            <p className="hero-intro">I’m Josephine, a software engineer focused on thoughtful frontend experiences and full-stack web products.</p>
            <div className="availability"><span className="availability-dot" /> Enugu, Nigeria <span className="availability-divider">/</span> Open to select projects</div>
            <div className="hero-actions"><a className="button button-dark" href="#work">Explore selected work <ArrowRight size={16} /></a><a className="text-link" href="#contact">Start a conversation <ArrowUpRight size={15} /></a></div>
            <div className="hero-footnote"><span>PRODUCT THINKING</span><span>INTERFACE DESIGN</span><span>FRONTEND ENGINEERING</span></div>
          </div>
        </div>
        <div className="portrait-wrap" data-reveal>
          <div className="portrait-orbit" aria-hidden="true"><svg viewBox="0 0 520 620" focusable="false">
            <defs>
              <linearGradient id="orbit-metal" x1="76" y1="540" x2="444" y2="82" gradientUnits="userSpaceOnUse"><stop stopColor="#7393c2" stopOpacity=".18" /><stop offset=".48" stopColor="#8faedb" stopOpacity=".78" /><stop offset="1" stopColor="#d6e4f6" stopOpacity=".2" /></linearGradient>
              <radialGradient id="orbit-glow"><stop stopColor="#b9d0f2" /><stop offset="1" stopColor="#688bbd" stopOpacity=".05" /></radialGradient>
              <filter id="orbit-soft-glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="7" /></filter>
            </defs>
            <ellipse cx="260" cy="310" rx="177" ry="258" transform="rotate(-22 260 310)" stroke="url(#orbit-metal)" strokeWidth="1.4" />
            <ellipse cx="260" cy="310" rx="145" ry="235" transform="rotate(27 260 310)" stroke="url(#orbit-metal)" strokeOpacity=".48" strokeWidth="1" />
            <path d="M82 385c32-94 88-176 172-233 50-34 102-51 159-53" stroke="url(#orbit-metal)" strokeOpacity=".52" strokeWidth="1" />
            <circle cx="108" cy="420" r="20" fill="url(#orbit-glow)" filter="url(#orbit-soft-glow)" opacity=".52" />
            <circle cx="108" cy="420" r="5.5" fill="url(#orbit-glow)" />
            <circle cx="421" cy="116" r="4" fill="#b6cceb" />
            <circle cx="407" cy="510" r="2.5" fill="#7f9fcf" />
          </svg></div>
          <div className="portrait-frame"><img data-parallax data-parallax-speed="36" src="/josephine-cutout.png" alt="Josephine Elonye" /></div>
        </div>
      </section>

      <div className="section-rule wrap"><span>Selected work</span><span>2024 — 2026</span></div>

      <section id="work" className="work-section wrap section-pad">
        <div className="section-heading" data-reveal><div><p className="kicker">A few things I’ve worked on</p><h2>Selected work<span className="heading-period">.</span></h2></div><p className="section-aside">A mix of commerce, education, travel, property, and professional-service experiences.</p></div>
        <div className="project-grid">
          {data.projects.map((project, index) => <article className={`project-card project-tone-${index % 4}`} data-reveal key={project.title}>
            <div className="project-art" aria-hidden="true"><div className="art-window-parallax" data-parallax data-parallax-speed="22"><div className="art-window"><div className="art-window-bar"><i /><i /><i /><span>{['Storefront', 'Property search', 'Learning space', 'Farmers market', 'Property tools', 'Wellbeing', 'University website', 'Nigerian fashion', 'Travel services', 'Dance academy', 'Legal portfolio', 'Confectionery', 'Nonprofit ed-tech', 'Music experience', 'Shipping rates'][index]}</span></div><div className="art-window-body"><b>{['Find what you need.', 'A place to call home.', 'Learn by doing.', 'From farm to table.', 'Manage with clarity.', 'Care that connects.', 'Find essential details.', 'Wear your story.', 'Plan the next journey.', 'Move with purpose.', 'Expertise with care.', 'A little something sweet.', 'Learning, opened up.', 'Find your next sound.', 'Calculate with clarity.'][index]}</b><div className="art-lines"><i /><i /><i /></div><div className="art-tiles"><i /><i /><i /></div></div></div></div><span className="project-number">{String(index + 1).padStart(2, '0')}</span></div>
            <div className="project-meta"><div><span className="project-category">{project.category === 'web' ? 'Web experience' : 'Product engineering'}</span><h3>{project.title}</h3></div><a href={project.link === '#' ? undefined : project.link} aria-label={`Open ${project.title}`} aria-disabled={project.link === '#'} target={project.link === '#' ? undefined : '_blank'} rel="noreferrer" className="project-open"><ArrowUpRight size={18} /></a></div>
            <p className="project-description">{project.shortDesc}</p>
            <div className="project-stack">{project.stack.slice(0, 3).map((item) => <span key={item}>{item}</span>)}</div>
          </article>)}
        </div>
        <p className="projects-footnote">Project links open the live work where a public link is available. Descriptions are intentionally brief; ask me about the decisions behind each one.</p>
      </section>

      <section id="about" className="about-section">
        <div className="wrap about-grid section-pad">
          <div data-reveal><p className="kicker">A little about me</p><h2>Good work starts with <em>good questions.</em></h2></div>
          <div className="about-copy" data-reveal><p>I like untangling complex requirements and turning them into interfaces people can use without a manual. My work spans product UI, frontend engineering, and the systems that make a product reliable.</p><p>I’m based in Enugu and work with teams that value clear communication, careful execution, and a useful result.</p><div className="about-location"><Globe2 size={16} /> Enugu, Nigeria <span>·</span> Working remotely</div></div>
        </div>
      </section>

      <section id="services" className="services-section wrap section-pad">
        <div className="section-heading" data-reveal><div><p className="kicker">Ways I can help</p><h2>Make the next step<br />feel straightforward<span className="heading-period">.</span></h2></div><p className="section-aside">From the first conversation to a careful handoff.</p></div>
        <div className="service-list">
          {[
            ['01', 'Product interfaces', 'Accessible, responsive web experiences with a clear path through each task.'],
            ['02', 'Frontend engineering', 'Component systems and production-ready React interfaces that are easy to maintain.'],
            ['03', 'Full-stack delivery', 'Connected web products, APIs, and data flows built around the real workflow.'],
          ].map(([number, title, copy]) => <article className="service-row" data-reveal key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p><ArrowUpRight size={18} /></article>)}
        </div>
        <div className="toolkit"><span className="kicker">Tools I work with</span><div>{data.skills.map((skill) => <span className="toolkit-skill" key={skill}>{skillBrands[skill] ? <FontAwesomeIcon icon={skillBrands[skill]} aria-hidden="true" /> : skill === 'Prisma' ? <Database aria-hidden="true" /> : <span className="toolkit-next-mark" aria-hidden="true">N</span>}{skill}</span>)}</div></div>
      </section>

      <section className="experience-section">
        <div className="wrap experience-grid section-pad"><div data-reveal><p className="kicker">Learning & practice</p><h2>Built through study,<br />practice, and collaboration.</h2></div><div className="experience-items" data-reveal>
          {data.degrees.map((degree) => <article className="experience-item" key={degree.credential}><span className="experience-type">Education</span><div><h3>{degree.credential}</h3><p>{degree.institution}</p></div><span className="experience-date">{degree.status === 'IN PROGRESS' ? 'In progress' : 'Verified'}</span></article>)}
          {data.hackathons.map((item) => <article className="experience-item" key={item.name}><span className="experience-type">Collaboration</span><div><h3>{item.name}</h3><p>{item.role}</p></div><span className="experience-date">{item.timeline}</span></article>)}
        </div></div>
      </section>

      <section id="credentials" className="credentials-section wrap section-pad">
        <div className="section-heading" data-reveal><div><p className="kicker">Selected credentials</p><h2>Learning put into practice<span className="heading-period">.</span></h2></div><p className="section-aside">A couple of recent programs that sharpen my product design and cloud AI infrastructure work.</p></div>
        <div className="credential-grid">
          {data.certifications.map((credential) => <article className="credential-card" data-reveal key={credential.title}>
            <div className="credential-card-top"><span>{credential.issuer}</span><span>{credential.date}</span></div>
            <div><h3>{credential.title}</h3><p>{credential.summary}</p></div>
            <div className="credential-actions"><a href={credential.pdf} download><Download size={15} /> Download certificate</a>{credential.verify && <a href={credential.verify} target="_blank" rel="noreferrer">Verify credential <ArrowUpRight size={14} /></a>}</div>
          </article>)}
        </div>
      </section>

      <section id="contact" className="contact-section wrap section-pad" data-reveal><p className="kicker">Have something in mind?</p><h2>Let’s make it<br /><em>useful and well made.</em></h2><p className="contact-copy">Tell me what you’re working on and what a good outcome looks like.</p><div className="contact-grid"><InquiryForm /><a className="social-link" href="https://github.com/PhantomMiles" target="_blank" rel="noreferrer"><Code2 size={17} /> GitHub <ArrowUpRight size={14} /></a></div></section>
    </main>
    <footer className="site-footer wrap"><a href="#top" className="wordmark" aria-label="Ifunanyachukwu Elonye home"><span className="wordmark-mark"><img src="/ifelonye-mark.svg" alt="" /></span><span className="wordmark-name">Ifunanyachukwu Elonye</span></a><span>© {new Date().getFullYear()} Ifunanyachukwu Elonye</span><div><a href="mailto:hello@josephineelonye.dev">Email</a></div></footer>
    {showBackToTop && <button className="back-to-top" type="button" aria-label="Back to top" title="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}><ArrowUp size={17} /><span>Back to top</span></button>}
  </div>;
}

function NotFound() {
  return <main className="not-found wrap"><p className="kicker">404 · Page not found</p><h1>This page took<br /><em>a wrong turn.</em></h1><p>That address doesn’t lead to a page here. Head back to the portfolio and find your way from there.</p><a href="/" className="button button-dark">Back to the portfolio <ArrowRight size={16} /></a></main>;
}

export default function App() {
  const [pathname, setPathname] = useState(window.location.pathname);
  useEffect(() => { const update = () => setPathname(window.location.pathname); window.addEventListener('popstate', update); return () => window.removeEventListener('popstate', update); }, []);
  if (pathname === '/signin') return <SignIn onSignedIn={(user) => window.location.assign(user.role === 'OWNER' ? '/dashboard' : '/client')} />;
  if (pathname.startsWith('/dashboard') || pathname.startsWith('/client')) return <Workspace pathname={pathname} onSignedOut={() => window.location.assign('/signin')} />;
  return pathname === '/' ? <Portfolio /> : <NotFound />;
}
