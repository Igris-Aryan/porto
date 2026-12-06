import React, { useState } from 'react';
import { currentlyBuildingList } from '../data/research';
import { ScrollReveal } from './ScrollReveal';

interface CurrentlyBuildingProps {
  onCursorChange?: (mode: 'default' | 'hover') => void;
}

export const CurrentlyBuilding: React.FC<CurrentlyBuildingProps> = ({ onCursorChange }) => {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  return (
    <section id="building" className="py-20 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <div className="flex items-center gap-2.5 text-xs font-mono tracking-widest text-neutral-400 uppercase mb-3">
                <span className="w-2 h-2 bg-[#ccff00] shadow-[0_0_8px_#ccff00] rounded-xs" />
                <span>03 / LABORATORY STACK</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white tracking-tight">
                CURRENTLY BUILDING
              </h2>
            </div>
            <p className="text-xs sm:text-sm font-mono text-neutral-400 max-w-md">
              Active exploration tracks combining software, defensive systems, and machine intelligence.
            </p>
          </div>
        </ScrollReveal>

        {/* 4 Active Track Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {currentlyBuildingList.map((item, idx) => {
            const isHovered = activeIdx === idx;
            return (
              <ScrollReveal key={item.title} distance={20} delay={idx * 0.06}>
                <div
                  onMouseEnter={() => {
                    setActiveIdx(idx);
                    onCursorChange?.('hover');
                  }}
                  onMouseLeave={() => {
                    setActiveIdx(null);
                    onCursorChange?.('default');
                  }}
                  className={`group p-6 sm:p-8 rounded-2xl border transition-all duration-300 relative overflow-hidden bg-[#0c0d10] ${
                    isHovered
                      ? 'border-white/30 bg-[#0f1115] shadow-2xl translate-y-[-2px]'
                      : 'border-white/8 hover:border-white/20'
                  }`}
                >
                {/* Active indicator badge: clean unboxed text */}
                <div className="flex items-center justify-between text-xs font-mono mb-5">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>{item.status}</span>
                  </div>
                  <span className="text-neutral-400">0{idx + 1}</span>
                </div>

                <div className="space-y-3">
                  <div className="text-xs font-mono text-neutral-400 uppercase tracking-wider">
                    {item.focus}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-white group-hover:text-neutral-100 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-neutral-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Technologies and State preview */}
                <div className="mt-6 pt-5 border-t border-white/6 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-neutral-400">
                    {item.technologies.map((tech, tIdx) => (
                      <React.Fragment key={tech}>
                        <span className="text-neutral-300">{tech}</span>
                        {tIdx < item.technologies.length - 1 && <span className="text-neutral-700">·</span>}
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="text-[11px] font-mono text-[#ff007f] font-bold tracking-wide">
                    {item.metricsOrState}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
        </div>
      </div>
    </section>
  );
};
