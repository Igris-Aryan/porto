import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Download, Command } from 'lucide-react';
import { playUiClick, playUiHover } from '../utils/audio';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenResume: () => void;
  onOpenCommandPalette?: () => void;
  onCursorChange?: (mode: 'default' | 'hover' | 'link') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenResume,
  onOpenCommandPalette,
  onCursorChange
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow || '';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { id: 'about', label: 'About' },
    { id: 'building', label: 'Building' },
    { id: 'work', label: 'Work' },
    { id: 'skills', label: 'Technology' },
    { id: 'research', label: 'Research' },
    { id: 'journey', label: 'Journey' },
    { id: 'interests', label: 'Interests' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleLinkClick = (id: string) => {
    playUiClick();
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'py-3 bg-[#08090a]/85 backdrop-blur-md border-b border-white/8 shadow-2xl'
            : 'py-6 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 flex items-center justify-between">
          {/* Zone 1: Single text wordmark */}
          <button
            onClick={() => handleLinkClick('home')}
            onMouseEnter={() => onCursorChange?.('hover')}
            onMouseLeave={() => onCursorChange?.('default')}
            className="group text-left text-base sm:text-lg font-bold font-display tracking-tight text-white transition-opacity hover:opacity-80"
          >
            ARYAN KAUSHAL
          </button>

          {/* Zone 2: Clean 4-6 text navigation links */}
          <nav className="hidden lg:flex items-center gap-7 text-xs font-medium tracking-wider uppercase text-neutral-400">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  onMouseEnter={() => {
                    playUiHover();
                    onCursorChange?.('hover');
                  }}
                  onMouseLeave={() => onCursorChange?.('default')}
                  className={`relative py-1 transition-colors hover:text-white ${
                    isActive ? 'text-white' : 'text-neutral-400'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#ff007f] to-[#ccff00] rounded-full shadow-[0_0_8px_rgba(255,0,127,0.8)]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1-2 primary actions */}
          <div className="flex items-center gap-2.5">
            {onOpenCommandPalette && (
              <button
                onClick={() => {
                  playUiClick();
                  onOpenCommandPalette();
                }}
                onMouseEnter={() => {
                  playUiHover();
                  onCursorChange?.('hover');
                }}
                onMouseLeave={() => onCursorChange?.('default')}
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-mono text-neutral-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-lg transition-all cursor-pointer"
                title="Command Palette (Cmd + K)"
              >
                <Command className="w-3.5 h-3.5 text-[#ff007f]" />
                <span className="text-[11px] text-neutral-400">⌘K</span>
              </button>
            )}

            <a
              href="/aryan-portfolio.zip"
              download="aryan-portfolio.zip"
              onClick={() => playUiClick()}
              onMouseEnter={() => {
                playUiHover();
                onCursorChange?.('hover');
              }}
              onMouseLeave={() => onCursorChange?.('default')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono tracking-wider text-neutral-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#ccff00]/40 rounded-lg transition-all"
              title="Download entire standalone portfolio as a ZIP file"
            >
              <Download className="w-3.5 h-3.5 text-[#ccff00]" />
              <span className="hidden sm:inline">ZIP CODE</span>
              <span className="sm:hidden">ZIP</span>
            </a>

            <button
              onClick={() => {
                playUiClick();
                onOpenResume();
              }}
              onMouseEnter={() => {
                playUiHover();
                onCursorChange?.('hover');
              }}
              onMouseLeave={() => onCursorChange?.('default')}
              className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-mono tracking-wider text-neutral-300 hover:text-white border border-white/10 hover:border-white/30 rounded-lg transition-all cursor-pointer"
            >
              <span>RESUME</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400" />
            </button>

            <button
              onClick={() => handleLinkClick('contact')}
              onMouseEnter={() => {
                playUiHover();
                onCursorChange?.('hover');
              }}
              onMouseLeave={() => onCursorChange?.('default')}
              className="px-4 py-1.5 text-xs font-medium tracking-wide text-white bg-neutral-900 hover:bg-[#ff007f] hover:text-black hover:font-bold border border-white/15 hover:border-[#ff007f] hover:shadow-[0_0_16px_rgba(255,0,127,0.4)] rounded-lg transition-all cursor-pointer"
            >
              Let's Build
            </button>

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-neutral-400 hover:text-white focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Minimal Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-[#08090a]/95 backdrop-blur-xl flex flex-col justify-between p-8 pt-28 lg:hidden animate-in fade-in duration-200">
          <div className="space-y-6">
            <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-500">
              Navigation Index
            </span>
            <div className="flex flex-col space-y-4">
              {navLinks.map((link, idx) => (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className="flex items-baseline justify-between text-left group"
                >
                  <span className="text-2xl font-display font-medium text-neutral-200 group-hover:text-white">
                    {link.label}
                  </span>
                  <span className="text-xs font-mono text-neutral-600 group-hover:text-[#ccff00]">
                    0{idx + 1}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 space-y-4">
            <a
              href="/aryan-portfolio.zip"
              download="aryan-portfolio.zip"
              className="w-full py-3 px-4 flex items-center justify-between text-sm font-mono border border-[#ff007f]/40 rounded-xl text-white bg-[#ff007f]/15"
            >
              <div className="flex items-center gap-2">
                <Download className="w-4 h-4 text-[#ccff00]" />
                <span>DOWNLOAD PORTFOLIO (.ZIP)</span>
              </div>
              <span className="text-xs text-neutral-400">3.6 MB</span>
            </a>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full py-3 px-4 flex items-center justify-between text-sm font-mono border border-white/15 rounded-xl text-white bg-neutral-900"
            >
              <span>VIEW RESUME (PDF)</span>
              <ArrowUpRight className="w-4 h-4 text-neutral-400" />
            </button>
            <div className="text-xs font-mono text-neutral-500 text-center">
              aryankaushal269@gmail.com
            </div>
          </div>
        </div>
      )}
    </>
  );
};
