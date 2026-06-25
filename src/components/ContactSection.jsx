import React from 'react';
import { useReveal } from '../hooks/useReveal';
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faEnvelope} from "@fortawesome/free-regular-svg-icons";
import {faGithubAlt} from "@fortawesome/free-brands-svg-icons";

export const ContactSection = () => {
  const [ref, isVisible] = useReveal(0.1, "0px");
  return (
    <section id="contact" className="px-5 sm:px-8 py-16 sm:py-24 max-w-4xl mx-auto text-center">
      <div ref={ref} className={`reveal transition-all duration-700
        ${isVisible ? 'animate-fade-up opacity-100' : 'opacity-0 translate-y-6'}`}>
        <p className="eyebrow text-xs mb-4 justify-center inline-flex">available for select opportunities</p>
        <h2 className="font-display text-3xl sm:text-5xl text-ink-100 leading-tight">
          Have a project in mind?
          <br />
          Let's build it together.
        </h2>
        <div className="flex flex-wrap justify-center gap-4 mt-8">
          <a
            href="mailto:hello@josephineelonye.dev"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-accent text-space-950 font-medium text-sm hover:bg-accent-dim transition-colors"
          >
            <FontAwesomeIcon icon={faEnvelope} className="text-sm" />
            Send an email
          </a>
          <a
            href="https://github.com/PhantomMiles"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-md border hairline text-ink-100 font-medium text-sm hover:border-accent/40 hover:text-accent transition-colors"
          >
            <FontAwesomeIcon icon={faGithubAlt} className="text-sm" />
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
};
