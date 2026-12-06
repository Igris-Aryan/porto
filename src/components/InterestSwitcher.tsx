import React, { useState, useEffect } from 'react';
import { playUiClick, playUiHover } from '../utils/audio';

const interests = [
  {
    title: "ARTIFICIAL INTELLIGENCE",
    tagline: "Exploring neural architectures, anomaly classification & intelligence pipelines.",
    discipline: "Machine Learning & Perception"
  },
  {
    title: "CYBERSECURITY",
    tagline: "Investigating threat topologies, smart grid defenses & zero-trust boundaries.",
    discipline: "Cyber-Physical System Security"
  },
  {
    title: "SOFTWARE ENGINEERING",
    tagline: "Engineering deterministic APIs, concurrent streams & resilient architectures.",
    discipline: "Distributed Software Systems"
  },
  {
    title: "SYSTEMS",
    tagline: "Dissecting memory models, POSIX kernels, low-level drivers & network stacks.",
    discipline: "Low-Level Computing"
  },
  {
    title: "RESEARCH",
    tagline: "Formulating threat hypotheses, empirical experiments & technical papers.",
    discipline: "Scientific Inquiry"
  },
  {
    title: "AUTOMATION",
    tagline: "Designing edge physical surveillance nodes & automated telemetry triggers.",
    discipline: "Autonomous Operations"
  },
  {
    title: "EMERGING TECHNOLOGY",
    tagline: "Synthesizing cross-disciplinary friction points into functional prototypes.",
    discipline: "Applied Computing"
  }
];

interface InterestSwitcherProps {
  onCursorChange?: (mode: 'default' | 'hover') => void;
}

export const InterestSwitcher: React.FC<InterestSwitcherProps> = ({ onCursorChange }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % interests.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [isPaused]);

  const current = interests[currentIndex];

  return (
    <div
      className="border-t border-b border-white/8 py-10 my-16 bg-[#0a0b0d]/50"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-xs font-mono tracking-widest text-neutral-400 uppercase">
              <span className="inline-block w-2 h-2 bg-[#ff007f] shadow-[0_0_8px_#ff007f] rounded-xs" />
              <span>I'M INTERESTED IN</span>
              <span className="text-neutral-600">/</span>
              <span className="text-[#ccff00] font-bold">
                0{currentIndex + 1} OF 0{interests.length}
              </span>
            </div>

            {/* Large Editorial Headline */}
            <div className="overflow-hidden min-h-[44px] sm:min-h-[58px]">
              <h2
                key={current.title}
                className="text-2xl sm:text-4xl md:text-5xl font-display font-bold tracking-tight text-white transition-all duration-500 transform translate-y-0"
              >
                {current.title}
              </h2>
            </div>

            <p className="text-sm sm:text-base text-neutral-400 max-w-xl">
              {current.tagline}
            </p>
          </div>

          {/* Interactive Navigation dots / selector */}
          <div className="flex items-center gap-1.5">
            {interests.map((item, idx) => (
              <button
                key={item.title}
                onClick={() => {
                  playUiClick();
                  setCurrentIndex(idx);
                }}
                onMouseEnter={() => {
                  playUiHover();
                  onCursorChange?.('hover');
                }}
                onMouseLeave={() => onCursorChange?.('default')}
                className={`group h-8 px-2 flex items-center justify-center transition-all cursor-pointer ${
                  idx === currentIndex ? 'text-white' : 'text-neutral-400 hover:text-neutral-300'
                }`}
                title={item.title}
              >
                <span
                  className={`block transition-all duration-300 rounded-full ${
                    idx === currentIndex
                      ? 'w-6 h-[2.5px] bg-[#ccff00] shadow-[0_0_8px_#ccff00]'
                      : 'w-2 h-[1.5px] bg-neutral-700 group-hover:bg-[#ff007f]'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
