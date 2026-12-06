import React from 'react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { InteractiveCharacter } from './InteractiveCharacter';
import { profileData } from '../data/profile';
import { playUiClick, playUiHover } from '../utils/audio';

interface HeroProps {
  onExploreWork: () => void;
  onAboutMe: () => void;
  onCursorChange?: (mode: 'default' | 'hover' | 'link' | 'drag') => void;
  currentSection?: string;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreWork,
  onAboutMe,
  onCursorChange,
  currentSection = 'home'
}) => {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden"
    >
      {/* Subtle grid background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      {/* Funky Dual Ambient Aura: HOT PINK + ELECTRIC CHARTREUSE */}
      <div className="absolute -top-32 left-1/3 -translate-x-1/2 w-[500px] h-[320px] bg-[#ff007f]/10 blur-[140px] pointer-events-none" />
      <div className="absolute -top-24 right-1/4 w-[450px] h-[300px] bg-[#ccff00]/8 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-14 items-center">
          {/* Left Column: Typographic Powerhouse (7 cols on lg) - Priority z-20 */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 relative z-20 min-w-0">
            {/* Status indicator: Unboxed clean metadata per anti-slop rules */}
            <div className="flex items-center gap-2.5 text-xs font-mono tracking-wider text-neutral-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>{profileData.status.label}</span>
              <span className="text-neutral-600 hidden sm:inline">·</span>
              <span className="text-neutral-400 hidden sm:inline">{profileData.degree}</span>
            </div>

            {/* Elegant, Balanced Name Typography */}
            <div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-display font-bold tracking-tight text-white leading-[1.05] uppercase">
                {profileData.firstName}{' '}
                <span className="text-neutral-400">
                  {profileData.lastName}
                </span>
              </h1>
            </div>

            {/* Role & Core Focus (Clean unboxed metadata) */}
            <div className="space-y-3 pt-2">
              <div className="text-base sm:text-lg font-medium text-neutral-300">
                {profileData.role}
              </div>
              <div className="flex flex-wrap items-center gap-x-2 text-xs sm:text-sm font-mono text-neutral-400">
                <span>Cybersecurity</span>
                <span className="text-neutral-600">·</span>
                <span>AI</span>
                <span className="text-neutral-600">·</span>
                <span>Software</span>
                <span className="text-neutral-600">·</span>
                <span>Research</span>
                <span className="text-neutral-600">·</span>
                <span>Systems</span>
              </div>
            </div>

            {/* Statement */}
            <p className="text-base sm:text-lg md:text-xl text-neutral-300 max-w-xl font-light leading-relaxed">
              "{profileData.statement}"
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => {
                  playUiClick();
                  onExploreWork();
                }}
                onMouseEnter={() => {
                  playUiHover();
                  onCursorChange?.('hover');
                }}
                onMouseLeave={() => onCursorChange?.('default')}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 text-xs sm:text-sm font-medium tracking-wide text-white bg-neutral-900 hover:bg-[#ff007f] hover:text-black hover:font-bold border border-white/20 hover:border-[#ff007f] hover:shadow-[0_0_24px_rgba(255,0,127,0.45)] rounded-xl transition-all duration-200 cursor-pointer"
              >
                <span>EXPLORE WORK</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:text-black" />
              </button>

              <button
                onClick={() => {
                  playUiClick();
                  onAboutMe();
                }}
                onMouseEnter={() => {
                  playUiHover();
                  onCursorChange?.('hover');
                }}
                onMouseLeave={() => onCursorChange?.('default')}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-medium tracking-wide text-neutral-300 hover:text-[#ccff00] hover:border-[#ccff00]/40 border border-white/10 hover:shadow-[0_0_15px_rgba(204,255,0,0.2)] rounded-xl transition-all duration-200 cursor-pointer"
              >
                <span>ABOUT ME</span>
              </button>
            </div>
          </div>

          {/* Right Column: 3D Digital Twin (5 cols on lg) */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-center relative z-10 min-w-0">
            <InteractiveCharacter
              currentSection={currentSection}
              size="hero"
              onHoverStateChange={(isHovered) => {
                if (isHovered) {
                  onCursorChange?.('drag');
                } else {
                  onCursorChange?.('default');
                }
              }}
            />
            {/* Minimal interaction prompt */}
            <div className="mt-3 text-[11px] font-mono text-neutral-400 tracking-wider text-center">
              [ MOVE CURSOR TO ORIENT · HOVER TO INSPECT ]
            </div>
          </div>
        </div>

        {/* Interactive scroll down button */}
        <button
          onClick={onAboutMe}
          onMouseEnter={() => onCursorChange?.('hover')}
          onMouseLeave={() => onCursorChange?.('default')}
          className="absolute bottom-2 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-[10px] font-mono tracking-widest text-neutral-400 hover:text-[#ccff00] transition-colors cursor-pointer group"
          aria-label="Scroll down to About section"
        >
          <span className="group-hover:tracking-[0.2em] transition-all">SCROLL</span>
          <ArrowDown className="w-3.5 h-3.5 text-[#ccff00] shadow-[0_0_8px_#ccff00] animate-bounce" />
        </button>
      </div>
    </section>
  );
};
