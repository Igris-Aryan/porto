import React, { useState } from 'react';
import { ArrowUpRight, Shield, Cpu, Code2, Terminal, Camera, Check, Sparkles } from 'lucide-react';
import { profileData } from '../data/profile';
import { useAryanPhoto } from '../context/PhotoContext';
import { HolographicBadge } from './HolographicBadge';
import { ScrollReveal } from './ScrollReveal';
import { playUiClick, playUiHover } from '../utils/audio';

interface AboutProps {
  onExploreWork: () => void;
  onCursorChange?: (mode: 'default' | 'hover' | 'link') => void;
}

export const About: React.FC<AboutProps> = ({ onExploreWork, onCursorChange }) => {
  const { photoUrl, isCustomPhoto, openFilePicker } = useAryanPhoto();
  const [viewMode, setViewMode] = useState<'portrait' | 'badge'>('portrait');

  return (
    <section id="about" className="py-24 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        {/* Section Header */}
        <div className="flex items-center gap-3 text-xs font-mono tracking-widest text-neutral-400 uppercase mb-8">
          <span className="w-2 h-2 bg-[#ff007f] shadow-[0_0_8px_#ff007f] rounded-xs" />
          <span>02 / PHILOSOPHY & PERSPECTIVE</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Prose */}
          <ScrollReveal className="lg:col-span-7 space-y-8">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold tracking-tight text-white leading-[1.05]">
              A LITTLE<br />
              <span className="text-[#ccff00]">ABOUT ME.</span>
            </h2>

            <p className="text-xl sm:text-2xl text-neutral-200 font-light leading-snug">
              {profileData.aboutEditorial.lead}
            </p>

            <div className="space-y-4 text-base text-neutral-400 leading-relaxed font-normal">
              {profileData.aboutEditorial.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Mindset Pillars */}
            <div className="pt-6 border-t border-white/10 space-y-4">
              <span className="text-xs font-mono tracking-wider text-neutral-400 uppercase block">
                ENGINEERING MINDSET & DISCIPLINE
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {profileData.aboutEditorial.mindset.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl border border-white/10 bg-[#0d0e11] hover:border-[#ff007f]/40 hover:shadow-[0_0_15px_rgba(255,0,127,0.15)] transition-all"
                  >
                    <div className="text-xs font-mono text-[#ff007f] font-bold mb-1">0{idx + 1}</div>
                    <div className="text-sm text-neutral-300 font-medium">{item}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onExploreWork}
                onMouseEnter={() => onCursorChange?.('hover')}
                onMouseLeave={() => onCursorChange?.('default')}
                className="inline-flex items-center gap-2 text-xs font-mono tracking-wider text-white hover:text-[#ccff00] transition-colors group"
              >
                <span>SEE PROTOTYPES & CODE</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ccff00]" />
              </button>
            </div>
          </ScrollReveal>

          {/* Right Column: Physical Reference & Identity Artifact */}
          <ScrollReveal direction="left" delay={0.15} className="lg:col-span-5 space-y-4">
            {/* View Mode Switcher */}
            <div className="flex items-center justify-between px-1 text-xs font-mono">
              <span className="text-neutral-500 uppercase tracking-wider text-[11px]">VERIFIED ARTIFACT</span>
              <div className="flex items-center gap-1 p-0.5 bg-black/50 border border-white/10 rounded-lg">
                <button
                  onClick={() => {
                    playUiClick();
                    setViewMode('portrait');
                  }}
                  onMouseEnter={() => {
                    playUiHover();
                    onCursorChange?.('hover');
                  }}
                  onMouseLeave={() => onCursorChange?.('default')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors cursor-pointer ${
                    viewMode === 'portrait'
                      ? 'bg-white/15 text-white font-medium shadow-xs'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  PORTRAIT
                </button>
                <button
                  onClick={() => {
                    playUiClick();
                    setViewMode('badge');
                  }}
                  onMouseEnter={() => {
                    playUiHover();
                    onCursorChange?.('hover');
                  }}
                  onMouseLeave={() => onCursorChange?.('default')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors cursor-pointer flex items-center gap-1 ${
                    viewMode === 'badge'
                      ? 'bg-[#ff007f]/20 border border-[#ff007f]/60 text-white font-medium shadow-[0_0_12px_rgba(255,0,127,0.3)]'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  <Sparkles className="w-2.5 h-2.5 text-[#ccff00]" />
                  <span>3D HOLO ID</span>
                </button>
              </div>
            </div>

            {viewMode === 'badge' ? (
              <HolographicBadge onCursorChange={onCursorChange} />
            ) : (
              <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0d0e11] p-3 shadow-2xl">
                {/* Image Frame with Editorial Matte */}
                <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-black group">
                  <img
                    src={photoUrl}
                    alt="Aryan Kaushal Reference Portrait"
                    className="w-full h-full object-cover filter grayscale contrast-115 transition-transform duration-700 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />

                  {/* Subtle vignette overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

                  {/* Corner hairline guides */}
                  <div className="absolute top-3 left-3 text-[10px] font-mono text-white/70 bg-black/60 backdrop-blur-xs px-2 py-0.5 rounded border border-white/10">
                    {isCustomPhoto ? 'EXACT ATTACHED PHOTO' : 'REF. ID: ARYAN-2026'}
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-neutral-300">
                    <span>COMPUTER SCIENCE ENGINEER</span>
                    <span className="text-[#ccff00] font-bold">BUILDER</span>
                  </div>
                </div>
              </div>
            )}

              {/* Exact Photo Selector Action */}
              <div className="mt-3">
                <button
                  onClick={openFilePicker}
                  onMouseEnter={() => onCursorChange?.('hover')}
                  onMouseLeave={() => onCursorChange?.('default')}
                  className={`w-full py-2 px-3 rounded-lg border text-xs font-mono flex items-center justify-center gap-2 transition-all ${
                    isCustomPhoto
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20'
                      : 'border-white/15 bg-white/5 hover:bg-white/10 text-neutral-200 hover:text-white'
                  }`}
                >
                  {isCustomPhoto ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>EXACT ATTACHED PHOTO LOADED (CLICK TO CHANGE)</span>
                    </>
                  ) : (
                    <>
                      <Camera className="w-3.5 h-3.5 text-[#ccff00]" />
                      <span>LOAD EXACT PHOTO (WHATSAPP IMAGE...)</span>
                    </>
                  )}
                </button>
              </div>

              {/* Identity Metadata Table below image */}
              <div className="mt-4 px-2 py-2 space-y-2 border-t border-white/8 text-xs font-mono">
                <div className="flex items-center justify-between text-neutral-400">
                  <span>FOCUS:</span>
                  <span className="text-white">Security · Intelligence · Systems</span>
                </div>
                <div className="flex items-center justify-between text-neutral-400">
                  <span>LOCATION:</span>
                  <span className="text-white">India / Global Collaboration</span>
                </div>
                <div className="flex items-center justify-between text-neutral-400">
                  <span>STATUS:</span>
                  <span className="text-emerald-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Available for Work
                  </span>
                </div>
              </div>

            {/* Micro Discipline Matrix */}
            <div className="grid grid-cols-4 gap-2 text-center">
              <div className="p-3 rounded-lg border border-white/5 bg-[#0a0b0d]">
                <Shield className="w-4 h-4 text-neutral-400 mx-auto mb-1" />
                <div className="text-[10px] font-mono text-neutral-400">SECURITY</div>
              </div>
              <div className="p-3 rounded-lg border border-white/5 bg-[#0a0b0d]">
                <Cpu className="w-4 h-4 text-neutral-400 mx-auto mb-1" />
                <div className="text-[10px] font-mono text-neutral-400">AI / ML</div>
              </div>
              <div className="p-3 rounded-lg border border-white/5 bg-[#0a0b0d]">
                <Code2 className="w-4 h-4 text-neutral-400 mx-auto mb-1" />
                <div className="text-[10px] font-mono text-neutral-400">SOFTWARE</div>
              </div>
              <div className="p-3 rounded-lg border border-white/5 bg-[#0a0b0d]">
                <Terminal className="w-4 h-4 text-neutral-400 mx-auto mb-1" />
                <div className="text-[10px] font-mono text-neutral-400">SYSTEMS</div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
