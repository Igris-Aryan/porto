import React, { useState } from 'react';
import { ArrowUpRight, Copy, Check, Mail } from 'lucide-react';
import { socialsData } from '../data/socials';
import { ScrollReveal } from './ScrollReveal';

interface ContactProps {
  onCursorChange?: (mode: 'default' | 'hover' | 'link') => void;
}

export const Contact: React.FC<ContactProps> = ({ onCursorChange }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(socialsData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 border-t border-white/5 relative bg-[#07080a]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Massive Editorial Typography (7 cols) */}
          <ScrollReveal className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2.5 text-xs font-mono tracking-widest text-neutral-400 uppercase">
              <span className="w-2 h-2 bg-[#ff007f] shadow-[0_0_8px_#ff007f] rounded-xs" />
              <span>10 / INITIATE CONVERGENCE</span>
            </div>

            <h2 className="text-5xl sm:text-7xl md:text-8xl font-display font-extrabold text-white tracking-tight leading-[0.9] uppercase">
              {socialsData.closingStatement.headline.map((line, idx) => (
                <span key={idx} className={`block ${idx === 2 ? 'text-[#ccff00]' : ''}`}>
                  {line}
                </span>
              ))}
            </h2>

            <div className="pt-4 space-y-2 max-w-lg">
              <p className="text-xl sm:text-2xl text-neutral-200 font-light">
                {socialsData.closingStatement.subtext}
              </p>
              <p className="text-sm text-neutral-400 leading-relaxed font-light">
                {socialsData.closingStatement.invitation}
              </p>
            </div>
          </ScrollReveal>

          {/* Right Column: Verified Direct Touchpoints (5 cols) */}
          <ScrollReveal direction="left" delay={0.15} className="lg:col-span-5 space-y-6 pt-4 lg:pt-16">
            {/* Primary Email Quick Action Card */}
            <div className="p-6 sm:p-8 rounded-2xl border border-white/10 bg-[#0c0d11] space-y-5 shadow-2xl">
              <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
                <span className="flex items-center gap-2 text-white font-medium">
                  <Mail className="w-4 h-4 text-[#ff007f]" />
                  PRIMARY COMMUNICATION
                </span>
                <span className="text-[#ccff00] font-bold flex items-center gap-1.5 shadow-[0_0_8px_rgba(204,255,0,0.15)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ccff00] animate-pulse" />
                  Direct
                </span>
              </div>

              <div>
                <a
                  href={`mailto:${socialsData.email}`}
                  onMouseEnter={() => onCursorChange?.('hover')}
                  onMouseLeave={() => onCursorChange?.('default')}
                  className="text-base sm:text-lg font-mono text-white hover:text-[#ccff00] transition-colors break-all block"
                >
                  {socialsData.email}
                </a>
                <p className="text-xs text-neutral-400 mt-2 font-light">
                  Direct email for engineering positions, academic research collaborations, and systems architecture dialogue.
                </p>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <a
                  href={`mailto:${socialsData.email}`}
                  onMouseEnter={() => onCursorChange?.('hover')}
                  onMouseLeave={() => onCursorChange?.('default')}
                  className="flex-1 py-3 px-4 text-xs font-mono text-center tracking-wider text-white bg-neutral-900 hover:bg-[#ff007f] hover:text-black hover:font-bold border border-white/15 hover:border-[#ff007f] hover:shadow-[0_0_20px_rgba(255,0,127,0.4)] rounded-xl transition-all cursor-pointer"
                >
                  COMPOSE EMAIL →
                </a>

                <button
                  onClick={handleCopyEmail}
                  onMouseEnter={() => onCursorChange?.('hover')}
                  onMouseLeave={() => onCursorChange?.('default')}
                  className="p-3 text-neutral-300 hover:text-white border border-white/10 hover:border-white/30 rounded-xl transition-colors shrink-0"
                  title="Copy email address"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Social / Technical Platforms */}
            <div className="space-y-3">
              {socialsData.links.filter(l => l.type === 'link').map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => onCursorChange?.('link')}
                  onMouseLeave={() => onCursorChange?.('default')}
                  className="group p-5 rounded-xl border border-white/8 bg-[#090a0d] hover:border-[#ff007f]/40 hover:shadow-[0_0_20px_rgba(255,0,127,0.08)] transition-all flex items-center justify-between"
                >
                  <div>
                    <div className="text-xs font-mono text-neutral-400 group-hover:text-[#ccff00] transition-colors font-medium">
                      {link.label}
                    </div>
                    <div className="text-sm font-medium text-white">
                      {link.displayValue}
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-neutral-500 group-hover:text-[#ccff00] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
