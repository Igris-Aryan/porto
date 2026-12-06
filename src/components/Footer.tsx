import React from 'react';
import { ArrowUp } from 'lucide-react';

interface FooterProps {
  onBackToTop: () => void;
  onCursorChange?: (mode: 'default' | 'hover') => void;
}

export const Footer: React.FC<FooterProps> = ({ onBackToTop, onCursorChange }) => {
  return (
    <footer className="border-t border-white/8 py-12 bg-[#060708] text-neutral-400">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="text-base font-display font-bold text-white tracking-tight">
              ARYAN KAUSHAL
            </div>
            <p className="text-xs font-mono text-neutral-400">
              Computer Science Engineering · Intelligent Software & Secure Systems
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-mono">
            <span>© 2026 ARYAN KAUSHAL</span>
            <span className="text-neutral-700">·</span>
            <span className="text-neutral-400">DESIGNED WITH RESTRAINT</span>
            <span className="text-neutral-700">·</span>
            <button
              onClick={onBackToTop}
              onMouseEnter={() => onCursorChange?.('hover')}
              onMouseLeave={() => onCursorChange?.('default')}
              className="inline-flex items-center gap-1.5 text-white hover:text-[#ccff00] transition-colors cursor-pointer"
            >
              <span>BACK TO TOP</span>
              <ArrowUp className="w-3.5 h-3.5 text-[#ccff00]" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
