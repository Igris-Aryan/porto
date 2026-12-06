import React, { useState, useEffect } from 'react';

export const ReadingProgressBar: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let ticking = false;

    const updateProgress = () => {
      const docHeight = Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight,
        document.documentElement.offsetHeight,
        document.body.offsetHeight
      );
      const windowHeight = window.innerHeight;
      const totalScrollable = docHeight - windowHeight;

      if (totalScrollable > 0) {
        const currentScroll = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
        const currentPercent = Math.min(100, Math.max(0, (currentScroll / totalScrollable) * 100));
        setProgress(currentPercent);
        setIsVisible(currentScroll > 15);
      }
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateProgress);
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    updateProgress();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <div
      role="progressbar"
      aria-valuenow={Math.round(progress)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Reading journey progress"
      className="fixed top-0 left-0 right-0 z-[100] h-[2.5px] pointer-events-none select-none bg-white/[0.04]"
    >
      {/* Active progress fill */}
      <div
        className="relative h-full bg-gradient-to-r from-[#ff007f] via-[#ec4899] to-[#ccff00] transition-[width] duration-100 ease-out shadow-[0_0_10px_rgba(255,0,127,0.5)]"
        style={{ width: `${progress}%` }}
      >
        {/* Luminous Leading Head / Energy Spark */}
        {progress > 0 && progress < 100 && (
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-[4px] bg-[#ccff00] rounded-full shadow-[0_0_12px_3px_#ccff00,0_0_20px_6px_#ff007f]" />
        )}
      </div>

      {/* Floating Micro Percentage Readout (Subtle and minimal) */}
      <div
        className={`fixed top-3 right-4 pointer-events-none transition-all duration-300 font-mono text-[10px] tracking-widest uppercase py-0.5 px-2 rounded bg-[#0a0b0e]/90 border border-white/10 text-neutral-400 backdrop-blur-xs ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
        }`}
      >
        <span className="text-[#ff007f] font-bold mr-1">JOURNEY</span>
        <span className="text-[#ccff00] font-bold">{Math.round(progress)}%</span>
      </div>
    </div>
  );
};
