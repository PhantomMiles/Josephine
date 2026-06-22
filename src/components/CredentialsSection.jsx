import React from 'react';
import { GlassCard } from './ui/GlassCard';
import { data } from '../utils/data';

export const CredentialsSection = () => {
  return (
    <section id="matrix" className="py-16 grid grid-cols-1 lg:grid-cols-2 gap-12">
      <div className="space-y-6">
        <h3 className="font-display text-2xl font-bold tracking-tight">Verified Academic Nodes</h3>
        <div className="space-y-4">
          {data.degrees.map((degree, index) => (
            <div key={index} className="hud-frame p-5 rounded-xl shadow-neu-flat bg-space-900 border border-white/5 flex items-start justify-between gap-4">
              <div>
                <h4 className="font-bold text-slate-200">{degree.credential}</h4>
                <p className="text-sm text-slate-400">{degree.institution}</p>
              </div>
              <span className="text-[10px] font-mono bg-space-800 text-hud-cyan px-2.5 py-1 rounded-md tracking-wider border border-hud-cyan/15">
                {degree.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <h3 className="font-display text-2xl font-bold tracking-tight">Hackathon Logging Records</h3>
        <div className="space-y-4">
          {data.hackathons.map((hack, index) => (
            <GlassCard key={index} className="flex items-center justify-between p-5">
              <div>
                <h4 className="font-bold text-slate-200">{hack.name}</h4>
                <p className="text-sm text-slate-400">{hack.role}</p>
              </div>
              <span className="text-xs font-mono text-hud-cyan bg-hud-violet/10 border border-hud-violet/20 px-2 py-1 rounded">
                {hack.timeline}
              </span>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};
