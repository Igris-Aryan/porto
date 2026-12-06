import React from 'react';
import { profileData } from '../data/profile';
import { ScrollReveal } from './ScrollReveal';

interface TimelineProps {
  onCursorChange?: (mode: 'default' | 'hover') => void;
}

export const Timeline: React.FC<TimelineProps> = ({ onCursorChange }) => {
  return (
    <section id="journey" className="py-24 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <div className="flex items-center gap-2.5 text-xs font-mono tracking-widest text-neutral-400 uppercase mb-3">
                <span className="w-2 h-2 bg-[#ccff00] shadow-[0_0_8px_#ccff00] rounded-xs" />
                <span>07 / TRAJECTORY</span>
              </div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-white tracking-tight">
                ENGINEERING<br />
                <span className="text-[#ff007f]">CHRONICLE.</span>
              </h2>
            </div>
            <p className="text-sm font-mono text-neutral-400 max-w-sm">
              A purposeful trajectory moving from computational foundations to defensive research and mission-critical systems.
            </p>
          </div>
        </ScrollReveal>

        {/* Elegant Vertical Timeline */}
        <div className="relative border-l border-white/10 ml-4 sm:ml-8 md:ml-12 pl-8 sm:pl-12 space-y-16">
          {profileData.journey.map((item, idx) => {
            const isNext = item.year === 'NEXT';

            return (
              <ScrollReveal key={item.year} distance={20} delay={idx * 0.05}>
                <div
                  className="relative group"
                  onMouseEnter={() => onCursorChange?.('hover')}
                  onMouseLeave={() => onCursorChange?.('default')}
                >
                {/* Timeline node marker */}
                <div
                  className={`absolute -left-[41px] sm:-left-[57px] top-1.5 w-5 h-5 rounded-full border flex items-center justify-center transition-all duration-300 ${
                    isNext
                      ? 'border-[#ff007f] bg-[#ff007f]/20 shadow-[0_0_15px_rgba(255,0,127,0.5)]'
                      : 'border-white/30 bg-[#08090a] group-hover:border-[#ccff00]'
                  }`}
                >
                  <div
                    className={`w-2 h-2 rounded-full ${
                      isNext ? 'bg-[#ff007f] animate-ping' : 'bg-neutral-400 group-hover:bg-[#ccff00]'
                    }`}
                  />
                </div>

                {/* Content Block */}
                <div className="p-6 sm:p-8 rounded-2xl border border-white/8 bg-[#0b0c0f] group-hover:border-white/20 transition-all max-w-3xl">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <span
                      className={`text-2xl sm:text-3xl font-display font-bold tracking-tight ${
                        isNext ? 'text-[#ff007f]' : 'text-white'
                      }`}
                    >
                      {item.year}
                    </span>
                    <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider">
                      {item.title}
                    </span>
                  </div>

                  <p className="text-base text-neutral-300 leading-relaxed font-light mb-4">
                    {item.description}
                  </p>

                  {/* Clean unboxed tags */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-neutral-400">
                    {item.tags.map((tag, tIdx) => (
                      <React.Fragment key={tag}>
                        <span className="text-neutral-400">{tag}</span>
                        {tIdx < item.tags.length - 1 && <span className="text-neutral-700">·</span>}
                      </React.Fragment>
                    ))}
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
