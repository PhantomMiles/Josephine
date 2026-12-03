import React, { useEffect, useState } from 'react';
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Bell, BriefcaseBusiness, Code2,
  CalendarDays, Check, CheckCircle2, ChevronDown, CircleDollarSign, Clock3,
  Download, FileCheck2, FileText, FolderKanban, Globe2, LayoutDashboard,
  Mail, Menu, MessageSquareText, MoreHorizontal, Plus, Printer, Search, Send,
  Settings2, Sparkles, X,
} from 'lucide-react';
import { data } from './utils/data';

const money = (value) => new Intl.NumberFormat('en-NG', {
  style: 'currency', currency: 'NGN', maximumFractionDigits: 0,
}).format(value);

const seedRequests = [
  { id: 'RQ-026', client: 'Aster Studio', title: 'Website refresh', received: 'Today', budget: 850000, status: 'New' },
  { id: 'RQ-025', client: 'Ubinex', title: 'Marketplace improvements', received: 'Yesterday', budget: 1250000, status: 'Proposal sent' },
  { id: 'RQ-024', client: 'Therabuddy', title: 'Patient portal updates', received: 'Nov 28', budget: 950000, status: 'In discussion' },
];
const seedDeliveries = [
  { id: 'DL-014', title: 'Marketplace improvements', client: 'Ubinex', date: 'Dec 12, 2026', stage: 'Development', progress: 68 },
  { id: 'DL-013', title: 'Patient portal updates', client: 'Therabuddy', date: 'Dec 08, 2026', stage: 'Client review', progress: 86 },
  { id: 'DL-012', title: 'Portfolio content pass', client: 'Josephine', date: 'Dec 05, 2026', stage: 'Final checks', progress: 94 },
];
const seedPayments = [
  { id: 'INV-026', client: 'Ubinex', title: 'Marketplace · milestone 2', date: 'Dec 12, 2026', amount: 420000, status: 'Due soon' },
  { id: 'INV-025', client: 'Therabuddy', title: 'Patient portal · deposit', date: 'Nov 29, 2026', amount: 300000, status: 'Paid' },
  { id: 'INV-024', client: 'Aster Studio', title: 'Website refresh · deposit', date: 'Nov 26, 2026', amount: 250000, status: 'Overdue' },
  { id: 'INV-023', client: 'Ubinex', title: 'Marketplace · milestone 1', date: 'Nov 18, 2026', amount: 380000, status: 'Paid' },
];
const documentTemplates = [
  { title: 'Inquiry form', category: 'Before a project', description: 'Collect the brief, goals, timeline, budget range, and decision maker.', icon: MessageSquareText, fields: ['Contact details', 'Business and project overview', 'Goals and audience', 'Scope and required features', 'Budget range and target date', 'Links, references, and next steps'] },
  { title: 'Welcome document', category: 'Project kickoff', description: 'Give a new client one clear place to find the plan and working links.', icon: Sparkles, fields: ['Welcome note', 'Project summary and goals', 'Key contacts and communication hours', 'Project workspace and shared links', 'Milestones and review dates', 'What happens next'] },
  { title: 'Agreement', category: 'Project kickoff', description: 'Record the agreed scope, fees, schedule, revision rounds, and approvals.', icon: FileCheck2, fields: ['Client and freelancer details', 'Scope and deliverables', 'Schedule and client dependencies', 'Fee, deposit, and payment dates', 'Revision and change request process', 'Ownership, handoff, and signatures'] },
  { title: 'Onboarding document', category: 'Project kickoff', description: 'Gather access, brand assets, content, and approvals before work begins.', icon: FolderKanban, fields: ['Project contacts', 'Brand and content assets', 'Required access and tools', 'Technical requirements', 'Approval process', 'Kickoff checklist'] },
  { title: 'Invoice', category: 'Billing', description: 'A clean itemized record of work, due date, payment instructions, and balance.', icon: CircleDollarSign, fields: ['Invoice number and issue date', 'Client and billing details', 'Service description and line items', 'Subtotal and total due', 'Due date and payment instructions', 'Payment status and receipt'] },
  { title: 'Offboarding document', category: 'Project close', description: 'Make handoff, access changes, and final support easy to track.', icon: Download, fields: ['Final deliverables and links', 'Account and access handoff', 'Outstanding items and approvals', 'Support window and contact route', 'Feedback request', 'Project close date'] },
  { title: 'Feedback form', category: 'Project close', description: 'Ask focused questions about the result and working process.', icon: CheckCircle2, fields: ['Project and client name', 'What worked well?', 'What could be better?', 'How useful is the delivered work?', 'Permission to share a testimonial', 'Optional follow-up'] },
];

function useStoredState(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initialValue;
    } catch { return initialValue; }
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage may be unavailable */ }
  }, [key, value]);
  return [value, setValue];
}

function navigate(path) {
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function RouteLink({ href, children, className = '', onClick }) {
  return <a href={href} className={className} onClick={(event) => {
    if (onClick) onClick(event);
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault(); navigate(href);
  }}>{children}</a>;
}

function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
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
  return <div className="portfolio-shell">
    <header className="site-nav wrap">
      <a href="#top" className="wordmark" aria-label="Josephine Elonye home"><span className="wordmark-mark">J</span><span>Josephine Elonye</span></a>
      <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
        <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
        <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        <a href="#services" onClick={() => setMenuOpen(false)}>What I do</a>
        <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        <RouteLink href="/dashboard" className="nav-dashboard">Freelancer workspace <ArrowUpRight size={15} /></RouteLink>
      </nav>
    </header>

    <main id="top">
      <section className="hero wrap">
        <div className="hero-copy" data-reveal>
          <div className="availability"><span className="availability-dot" /> Enugu, Nigeria <span className="availability-divider">/</span> Open to select projects</div>
          <h1>I build digital products that feel <em>clear, capable, and human.</em></h1>
          <p className="hero-intro">I’m Josephine, a software engineer focused on thoughtful frontend experiences and full-stack web products.</p>
          <div className="hero-actions"><a className="button button-dark" href="#work">Explore selected work <ArrowRight size={16} /></a><a className="text-link" href="#contact">Start a conversation <ArrowUpRight size={15} /></a></div>
          <div className="hero-footnote"><span>PRODUCT THINKING</span><span>INTERFACE DESIGN</span><span>FRONTEND ENGINEERING</span></div>
        </div>
        <div className="portrait-wrap" data-reveal>
          <div className="portrait-frame"><img data-parallax data-parallax-speed="36" src="/josephine.jpg" alt="Josephine Elonye" /></div>
          <div className="portrait-note"><span className="note-star">✳</span><div><strong>Thoughtful by design.</strong><span>Practical down to the details.</span></div></div>
          <span className="portrait-index">01 — 04</span>
        </div>
      </section>

      <div className="section-rule wrap"><span>Selected work</span><span>2024 — 2026</span></div>

      <section id="work" className="work-section wrap section-pad">
        <div className="section-heading" data-reveal><div><p className="kicker">A few things I’ve worked on</p><h2>Selected work<span className="heading-period">.</span></h2></div><p className="section-aside">A mix of commerce, education, property, and wellbeing products.</p></div>
        <div className="project-grid">
          {data.projects.map((project, index) => <article className={`project-card project-tone-${index % 4}`} data-reveal key={project.title}>
            <div className="project-art" aria-hidden="true"><div className="art-window-parallax" data-parallax data-parallax-speed="22"><div className="art-window"><div className="art-window-bar"><i /><i /><i /><span>{['Storefront', 'Property search', 'Learning space', 'Farmers market', 'Property tools', 'Wellbeing'][index]}</span></div><div className="art-window-body"><b>{['Find what you need.', 'A place to call home.', 'Learn by doing.', 'From farm to table.', 'Manage with clarity.', 'Care that connects.'][index]}</b><div className="art-lines"><i /><i /><i /></div><div className="art-tiles"><i /><i /><i /></div></div></div></div><span className="project-number">0{index + 1}</span></div>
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
        <div className="toolkit"><span className="kicker">Tools I work with</span><div>{data.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div>
      </section>

      <section className="experience-section">
        <div className="wrap experience-grid section-pad"><div data-reveal><p className="kicker">Learning & practice</p><h2>Built through study,<br />practice, and collaboration.</h2></div><div className="experience-items" data-reveal>
          {data.degrees.map((degree) => <article className="experience-item" key={degree.credential}><span className="experience-type">Education</span><div><h3>{degree.credential}</h3><p>{degree.institution}</p></div><span className="experience-date">{degree.status === 'IN PROGRESS' ? 'In progress' : 'Verified'}</span></article>)}
          {data.hackathons.map((item) => <article className="experience-item" key={item.name}><span className="experience-type">Collaboration</span><div><h3>{item.name}</h3><p>{item.role}</p></div><span className="experience-date">{item.timeline}</span></article>)}
        </div></div>
      </section>

      <section id="contact" className="contact-section wrap section-pad" data-reveal><p className="kicker">Have something in mind?</p><h2>Let’s make it<br /><em>useful and well made.</em></h2><p className="contact-copy">Tell me what you’re working on and what a good outcome looks like.</p><div className="contact-actions"><a className="button button-dark" href="mailto:hello@josephineelonye.dev">Send a project inquiry <Mail size={16} /></a><a className="social-link" href="https://github.com/PhantomMiles" target="_blank" rel="noreferrer"><Code2 size={17} /> GitHub <ArrowUpRight size={14} /></a></div></section>
    </main>
    <footer className="site-footer wrap"><a href="#top" className="wordmark"><span className="wordmark-mark">J</span><span>Josephine Elonye</span></a><span>© {new Date().getFullYear()} Josephine Elonye</span><div><a href="mailto:hello@josephineelonye.dev">Email</a><RouteLink href="/dashboard">Workspace</RouteLink></div></footer>
  </div>;
}

const navGroups = [
  { label: 'WORKSPACE', items: [
    { path: '/dashboard', title: 'Overview', icon: LayoutDashboard },
    { path: '/dashboard/requests', title: 'Requests', icon: MessageSquareText, count: '3' },
    { path: '/dashboard/deliveries', title: 'Deliveries', icon: FolderKanban },
  ] },
  { label: 'MONEY & FILES', items: [
    { path: '/dashboard/payments', title: 'Payments', icon: CircleDollarSign },
    { path: '/dashboard/documents', title: 'Documents', icon: FileText },
  ] },
];

function DashboardShell({ route, children }) {
  const current = navGroups.flatMap((group) => group.items).find((item) => item.path === route) || navGroups[0].items[0];
  const [searchOpen, setSearchOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const [mobileNav, setMobileNav] = useState(false);
  return <div className="dashboard-shell">
    <aside className={`dashboard-sidebar ${mobileNav ? 'sidebar-open' : ''}`}>
      <RouteLink href="/" className="dashboard-brand"><span className="brand-icon">J</span><span>Josephine<span className="brand-sub">FREELANCE STUDIO</span></span></RouteLink>
      <div className="workspace-switch"><span className="workspace-avatar">JE</span><span><b>Personal workspace</b><small>Freelancer account</small></span><ChevronDown size={14} /></div>
      {navGroups.map((group) => <div className="sidebar-group" key={group.label}><p>{group.label}</p>{group.items.map((item) => <RouteLink key={item.path} href={item.path} className={`sidebar-link ${current.path === item.path ? 'active' : ''}`} onClick={() => setMobileNav(false)}><item.icon size={17} /><span>{item.title}</span>{item.count && <span className="sidebar-count">{item.count}</span>}</RouteLink>)}</div>)}
      <div className="sidebar-bottom"><div className="availability-card"><span className="availability-dot" /><div><b>Available for work</b><small>Taking select projects</small></div><button aria-label="Availability settings" onClick={() => setNotice('Availability is set to “Taking select projects” for this workspace.')}><Settings2 size={15} /></button></div><RouteLink href="/" className="back-to-site"><ArrowLeft size={15} /> View portfolio</RouteLink><div className="sidebar-user"><div className="user-avatar">JE</div><div><b>Josephine Elonye</b><small>Enugu, Nigeria</small></div><MoreHorizontal size={18} /></div></div>
    </aside>
    {mobileNav && <button className="sidebar-scrim" aria-label="Close navigation" onClick={() => setMobileNav(false)} />}
    <div className="dashboard-main">
      <header className="dashboard-topbar"><button className="mobile-menu dashboard-mobile-menu" aria-label="Open navigation" onClick={() => setMobileNav(true)}><Menu /></button><div className="breadcrumb"><span>Workspace</span><span>/</span><b>{current.title}</b></div><div className="topbar-actions"><button className="icon-button search-toggle" aria-label="Search workspace" onClick={() => setSearchOpen(!searchOpen)}><Search size={17} /></button>{searchOpen && <input className="topbar-search" autoFocus placeholder="Search workspace" onKeyDown={(event) => event.key === 'Escape' && setSearchOpen(false)} />}<button className="icon-button notification-button" aria-label="Notifications" onClick={() => setNotice('You’re all caught up. No new notifications.')}><Bell size={17} /><i /></button><div className="topbar-divider" /><span className="topbar-date">Thursday, Dec 3</span><span className="topbar-avatar">JE</span></div></header>
      <main className="dashboard-content"><div className="dashboard-page-header"><div><p className="dashboard-overline">THURSDAY, DECEMBER 3, 2026</p><h1>{route === '/dashboard' ? 'Good morning, Josephine' : current.title}<span>{route === '/dashboard' ? ' ☀' : ''}</span></h1><p>{route === '/dashboard' ? 'Here’s your freelance work at a glance.' : pageSubtitle(route)}</p></div><div className="page-header-actions"><span className="sample-label"><span /> Sample workspace</span>{route === '/dashboard/requests' && <button className="dash-primary-button" onClick={() => window.dispatchEvent(new Event('open-request-form'))}><Plus size={16} /> New request</button>}</div></div>
        {children}
        <footer className="dashboard-footer"><span>Personal workspace · sample data is stored in this browser</span><RouteLink href="/">Portfolio <ArrowUpRight size={13} /></RouteLink></footer>
      </main>
    </div>
    {notice && <div className="toast" role="status"><CheckCircle2 size={17} /><span>{notice}</span><button aria-label="Dismiss" onClick={() => setNotice('')}><X size={15} /></button></div>}
  </div>;
}

function pageSubtitle(route) {
  return ({
    '/dashboard/requests': 'Keep new conversations and project leads moving.',
    '/dashboard/deliveries': 'Track milestones, reviews, and handoff dates.',
    '/dashboard/payments': 'Keep invoices, due dates, and received payments together.',
    '/dashboard/documents': 'Starter documents for a clear client workflow.',
  })[route] || '';
}

function StatCard({ icon: Icon, label, value, note, tone = 'green', trend }) {
  return <article className={`stat-card stat-${tone}`}><div className="stat-top"><span className="stat-icon"><Icon size={17} /></span><span className="stat-note">{note}</span></div><p>{label}</p><div className="stat-value-row"><strong>{value}</strong>{trend && <span className="stat-trend"><ArrowUpRight size={13} />{trend}</span>}</div></article>;
}

function RevenueChart() {
  const values = [34, 44, 38, 59, 49, 71, 63, 82, 76, 96, 74, 88];
  const points = values.map((value, i) => `${i * 55},${132 - value}`).join(' ');
  return <div className="revenue-chart"><div className="chart-y-labels"><span>₦1.2m</span><span>₦800k</span><span>₦400k</span><span>₦0</span></div><div className="chart-plot"><div className="chart-grid"><i /><i /><i /><i /></div><svg viewBox="0 0 605 140" preserveAspectRatio="none" role="img" aria-label="Illustrative monthly income trend"><defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#6ba686" stopOpacity=".22" /><stop offset="100%" stopColor="#6ba686" stopOpacity="0" /></linearGradient></defs><polygon points={`0,140 ${points} 605,140`} fill="url(#chartFill)" /><polyline points={points} fill="none" stroke="#477e63" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />{values.map((value, i) => <circle key={i} cx={i * 55} cy={132 - value} r="3" fill="#fff" stroke="#477e63" strokeWidth="2" />)}</svg><div className="chart-months">{['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((month) => <span key={month}>{month}</span>)}</div></div></div>;
}

function Overview({ requests, deliveries, payments }) {
  const unpaid = payments.filter((payment) => payment.status !== 'Paid').reduce((sum, payment) => sum + payment.amount, 0);
  return <>
    <div className="stats-grid"><StatCard icon={BriefcaseBusiness} label="Active projects" value="3" note="Across 3 clients" tone="green" /><StatCard icon={MessageSquareText} label="New requests" value={String(requests.filter((request) => request.status === 'New').length).padStart(2, '0')} note="1 needs a reply" tone="blue" /><StatCard icon={CalendarDays} label="Upcoming delivery" value="Dec 05" note="Portfolio content pass" tone="sand" /><StatCard icon={CircleDollarSign} label="Awaiting payment" value={money(unpaid)} note="2 invoices open" tone="rose" /></div>
    <div className="dashboard-grid overview-grid"><section className="panel income-panel"><div className="panel-heading"><div><h2>Income overview</h2><p>Illustrative totals · 2026</p></div><button className="select-button">This year <ChevronDown size={14} /></button></div><div className="income-total"><strong>₦4,860,000</strong><span className="income-change"><ArrowUpRight size={14} /> 12.8%</span><small>sample collected income</small></div><RevenueChart /></section>
      <section className="panel delivery-panel"><div className="panel-heading"><div><h2>Next deliveries</h2><p>What’s moving this week</p></div><RouteLink href="/dashboard/deliveries" className="panel-link">View all <ArrowRight size={14} /></RouteLink></div><div className="delivery-mini-list">{deliveries.slice(0, 3).map((item) => <div className="delivery-mini" key={item.id}><span className={`delivery-mark ${item.progress > 80 ? 'mark-complete' : ''}`}>{item.progress > 80 ? <Check size={13} /> : <FolderKanban size={13} />}</span><div><b>{item.title}</b><small>{item.client} · Due {item.date.replace(', 2026', '')}</small><div className="mini-progress"><i style={{ width: `${item.progress}%` }} /></div></div><span className="mini-progress-label">{item.progress}%</span></div>)}</div></section>
      <section className="panel request-panel"><div className="panel-heading"><div><h2>Recent requests</h2><p>New work to follow up on</p></div><RouteLink href="/dashboard/requests" className="panel-link">All requests <ArrowRight size={14} /></RouteLink></div><div className="table-wrap"><table><thead><tr><th>PROJECT</th><th>CLIENT</th><th>RECEIVED</th><th>STATUS</th></tr></thead><tbody>{requests.slice(0, 3).map((item) => <tr key={item.id}><td><b>{item.title}</b><small>{item.id}</small></td><td>{item.client}</td><td>{item.received}</td><td><StatusPill status={item.status} /></td></tr>)}</tbody></table></div></section>
      <section className="panel week-panel"><div className="panel-heading"><div><h2>This week</h2><p>Upcoming milestones</p></div><CalendarDays size={17} className="muted-icon" /></div><div className="week-agenda"><div className="agenda-day"><span>FRI <b>04</b></span><div><i className="agenda-dot sage" /><b>Review portal changes</b><small>Therabuddy · 11:00 am</small></div></div><div className="agenda-day"><span>SAT <b>05</b></span><div><i className="agenda-dot amber" /><b>Final content check</b><small>Portfolio · 2:00 pm</small></div></div><div className="agenda-day"><span>MON <b>07</b></span><div><i className="agenda-dot blue" /><b>Ubinex milestone check-in</b><small>Ubinex · 10:30 am</small></div></div></div></section>
    </div>
  </>;
}

function StatusPill({ status }) {
  const kind = status.toLowerCase().replaceAll(' ', '-');
  return <span className={`status-pill status-${kind}`}><i />{status}</span>;
}

function RequestsPage({ requests, setRequests }) {
  const [filter, setFilter] = useState('All requests');
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [selected, setSelected] = useState(null);
  useEffect(() => { const open = () => setShowForm(true); window.addEventListener('open-request-form', open); return () => window.removeEventListener('open-request-form', open); }, []);
  const visible = requests.filter((item) => (filter === 'All requests' || item.status === filter) && `${item.title} ${item.client} ${item.id}`.toLowerCase().includes(search.toLowerCase()));
  const addRequest = (event) => {
    event.preventDefault(); const form = new FormData(event.currentTarget);
    setRequests((items) => [{ id: `RQ-${String(Date.now()).slice(-3)}`, client: form.get('client'), title: form.get('title'), received: 'Today', budget: Number(form.get('budget') || 0), status: 'New' }, ...items]); setShowForm(false);
  };
  return <><div className="list-toolbar"><div className="filter-tabs">{['All requests', 'New', 'Proposal sent', 'In discussion'].map((item) => <button key={item} className={filter === item ? 'selected' : ''} onClick={() => setFilter(item)}>{item}<span>{item === 'All requests' ? requests.length : requests.filter((request) => request.status === item).length}</span></button>)}</div><label className="table-search"><Search size={15} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search requests" /></label></div><section className="panel full-panel"><div className="panel-heading"><div><h2>Project inquiries</h2><p>{visible.length} requests in your workspace</p></div><button className="select-button"><MoreHorizontal size={17} /></button></div><div className="table-wrap"><table><thead><tr><th>PROJECT</th><th>CLIENT</th><th>RECEIVED</th><th>EST. BUDGET</th><th>STATUS</th><th></th></tr></thead><tbody>{visible.map((item) => <tr key={item.id}><td><b>{item.title}</b><small>{item.id}</small></td><td>{item.client}</td><td>{item.received}</td><td>{money(item.budget)}</td><td><StatusPill status={item.status} /></td><td><button className="row-action" aria-label={`Open ${item.title}`} onClick={() => setSelected(item)}><ArrowUpRight size={16} /></button></td></tr>)}</tbody></table>{visible.length === 0 && <div className="empty-state">No requests match that search.</div>}</div></section><div className="tip-banner"><Sparkles size={17} /><span><b>Good follow-up starts with context.</b> Keep the brief, budget, and next action together when you reply.</span><a href="mailto:hello@josephineelonye.dev">Open email <ArrowUpRight size={14} /></a></div>{showForm && <Modal title="Add a project request" close={() => setShowForm(false)}><form className="modal-form" onSubmit={addRequest}><label>Project name<input name="title" required placeholder="e.g. Landing page design" /></label><label>Client or company<input name="client" required placeholder="Client name" /></label><label>Estimated budget (₦)<input name="budget" type="number" min="0" placeholder="Optional" /></label><div className="modal-actions"><button type="button" className="button button-light" onClick={() => setShowForm(false)}>Cancel</button><button type="submit" className="dash-primary-button"><Plus size={15} /> Add request</button></div></form></Modal>}{selected && <Modal title={selected.title} close={() => setSelected(null)}><p className="modal-kicker">{selected.client} · {selected.id}</p><div className="detail-pair"><span>Received</span><b>{selected.received}</b></div><div className="detail-pair"><span>Estimated budget</span><b>{money(selected.budget)}</b></div><div className="detail-pair"><span>Status</span><StatusPill status={selected.status} /></div><p className="modal-note">Sample request record. Add the brief, scope, and next follow-up after speaking with the client.</p><div className="modal-actions"><button className="button button-light" onClick={() => setSelected(null)}>Close</button><a className="dash-primary-button" href="mailto:hello@josephineelonye.dev?subject=Project%20inquiry">Reply by email <Send size={14} /></a></div></Modal>}</>;
}

function DeliveriesPage({ deliveries, setDeliveries }) {
  return <div className="delivery-page-grid"><section className="delivery-timeline">{deliveries.map((item, index) => <article className="delivery-card panel" key={item.id}><div className="delivery-card-head"><div><span className="delivery-id">{item.id} <span>·</span> {item.client}</span><h2>{item.title}</h2></div><StatusPill status={item.progress >= 100 ? 'Delivered' : item.stage} /></div><div className="delivery-progress-line"><div><span>Overall progress</span><b>{item.progress}%</b></div><i><span style={{ width: `${item.progress}%` }} /></i></div><div className="delivery-milestones"><div className="milestone done"><i><Check size={12} /></i><span>Brief agreed</span></div><div className="milestone done"><i><Check size={12} /></i><span>Design approved</span></div><div className={item.progress > 75 ? 'milestone done' : 'milestone current'}><i>{item.progress > 75 ? <Check size={12} /> : '3'}</i><span>Build & review</span></div><div className="milestone"><i>4</i><span>Handoff</span></div></div><div className="delivery-card-foot"><span><CalendarDays size={14} /> Due {item.date}</span><button className="quiet-action" onClick={() => setDeliveries((items) => items.map((delivery) => delivery.id === item.id ? { ...delivery, stage: delivery.progress >= 100 ? 'Delivered' : 'Client review', progress: Math.min(100, delivery.progress + 12) } : delivery))}>{item.progress >= 100 ? 'Delivered' : 'Update progress'} <ArrowRight size={14} /></button></div></article>)}</section><aside className="panel delivery-side"><div className="panel-heading"><div><h2>Delivery rhythm</h2><p>Simple checkpoints</p></div><Clock3 size={17} className="muted-icon" /></div><div className="rhythm-list"><div><span>01</span><p><b>Align</b><small>Agree on outcomes and scope.</small></p></div><div><span>02</span><p><b>Make</b><small>Share progress at each milestone.</small></p></div><div><span>03</span><p><b>Review</b><small>Collect one clear round of feedback.</small></p></div><div><span>04</span><p><b>Hand off</b><small>Deliver files, access, and notes.</small></p></div></div></aside></div>;
}

function PaymentsPage({ payments, setPayments }) {
  const [selected, setSelected] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const paid = payments.filter((payment) => payment.status === 'Paid').reduce((sum, payment) => sum + payment.amount, 0);
  const open = payments.filter((payment) => payment.status !== 'Paid').reduce((sum, payment) => sum + payment.amount, 0);
  const createInvoice = (event) => {
    event.preventDefault(); const form = new FormData(event.currentTarget); const date = form.get('date');
    setPayments((items) => [{ id: `INV-${String(Date.now()).slice(-3)}`, client: form.get('client'), title: form.get('title'), date: date ? new Date(`${date}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Date not set', amount: Number(form.get('amount') || 0), status: 'Due soon' }, ...items]); setShowForm(false);
  };
  return <><div className="stats-grid payment-stats"><StatCard icon={CircleDollarSign} label="Received this period" value={money(paid)} note="2 sample payments" tone="green" /><StatCard icon={Clock3} label="Awaiting payment" value={money(open)} note="2 sample invoices open" tone="sand" /><StatCard icon={FileText} label="Invoices sent" value={String(payments.length).padStart(2, '0')} note="Since Nov 18" tone="blue" /><StatCard icon={CalendarDays} label="Next due date" value="Dec 12" note="Ubinex · milestone 2" tone="rose" /></div><section className="panel full-panel"><div className="panel-heading"><div><h2>Invoices & payments</h2><p>Sample ledger · amounts shown in NGN</p></div><button className="select-button" onClick={() => setShowForm(true)}><Plus size={15} /> New invoice</button></div><div className="table-wrap"><table><thead><tr><th>INVOICE</th><th>CLIENT</th><th>ISSUED / DUE</th><th>AMOUNT</th><th>STATUS</th><th></th></tr></thead><tbody>{payments.map((item) => <tr key={item.id}><td><b>{item.title}</b><small>{item.id}</small></td><td>{item.client}</td><td>{item.date}</td><td>{money(item.amount)}</td><td><StatusPill status={item.status} /></td><td><button className="row-action" aria-label={`View ${item.id}`} onClick={() => setSelected(item)}><ArrowUpRight size={16} /></button></td></tr>)}</tbody></table></div></section><div className="payment-note"><span className="note-icon"><FileCheck2 size={17} /></span><div><b>Keep every payment tied to a milestone.</b><p>These entries are sample data saved in this browser; connect a private data source before using this with real client finances.</p></div></div>{showForm && <Modal title="Create an invoice record" close={() => setShowForm(false)}><form className="modal-form" onSubmit={createInvoice}><label>Invoice description<input name="title" required placeholder="e.g. Website build · milestone 1" /></label><label>Client<input name="client" required placeholder="Client name" /></label><label>Amount (₦)<input name="amount" required type="number" min="0" /></label><label>Due date<input name="date" type="date" /></label><div className="modal-actions"><button type="button" className="button button-light" onClick={() => setShowForm(false)}>Cancel</button><button type="submit" className="dash-primary-button"><Plus size={15} /> Save invoice</button></div></form></Modal>}{selected && <Modal title={selected.title} close={() => setSelected(null)}><p className="modal-kicker">{selected.id} · {selected.client}</p><div className="detail-pair"><span>Amount</span><b>{money(selected.amount)}</b></div><div className="detail-pair"><span>Due date</span><b>{selected.date}</b></div><div className="detail-pair"><span>Status</span><StatusPill status={selected.status} /></div><div className="modal-actions"><button className="button button-light" onClick={() => setSelected(null)}>Close</button>{selected.status !== 'Paid' && <button className="dash-primary-button" onClick={() => { setPayments((items) => items.map((payment) => payment.id === selected.id ? { ...payment, status: 'Paid' } : payment)); setSelected(null); }}>Mark as paid <Check size={15} /></button>}<button className="button button-light" onClick={() => window.print()}><Printer size={14} /> Print</button></div></Modal>}</>;
}

function DocumentsPage() {
  const [selected, setSelected] = useState(null);
  const downloadOutline = (item) => {
    const body = `${item.title.toUpperCase()}\n\n${item.description}\n\n${item.fields.map((field) => `${field}\n____________________________________________`).join('\n\n')}\n`;
    const blob = new Blob([body], { type: 'text/plain;charset=utf-8' }); const url = URL.createObjectURL(blob); const link = document.createElement('a'); link.href = url; link.download = `${item.title.toLowerCase().replaceAll(' ', '-')}-starter.txt`; link.click(); URL.revokeObjectURL(url);
  };
  return <><div className="documents-intro"><div className="document-intro-icon"><FileText size={21} /></div><div><h2>A clear process makes good work easier.</h2><p>Seven starter documents from your freelancer reference video, organized around a client project.</p></div></div><div className="document-groups">{['Before a project', 'Project kickoff', 'Billing', 'Project close'].map((category) => <section key={category}><div className="document-group-heading"><h2>{category}</h2><span>{documentTemplates.filter((item) => item.category === category).length} templates</span></div><div className="document-grid">{documentTemplates.filter((item) => item.category === category).map((item) => <article className="document-card" key={item.title}><div className="document-card-top"><span className="document-icon"><item.icon size={18} /></span><button className="row-action" aria-label={`More actions for ${item.title}`} onClick={() => setSelected(item)}><MoreHorizontal size={17} /></button></div><span className="document-category">{item.category}</span><h3>{item.title}</h3><p>{item.description}</p><div className="document-actions"><button onClick={() => setSelected(item)}>Preview <ArrowRight size={14} /></button><button aria-label={`Download ${item.title} outline`} onClick={() => downloadOutline(item)}><Download size={15} /></button></div></article>)}</div></section>)}</div>{selected && <Modal title={selected.title} close={() => setSelected(null)}><p className="modal-note">{selected.description}</p><ul className="template-fields">{selected.fields.map((field) => <li key={field}><Check size={14} />{field}</li>)}</ul><p className="starter-note">Starter outline · add your details and adapt it to each project.</p><div className="modal-actions"><button className="button button-light" onClick={() => setSelected(null)}>Close</button><button className="dash-primary-button" onClick={() => downloadOutline(selected)}><Download size={15} /> Download outline</button></div></Modal>}</>;
}

function Modal({ title, close, children }) {
  useEffect(() => { const onKey = (event) => event.key === 'Escape' && close(); window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey); }, [close]);
  return <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && close()}><section className="modal" role="dialog" aria-modal="true" aria-label={title}><div className="modal-heading"><h2>{title}</h2><button className="icon-button" aria-label="Close dialog" onClick={close}><X size={17} /></button></div><div className="modal-body">{children}</div></section></div>;
}

function Dashboard({ route }) {
  const [requests, setRequests] = useStoredState('josephine-demo-requests', seedRequests);
  const [deliveries, setDeliveries] = useStoredState('josephine-demo-deliveries', seedDeliveries);
  const [payments, setPayments] = useStoredState('josephine-demo-payments', seedPayments);
  return <DashboardShell route={route}>{route === '/dashboard/requests' ? <RequestsPage requests={requests} setRequests={setRequests} /> : route === '/dashboard/deliveries' ? <DeliveriesPage deliveries={deliveries} setDeliveries={setDeliveries} /> : route === '/dashboard/payments' ? <PaymentsPage payments={payments} setPayments={setPayments} /> : route === '/dashboard/documents' ? <DocumentsPage /> : <Overview requests={requests} deliveries={deliveries} payments={payments} />}</DashboardShell>;
}

function NotFound() {
  return <main className="not-found wrap"><p className="kicker">404 · Page not found</p><h1>This page took<br /><em>a wrong turn.</em></h1><p>That address doesn’t lead to a page here. Head back to the portfolio and find your way from there.</p><RouteLink href="/" className="button button-dark">Back to the portfolio <ArrowRight size={16} /></RouteLink></main>;
}

export default function App() {
  const [pathname, setPathname] = useState(window.location.pathname);
  useEffect(() => { const update = () => setPathname(window.location.pathname); window.addEventListener('popstate', update); return () => window.removeEventListener('popstate', update); }, []);
  const dashboardRoute = pathname.startsWith('/dashboard') ? pathname.replace(/\/$/, '') || '/dashboard' : null;
  const knownDashboardRoutes = ['/dashboard', '/dashboard/requests', '/dashboard/deliveries', '/dashboard/payments', '/dashboard/documents'];
  if (dashboardRoute) return knownDashboardRoutes.includes(dashboardRoute) ? <Dashboard route={dashboardRoute} /> : <NotFound />;
  return pathname === '/' ? <Portfolio /> : <NotFound />;
}
