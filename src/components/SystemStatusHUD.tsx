import React, { useState, useEffect } from 'react';
import { Terminal, Command, Volume2, VolumeX, Radio, Sparkles } from 'lucide-react';
import { isSfxEnabled, setSfxEnabled, playSuccessChord, playUiClick, playUiHover, getAudioConfig } from '../utils/audio';
import { AudioSpectrumVisualizer } from './AudioSpectrumVisualizer';
import { getAmbientMode, setAmbientMode, AmbientVisualMode } from './AmbientCanvas';

interface SystemStatusHUDProps {
  onOpenCommandPalette: () => void;
  onOpenTerminal: () => void;
  onCursorChange?: (mode: 'default' | 'hover') => void;
}

export const SystemStatusHUD: React.FC<SystemStatusHUDProps> = ({
  onOpenCommandPalette,
  onOpenTerminal,
  onCursorChange
}) => {
  const [timeStr, setTimeStr] = useState('');
  const [soundActive, setSoundActive] = useState(isSfxEnabled());

  useEffect(() => {
    const handleConfigChange = (e: Event) => {
      const custom = e as CustomEvent;
      if (custom.detail) {
        setSoundActive(custom.detail.enabled);
      } else {
        setSoundActive(isSfxEnabled());
      }
    };

    window.addEventListener('aryan-audio-config-changed', handleConfigChange);
    return () => window.removeEventListener('aryan-audio-config-changed', handleConfigChange);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      // Formatted in IST (Asia/Kolkata)
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      };
      const formatter = new Intl.DateTimeFormat([], options);
      setTimeStr(formatter.format(now));
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  const [visualMode, setVisualMode] = useState<AmbientVisualMode>(getAmbientMode());

  useEffect(() => {
    const handleVisualChange = (e: Event) => {
      const custom = e as CustomEvent;
      if (custom.detail) setVisualMode(custom.detail);
    };
    window.addEventListener('aryan-visual-mode-changed', handleVisualChange);
    return () => window.removeEventListener('aryan-visual-mode-changed', handleVisualChange);
  }, []);

  const cycleVisualMode = () => {
    playUiClick();
    const modes: AmbientVisualMode[] = ['neural', 'grid', 'minimal'];
    const next = modes[(modes.indexOf(visualMode) + 1) % modes.length];
    setVisualMode(next);
    setAmbientMode(next);
  };

  const toggleSound = () => {
    const next = !soundActive;
    setSoundActive(next);
    setSfxEnabled(next);
    if (next) playSuccessChord();
  };

  return (
    <aside 
      aria-label="Systems status and control HUD"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 hidden md:flex items-center gap-3 px-4 py-2 rounded-full bg-[#0a0b0e]/90 border border-white/10 backdrop-blur-md shadow-2xl text-[11px] font-mono text-neutral-400 select-none"
    >
      {/* Live Status indicator */}
      <div className="flex items-center gap-2 pr-3 border-r border-white/10">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        <span className="text-neutral-300 font-medium tracking-wider">NEW DELHI</span>
        <span className="text-neutral-500">{timeStr || '19:30:00'} IST</span>
      </div>

      {/* Quick Launch Buttons */}
      <div className="flex items-center gap-2">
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
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          title="Open Command Palette (Cmd + K or Ctrl + K)"
        >
          <Command className="w-3 h-3 text-[#ff007f]" />
          <span>COMMANDS</span>
          <kbd className="text-[9px] px-1 rounded bg-black/40 text-neutral-500 border border-white/10">⌘K</kbd>
        </button>

        <button
          onClick={() => {
            playUiClick();
            onOpenTerminal();
          }}
          onMouseEnter={() => {
            playUiHover();
            onCursorChange?.('hover');
          }}
          onMouseLeave={() => onCursorChange?.('default')}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          title="Open Interactive Terminal (~)"
        >
          <Terminal className="w-3 h-3 text-[#ccff00]" />
          <span>TERMINAL</span>
          <kbd className="text-[9px] px-1 rounded bg-black/40 text-neutral-500 border border-white/10">~</kbd>
        </button>

        {/* Live Audio Equalizer + SFX Control */}
        <div className="flex items-center gap-1 px-2 py-1 rounded-md bg-white/5 border border-white/5">
          <AudioSpectrumVisualizer barsCount={6} />
          <button
            onClick={toggleSound}
            onMouseEnter={() => {
              playUiHover();
              onCursorChange?.('hover');
            }}
            onMouseLeave={() => onCursorChange?.('default')}
            className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer text-neutral-400 ml-1"
            title={soundActive ? 'Mute audio feedback' : 'Enable tactile audio feedback'}
          >
            {soundActive ? (
              <span className="text-[#ccff00] font-bold text-[10px] shadow-[0_0_8px_#ccff00]">SFX</span>
            ) : (
              <span className="text-neutral-500 text-[10px]">SFX</span>
            )}
          </button>
        </div>

        {/* Ambient Canvas Visual Mode Toggle */}
        <button
          onClick={cycleVisualMode}
          onMouseEnter={() => {
            playUiHover();
            onCursorChange?.('hover');
          }}
          onMouseLeave={() => onCursorChange?.('default')}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 hover:text-white border border-white/5 transition-colors cursor-pointer text-[10px] font-mono text-neutral-400"
          title="Cycle ambient background visualization (Neural / Grid / Minimal)"
        >
          <Sparkles className="w-3 h-3 text-amber-400" />
          <span className="uppercase text-neutral-300 font-medium">{visualMode}</span>
        </button>
      </div>
    </aside>
  );
};
