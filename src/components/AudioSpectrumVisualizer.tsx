import React, { useEffect, useState, useRef } from 'react';
import { isSfxEnabled } from '../utils/audio';

interface AudioSpectrumVisualizerProps {
  barsCount?: number;
}

export const AudioSpectrumVisualizer: React.FC<AudioSpectrumVisualizerProps> = ({ barsCount = 8 }) => {
  const [levels, setLevels] = useState<number[]>(new Array(barsCount).fill(0.15));
  const activeBoostRef = useRef<number>(0);

  useEffect(() => {
    // Listen for audio triggers or UI events to boost spectrum
    const handleAudioPulse = () => {
      activeBoostRef.current = 1.0;
    };

    window.addEventListener('click', handleAudioPulse, { passive: true });
    window.addEventListener('keydown', handleAudioPulse, { passive: true });
    window.addEventListener('mousemove', () => {
      if (activeBoostRef.current < 0.25) activeBoostRef.current = 0.25;
    }, { passive: true });

    let animId: number;
    let phase = 0;

    const loop = () => {
      phase += 0.08;
      const boost = activeBoostRef.current;
      activeBoostRef.current = Math.max(0, activeBoostRef.current * 0.92);

      const isMuted = !isSfxEnabled();

      setLevels(prev => prev.map((_, i) => {
        if (isMuted) return 0.08;
        // Natural organic oscillation + audio boost impulse
        const base = Math.sin(phase + i * 0.7) * 0.2 + 0.25;
        const impulse = boost * (Math.sin(phase * 2 + i * 1.2) * 0.4 + 0.6);
        return Math.min(1.0, Math.max(0.1, base + impulse));
      }));

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('click', handleAudioPulse);
      window.removeEventListener('keydown', handleAudioPulse);
    };
  }, [barsCount]);

  return (
    <div 
      className="flex items-end gap-[2px] h-3 px-1 py-0.5 select-none"
      title={isSfxEnabled() ? "Audio Spectrum Visualizer: Active" : "Audio Spectrum Visualizer: Muted"}
      aria-hidden="true"
    >
      {levels.map((level, i) => (
        <span
          key={i}
          className="w-[2px] rounded-full transition-[height] duration-75"
          style={{
            height: `${Math.round(level * 100)}%`,
            backgroundColor: level > 0.6 ? '#ccff00' : level > 0.3 ? '#ff007f' : 'rgba(255,255,255,0.35)'
          }}
        />
      ))}
    </div>
  );
};
