import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faReact,
  faNodeJs,
  faJs,
  faHtml5,
  faCss3Alt,
  faGitAlt,
  faGithub,
  faPython,
  faFigma,
  faTypescript,
  faTailwindCss,
  faPostgresql
} from '@fortawesome/free-brands-svg-icons';

/* ─────────────────────────── Brand icons ─────────────────────────── */

// const TypeScriptIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
//     <rect width="24" height="24" rx="3" fill="#3178c6" />
//     <path d="M13.5 11.5h-2v7H9.5v-7H7.5V10h6v1.5z" fill="white" />
//     <path d="M14.5 17.5c.5.3 1.1.5 1.7.5.8 0 1.3-.3 1.3-.8 0-.5-.3-.7-1.2-1l-.5-.2c-1.2-.4-1.8-1-1.8-2 0-1.2 1-2 2.5-2 .7 0 1.4.15 1.9.4l-.4 1.3c-.4-.2-.9-.35-1.4-.35-.7 0-1.1.3-1.1.7 0 .4.3.6 1 .9l.5.2c1.4.5 2 1.1 2 2.2 0 1.3-1 2.1-2.7 2.1-.8 0-1.6-.2-2.2-.5l.4-1.45z" fill="white" />
//   </svg>
// );

// const NextJsIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
//     <circle cx="12" cy="12" r="12" fill="#000" />
//     <path d="M7 17V7h5.5c2.2 0 3.5 1.1 3.5 2.8 0 1.3-.7 2.2-1.8 2.6L17 17h-2l-2.5-4.3H9V17H7z" fill="white" />
//     <path d="M9 11.2h3c1 0 1.6-.5 1.6-1.4S13 8.5 12 8.5H9v2.7z" fill="#000" />
//   </svg>
// );

// const TailwindIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 54 33" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
//     <path fillRule="evenodd" clipRule="evenodd"
//       d="M27 0C19.8 0 15.3 3.6 13.5 10.8c2.7-3.6 5.85-4.95 9.45-4.05 2.054.513 3.522 2.004 5.147 3.653C30.744 12.672 33.514 15.6 40.5 15.6c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C37.256 2.928 34.486 0 27 0zM13.5 15.6C6.3 15.6 1.8 19.2 0 26.4c2.7-3.6 5.85-4.95 9.45-4.05 2.054.514 3.522 2.004 5.147 3.653C16.744 28.272 19.514 31.2 26.5 31.2c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C23.756 18.528 20.986 15.6 13.5 15.6z"
//       fill="#38bdf8"
//     />
//   </svg>
// );

// const PostgreSQLIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
//     <path d="M23.5 11.5a7.76 7.76 0 0 0-.88-3.57A8.07 8.07 0 0 0 16 3.5a8.38 8.38 0 0 0-2.13.28 5.87 5.87 0 0 0-3.75-1.28A6.14 6.14 0 0 0 4 8.35a5.86 5.86 0 0 0 .5 2.34A5.75 5.75 0 0 0 .5 16a5.82 5.82 0 0 0 5.81 5.82h1.27A4.67 4.67 0 0 0 12 23.5a4.67 4.67 0 0 0 4.38-1.68H17a6.53 6.53 0 0 0 6.5-6.54 6.38 6.38 0 0 0 0-.78zM12 22a3.16 3.16 0 0 1-2.9-1.9l-.05-.12-.12 0a3.32 3.32 0 0 1-.77.1H6.31A4.31 4.31 0 0 1 2 15.75a4.36 4.36 0 0 1 3.35-4.24l.56-.12-.22-.53a4.42 4.42 0 0 1-.38-1.78 4.64 4.64 0 0 1 4.82-4.46 4.44 4.44 0 0 1 2.72.93l.34.27.39-.19A6.87 6.87 0 0 1 16 5a6.57 6.57 0 0 1 6.5 6.5A5 5 0 0 1 17 17h-.84l.08.55A3.14 3.14 0 0 1 12 22z" fill="#336791" />
//   </svg>
// );

/* ─────────────────────── Item definitions ────────────────────────── */

const ITEMS = [
  { icon: <FontAwesomeIcon icon={faReact}   style={{   fontSize: '1.1rem' }} />, label: 'React'      },
  { icon: <FontAwesomeIcon icon={faTypescript} style={{   fontSize: '1.1rem' }} />, label: 'TypeScript' },
  { icon: <FontAwesomeIcon icon={faNodeJs}  style={{  fontSize: '1.1rem' }} />, label: 'Node.js'    },
  // { icon: <FontAwesomeIcon icon={faNextjs}  style={{  fontSize: '1.1rem' }} />, label: 'Next.js'    },
  { icon: <FontAwesomeIcon icon={faJs}      style={{  fontSize: '1.1rem' }} />, label: 'JavaScript' },
  { icon: <FontAwesomeIcon icon={faTailwindCss} style={{  fontSize: '1.1rem' }} />, label: 'Tailwind'   },
  { icon: <FontAwesomeIcon icon={faHtml5}   style={{  fontSize: '1.1rem' }} />, label: 'HTML5'      },
  { icon: <FontAwesomeIcon icon={faCss3Alt} style={{  fontSize: '1.1rem' }} />, label: 'CSS3'       },
  { icon: <FontAwesomeIcon icon={faPostgresql} style={{  fontSize: '1.1rem' }} />, label: 'PostgreSQL' },
  { icon: <FontAwesomeIcon icon={faGitAlt}  style={{  fontSize: '1.1rem' }} />, label: 'Git'        },
  { icon: <FontAwesomeIcon icon={faGithub}  style={{  fontSize: '1.1rem' }} />, label: 'GitHub'     },
  { icon: <FontAwesomeIcon icon={faPython}  style={{  fontSize: '1.1rem' }} />, label: 'Python'     },
  { icon: <FontAwesomeIcon icon={faFigma}   style={{  fontSize: '1.1rem' }} />, label: 'Figma'      },
];

/* ──────────────────────── Single pill ───────────────────────────── */

const Pill = ({ icon, label }) => (
  <span className="tech-icon-pill shrink-0 select-none">
    {icon}
    <span className="text-ink-400 text-xs font-mono">{label}</span>
  </span>
);

const Separator = () => (
  <span className="shrink-0 mx-3 text-accent/30 text-base select-none" aria-hidden="true">✦</span>
);

/* ─────────────────────── Pill row (one full set) ─────────────────── */

const PillRow = ({ id }) =>
  ITEMS.map((item, i) => (
    <React.Fragment key={`${id}-${i}`}>
      <Pill icon={item.icon} label={item.label} />
      <Separator />
    </React.Fragment>
  ));

/* ──────────────────────── Marquee component ─────────────────────── */

export const Marquee = () => (
  <div
    className="relative border-y hairline overflow-hidden bg-space-900/60 py-3"
    aria-label="Technologies I work with"
    style={{
      maskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
      WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
    }}
  >
    <div
      className="marquee-track"
      style={{ willChange: 'transform' }}
    >
      <PillRow id="a" />
      <PillRow id="b" />
    </div>
  </div>
);
