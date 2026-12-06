import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

interface ScrollFeaturesProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onCursorChange?: (mode: 'default' | 'hover') => void;
}

const sections = [
  { id: 'home', label: 'Home', num: '01' },
  { id: 'about', label: 'About', num: '02' },
  { id: 'building', label: 'Building', num: '03' },
  { id: 'work', label: 'Work', num: '04' },
  { id: 'skills', label: 'Technology', num: '05' },
  { id: 'research', label: 'Research', num: '06' },
  { id: 'journey', label: 'Journey', num: '07' },
  { id: 'interests', label: 'Interests', num: '08' },
  { id: 'resume', label: 'Resume', num: '09' },
  { id: 'contact', label: 'Contact', num: '10' }
];

export const ScrollFeatures: React.FC<ScrollFeaturesProps> = ({
  activeSection,
  onNavigate,
  onCursorChange
}) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(Math.min(100, Math.max(0, currentProgress)));
      }
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* 2. Desktop Vertical Section Scroll Rail (Right Side) */}
      <aside
        className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-end gap-3 select-none"
        aria-label="Section Scroll Navigator"
      >
        {sections.map((sec) => {
          const isActive = activeSection === sec.id;
          const isHovered = hoveredSection === sec.id;

          return (
            <div
              key={sec.id}
              className="relative flex items-center group cursor-pointer"
              onMouseEnter={() => {
                setHoveredSection(sec.id);
                onCursorChange?.('hover');
              }}
              onMouseLeave={() => {
                setHoveredSection(null);
                onCursorChange?.('default');
              }}
              onClick={() => onNavigate(sec.id)}
            >
              {/* Tooltip Label */}
              <div
                className={`absolute right-6 py-1 px-2.5 rounded-md bg-[#0a0b0d]/95 border border-white/10 text-[10px] font-mono tracking-wider text-neutral-300 pointer-events-none whitespace-nowrap transition-all duration-200 ${
                  isHovered || isActive
                    ? 'opacity-100 translate-x-0'
                    : 'opacity-0 translate-x-2'
                }`}
              >
                <span className="text-[#ccff00] font-bold mr-1.5">{sec.num}</span>
                <span className={isActive ? 'text-white font-medium' : 'text-neutral-400'}>
                  {sec.label}
                </span>
              </div>

              {/* Dot / Track Line Indicator */}
              <div className="p-1">
                <div
                  className={`transition-all duration-300 rounded-full ${
                    isActive
                      ? 'w-5 h-[2.5px] bg-[#ff007f] shadow-[0_0_8px_#ff007f]'
                      : 'w-1.5 h-1.5 bg-neutral-700 group-hover:bg-[#ccff00] group-hover:scale-125'
                  }`}
                />
              </div>
            </div>
          );
        })}
      </aside>

      {/* 3. Floating Bottom-Right Scroll-To-Top Control */}
      <div
        className={`fixed bottom-6 right-6 z-40 transition-all duration-300 ${
          showScrollTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <button
          onClick={scrollToTop}
          onMouseEnter={() => onCursorChange?.('hover')}
          onMouseLeave={() => onCursorChange?.('default')}
          className="group relative flex items-center justify-center w-11 h-11 rounded-full bg-[#0d0e12]/90 hover:bg-[#14161c] border border-white/10 hover:border-[#ff007f]/40 backdrop-blur-md shadow-2xl text-neutral-300 hover:text-white transition-all cursor-pointer"
          title="Scroll to top"
          aria-label="Scroll back to top"
        >
          {/* Circular SVG Progress Ring */}
          <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none p-0.5">
            <circle
              cx="20"
              cy="20"
              r="18"
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="2"
            />
            <circle
              cx="20"
              cy="20"
              r="18"
              fill="none"
              stroke="#ff007f"
              strokeWidth="2"
              strokeDasharray={113}
              strokeDashoffset={113 - (113 * scrollProgress) / 100}
              strokeLinecap="round"
              className="transition-all duration-100 ease-out"
            />
          </svg>

          <ArrowUp className="w-4 h-4 text-neutral-300 group-hover:text-white group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </div>
    </>
  );
};
