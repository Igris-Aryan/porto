import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  ArrowRight, 
  Command, 
  Terminal, 
  FileText, 
  Download, 
  Mail, 
  Github, 
  Linkedin, 
  Volume2, 
  VolumeX, 
  ExternalLink, 
  Code2, 
  FolderGit2, 
  Cpu,
  Sparkles,
  Sliders,
  Play,
  Radio
} from 'lucide-react';
import { 
  playUiClick, 
  playUiHover, 
  playSuccessChord, 
  isSfxEnabled, 
  setSfxEnabled,
  getAudioConfig,
  setSoundProfile,
  setSoundVolume,
  SoundProfile,
  SoundVolume
} from '../utils/audio';
import { getAmbientMode, setAmbientMode, AmbientVisualMode } from './AmbientCanvas';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
  onOpenResume: () => void;
  onOpenTerminal: () => void;
  onCursorChange?: (mode: 'default' | 'hover') => void;
}

interface CommandItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Navigation' | 'Actions' | 'Sound System' | 'Projects' | 'Tools';
  icon: React.ReactNode;
  action: () => void;
  shortcut?: string;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onOpenResume,
  onOpenTerminal,
  onCursorChange
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [audioConfig, setAudioConfig] = useState(getAudioConfig());
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Sync state when audio config changes
  useEffect(() => {
    const handleConfigChange = (e: Event) => {
      const custom = e as CustomEvent;
      if (custom.detail) {
        setAudioConfig(custom.detail);
      } else {
        setAudioConfig(getAudioConfig());
      }
    };

    window.addEventListener('aryan-audio-config-changed', handleConfigChange);
    return () => window.removeEventListener('aryan-audio-config-changed', handleConfigChange);
  }, []);

  const toggleSound = () => {
    const next = !audioConfig.enabled;
    setSfxEnabled(next);
    setAudioConfig(prev => ({ ...prev, enabled: next }));
    if (next) {
      playSuccessChord();
    }
  };

  const cycleProfile = () => {
    const profiles: SoundProfile[] = ['organic', 'mechanical', 'minimal'];
    const nextIndex = (profiles.indexOf(audioConfig.profile) + 1) % profiles.length;
    const nextProfile = profiles[nextIndex];
    setSoundProfile(nextProfile);
    setAudioConfig(prev => ({ ...prev, profile: nextProfile }));
    setTimeout(() => playUiClick(), 20);
  };

  const cycleVolume = () => {
    const volumes: SoundVolume[] = ['low', 'medium', 'high'];
    const nextIndex = (volumes.indexOf(audioConfig.volume) + 1) % volumes.length;
    const nextVol = volumes[nextIndex];
    setSoundVolume(nextVol);
    setAudioConfig(prev => ({ ...prev, volume: nextVol }));
    setTimeout(() => playUiClick(), 20);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText('aryankaushal269@gmail.com');
    playSuccessChord();
    onClose();
  };

  const allCommands: CommandItem[] = [
    // Navigation
    {
      id: 'nav-home',
      title: 'Home / Digital Twin',
      subtitle: 'Overview, interactive 3D character & philosophy',
      category: 'Navigation',
      icon: <Command className="w-4 h-4 text-[#ff007f]" />,
      action: () => { onNavigate('home'); onClose(); },
      shortcut: '01'
    },
    {
      id: 'nav-about',
      title: 'About Aryan Kaushal',
      subtitle: 'Engineering roots, background & academic discipline',
      category: 'Navigation',
      icon: <Command className="w-4 h-4 text-[#ccff00]" />,
      action: () => { onNavigate('about'); onClose(); },
      shortcut: '02'
    },
    {
      id: 'nav-building',
      title: 'Currently Building',
      subtitle: 'Active research, telemetry & low-level experiments',
      category: 'Navigation',
      icon: <Cpu className="w-4 h-4 text-emerald-400" />,
      action: () => { onNavigate('building'); onClose(); },
      shortcut: '03'
    },
    {
      id: 'nav-work',
      title: 'Featured Projects',
      subtitle: 'Flagship engineering architectures & codebases',
      category: 'Navigation',
      icon: <FolderGit2 className="w-4 h-4 text-[#ff007f]" />,
      action: () => { onNavigate('work'); onClose(); },
      shortcut: '04'
    },
    {
      id: 'nav-skills',
      title: 'Technology & Architecture',
      subtitle: 'Languages, distributed frameworks & security tools',
      category: 'Navigation',
      icon: <Code2 className="w-4 h-4 text-amber-400" />,
      action: () => { onNavigate('skills'); onClose(); },
      shortcut: '05'
    },
    {
      id: 'nav-research',
      title: 'Security & Research',
      subtitle: 'Defense investigations & low-level analysis',
      category: 'Navigation',
      icon: <Command className="w-4 h-4 text-cyan-400" />,
      action: () => { onNavigate('research'); onClose(); },
      shortcut: '06'
    },
    {
      id: 'nav-journey',
      title: 'Engineering Journey',
      subtitle: 'Timeline of milestones and achievements',
      category: 'Navigation',
      icon: <Command className="w-4 h-4 text-purple-400" />,
      action: () => { onNavigate('journey'); onClose(); },
      shortcut: '07'
    },
    {
      id: 'nav-interests',
      title: 'Beyond the Code (Hobbies & Interests)',
      subtitle: 'Curiosity, investigative deduction, photography & emerging tech',
      category: 'Navigation',
      icon: <Sparkles className="w-4 h-4 text-[#ccff00]" />,
      action: () => { onNavigate('interests'); onClose(); },
      shortcut: '08'
    },
    {
      id: 'nav-contact',
      title: 'Contact & Collaboration',
      subtitle: 'Direct communication portal and coordinates',
      category: 'Navigation',
      icon: <Mail className="w-4 h-4 text-white" />,
      action: () => { onNavigate('contact'); onClose(); },
      shortcut: '10'
    },

    // Actions
    {
      id: 'act-resume',
      title: 'Open Official Resume',
      subtitle: 'Interactive CV viewer with verified credentials',
      category: 'Actions',
      icon: <FileText className="w-4 h-4 text-white" />,
      action: () => { onOpenResume(); onClose(); },
      shortcut: 'CV'
    },
    {
      id: 'act-terminal',
      title: 'Launch Interactive Terminal',
      subtitle: 'Unix hacker console with CLI commands (~)',
      category: 'Actions',
      icon: <Terminal className="w-4 h-4 text-emerald-400" />,
      action: () => { onOpenTerminal(); onClose(); },
      shortcut: '`'
    },
    {
      id: 'act-scada-sandbox',
      title: 'Launch SCADA Cyber Defense Sandbox',
      subtitle: 'Simulate industrial grid threat vectors & autonomous mitigation',
      category: 'Actions',
      icon: <Radio className="w-4 h-4 text-cyan-400" />,
      action: () => {
        onNavigate('scada-sandbox');
        onClose();
      },
      shortcut: 'GRID'
    },
    {
      id: 'act-download-zip',
      title: 'Download Complete Source Code',
      subtitle: 'Self-contained React + TypeScript project (.zip)',
      category: 'Actions',
      icon: <Download className="w-4 h-4 text-[#ccff00]" />,
      action: () => {
        window.location.href = '/aryan-portfolio.zip';
        onClose();
      },
      shortcut: 'ZIP'
    },
    {
      id: 'act-copy-email',
      title: 'Copy Email Address',
      subtitle: 'aryankaushal269@gmail.com',
      category: 'Actions',
      icon: <Mail className="w-4 h-4 text-amber-400" />,
      action: copyEmail
    },

    // Sound System Configuration
    {
      id: 'sound-toggle',
      title: audioConfig.enabled ? 'Mute Sound System' : 'Enable Sound System',
      subtitle: audioConfig.enabled ? 'Turn off all UI clicks and hover audio' : 'Enable tactile organic clicks and micro-ticks',
      category: 'Sound System',
      icon: audioConfig.enabled ? <VolumeX className="w-4 h-4 text-neutral-400" /> : <Volume2 className="w-4 h-4 text-[#ccff00]" />,
      action: toggleSound,
      shortcut: 'SFX'
    },
    {
      id: 'sound-test-click',
      title: "Test 'ui_click' Sound",
      subtitle: `Play instant ${audioConfig.profile} tactile keycap / ceramic snap`,
      category: 'Sound System',
      icon: <Play className="w-4 h-4 text-[#ff007f]" />,
      action: () => playUiClick()
    },
    {
      id: 'sound-test-hover',
      title: "Test 'ui_hover' Sound",
      subtitle: `Play instant ${audioConfig.profile} airy micro-tick`,
      category: 'Sound System',
      icon: <Play className="w-4 h-4 text-cyan-400" />,
      action: () => playUiHover()
    },
    {
      id: 'sound-profile-organic',
      title: `Sound Profile: Organic Ceramic ${audioConfig.profile === 'organic' ? '(Active)' : ''}`,
      subtitle: 'Warm hardwood/ceramic transient snap with natural body damping',
      category: 'Sound System',
      icon: <Sparkles className="w-4 h-4 text-amber-400" />,
      action: () => {
        setSoundProfile('organic');
        setAudioConfig(prev => ({ ...prev, profile: 'organic' }));
        setTimeout(() => playUiClick(), 20);
      }
    },
    {
      id: 'sound-profile-mech',
      title: `Sound Profile: Tactile Mechanical ${audioConfig.profile === 'mechanical' ? '(Active)' : ''}`,
      subtitle: 'Crisp mechanical switch click with metallic transient',
      category: 'Sound System',
      icon: <Sliders className="w-4 h-4 text-blue-400" />,
      action: () => {
        setSoundProfile('mechanical');
        setAudioConfig(prev => ({ ...prev, profile: 'mechanical' }));
        setTimeout(() => playUiClick(), 20);
      }
    },
    {
      id: 'sound-profile-min',
      title: `Sound Profile: Minimal Soft ${audioConfig.profile === 'minimal' ? '(Active)' : ''}`,
      subtitle: 'Subtle velvet haptic tap with soft air pop',
      category: 'Sound System',
      icon: <Sliders className="w-4 h-4 text-emerald-400" />,
      action: () => {
        setSoundProfile('minimal');
        setAudioConfig(prev => ({ ...prev, profile: 'minimal' }));
        setTimeout(() => playUiClick(), 20);
      }
    },
    {
      id: 'sound-volume-toggle',
      title: `Sound Volume: ${audioConfig.volume.toUpperCase()} (${audioConfig.volume === 'low' ? '35%' : audioConfig.volume === 'medium' ? '65%' : '100%'})`,
      subtitle: 'Cycle master gain between Low, Medium, and High',
      category: 'Sound System',
      icon: <Volume2 className="w-4 h-4 text-neutral-300" />,
      action: cycleVolume
    },

    // Projects Direct
    {
      id: 'proj-sentry',
      title: 'Project: Sentry Vision Security',
      subtitle: 'Computer Vision · Edge Threat Detection · YOLOv8',
      category: 'Projects',
      icon: <ExternalLink className="w-4 h-4 text-[#ccff00]" />,
      action: () => { onNavigate('work'); onClose(); }
    },
    {
      id: 'proj-smartgrid',
      title: 'Project: SmartGrid Cyber Defense',
      subtitle: 'SCADA Simulation · Attack Mitigation · Distributed Systems',
      category: 'Projects',
      icon: <ExternalLink className="w-4 h-4 text-[#ccff00]" />,
      action: () => { onNavigate('work'); onClose(); }
    },
    {
      id: 'proj-wordpulse',
      title: 'Project: WordPulse Sentiment Engine',
      subtitle: 'NLP · Real-Time Financial Stream Processing · Transformer',
      category: 'Projects',
      icon: <ExternalLink className="w-4 h-4 text-[#ccff00]" />,
      action: () => { onNavigate('work'); onClose(); }
    },

    // External Profiles
    {
      id: 'tool-github',
      title: 'Open GitHub Profile',
      subtitle: 'github.com/Igris-Aryan (Open Source repositories)',
      category: 'Tools',
      icon: <Github className="w-4 h-4 text-white" />,
      action: () => {
        const a = document.createElement('a');
        a.href = 'https://github.com/Igris-Aryan';
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.click();
        onClose();
      }
    },
    {
      id: 'tool-linkedin',
      title: 'Open LinkedIn Profile',
      subtitle: 'linkedin.com/in/aryan-kaushalll',
      category: 'Tools',
      icon: <Linkedin className="w-4 h-4 text-[#0a66c2]" />,
      action: () => {
        const a = document.createElement('a');
        a.href = 'https://www.linkedin.com/in/aryan-kaushalll';
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.click();
        onClose();
      }
    },

    // Visual Modes & Themes
    {
      id: 'theme-neural',
      title: 'Visual Theme: Neural Constellation Mesh',
      subtitle: 'Dynamic floating particle nodes with interactive magnetic links',
      category: 'Tools',
      icon: <Sparkles className="w-4 h-4 text-cyan-400" />,
      action: () => {
        setAmbientMode('neural');
        playSuccessChord();
        onClose();
      },
      shortcut: 'FX'
    },
    {
      id: 'theme-grid',
      title: 'Visual Theme: Cyber Coordinate Grid',
      subtitle: 'Engineering blueprint matrix with interactive radar crosshairs',
      category: 'Tools',
      icon: <Sparkles className="w-4 h-4 text-emerald-400" />,
      action: () => {
        setAmbientMode('grid');
        playSuccessChord();
        onClose();
      }
    },
    {
      id: 'theme-minimal',
      title: 'Visual Theme: Obsidian Minimal Space',
      subtitle: 'Pure dark aesthetic with cursor radial illumination only',
      category: 'Tools',
      icon: <Sparkles className="w-4 h-4 text-neutral-400" />,
      action: () => {
        setAmbientMode('minimal');
        playSuccessChord();
        onClose();
      }
    }
  ];

  const filteredCommands = allCommands.filter(cmd => {
    const q = query.toLowerCase().trim();
    if (!q) return true;
    return (
      cmd.title.toLowerCase().includes(q) ||
      cmd.subtitle.toLowerCase().includes(q) ||
      cmd.category.toLowerCase().includes(q) ||
      (cmd.shortcut && cmd.shortcut.toLowerCase().includes(q))
    );
  });

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setAudioConfig(getAudioConfig());
      setTimeout(() => inputRef.current?.focus(), 50);
      playUiClick();
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  // Keyboard navigation inside palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % (filteredCommands.length || 1));
        playUiHover();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + filteredCommands.length) % (filteredCommands.length || 1));
        playUiHover();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredCommands[selectedIndex]) {
          playUiClick();
          filteredCommands[selectedIndex].action();
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredCommands, selectedIndex, onClose]);

  // Safe scroll lock while Command Palette is open
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow || '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/75 backdrop-blur-md transition-opacity animate-in fade-in duration-150"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div 
        className="relative w-full max-w-2xl bg-[#0b0c10] border border-white/15 rounded-2xl shadow-2xl overflow-hidden z-10 animate-in zoom-in-95 duration-150"
        onClick={e => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10 bg-white/[0.02]">
          <Search className="w-4 h-4 text-neutral-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Type a command, sound setting, or project name... (e.g. 'sound', 'work', 'resume')"
            className="w-full bg-transparent text-sm font-mono text-white placeholder-neutral-500 focus:outline-none tracking-wide"
          />
          <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono text-neutral-400 bg-white/5 border border-white/10 rounded">
            ESC TO EXIT
          </kbd>
        </div>

        {/* Results List */}
        <div 
          ref={listRef}
          className="max-h-[50vh] overflow-y-auto p-2 space-y-1 divide-y divide-white/[0.04]"
        >
          {filteredCommands.length === 0 ? (
            <div className="py-12 text-center text-xs font-mono text-neutral-500">
              No matching commands found for "{query}".
            </div>
          ) : (
            filteredCommands.map((cmd, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <div
                  key={cmd.id}
                  onClick={() => {
                    playUiClick();
                    cmd.action();
                  }}
                  onMouseEnter={() => {
                    setSelectedIndex(idx);
                    playUiHover();
                    onCursorChange?.('hover');
                  }}
                  onMouseLeave={() => onCursorChange?.('default')}
                  className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all ${
                    isSelected 
                      ? 'bg-gradient-to-r from-[#ff007f]/20 via-[#ccff00]/10 to-transparent border-l-2 border-[#ff007f] text-white shadow-xs' 
                      : 'hover:bg-white/5 text-neutral-300'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2 rounded-lg bg-black/40 border border-white/5 shrink-0">
                      {cmd.icon}
                    </div>
                    <div className="min-w-0 truncate">
                      <div className="text-xs font-mono font-medium text-white flex items-center gap-2">
                        <span>{cmd.title}</span>
                        <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-normal">
                          · {cmd.category}
                        </span>
                      </div>
                      <div className="text-[11px] text-neutral-400 truncate mt-0.5">
                        {cmd.subtitle}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 ml-3">
                    {cmd.shortcut && (
                      <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-neutral-400 border border-white/10">
                        {cmd.shortcut}
                      </kbd>
                    )}
                    <ArrowRight className={`w-3.5 h-3.5 transition-transform ${isSelected ? 'translate-x-0.5 text-[#ccff00]' : 'text-neutral-600'}`} />
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Quick Audio Controls Ribbon in Command Palette Footer */}
        <div className="px-4 py-2 bg-[#08090c] border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-neutral-400 select-none">
          <div className="flex items-center gap-2">
            <span className="text-neutral-500 uppercase">Sound:</span>
            <button
              onClick={toggleSound}
              className={`px-2 py-0.5 rounded text-[10px] transition-colors cursor-pointer font-bold ${
                audioConfig.enabled 
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                  : 'bg-white/5 text-neutral-500 hover:text-white'
              }`}
            >
              {audioConfig.enabled ? 'ON' : 'MUTED'}
            </button>

            <button
              onClick={cycleProfile}
              className="px-2 py-0.5 rounded text-[10px] bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white border border-white/10 transition-colors cursor-pointer"
              title="Click to cycle sound profile"
            >
              PROFILE: <span className="text-[#ff007f] font-bold uppercase">{audioConfig.profile}</span>
            </button>

            <button
              onClick={cycleVolume}
              className="px-2 py-0.5 rounded text-[10px] bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white border border-white/10 transition-colors cursor-pointer"
              title="Click to cycle volume"
            >
              VOL: <span className="text-white font-medium uppercase">{audioConfig.volume}</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-neutral-600 text-[10px]">PREVIEW:</span>
            <button
              onClick={() => playUiClick()}
              className="px-1.5 py-0.5 text-[10px] rounded bg-white/5 hover:bg-white/15 text-neutral-300 hover:text-white transition-colors cursor-pointer"
            >
              CLICK
            </button>
            <button
              onClick={() => playUiHover()}
              className="px-1.5 py-0.5 text-[10px] rounded bg-white/5 hover:bg-white/15 text-neutral-300 hover:text-white transition-colors cursor-pointer"
            >
              HOVER
            </button>
          </div>
        </div>

        {/* Keyboard instructions footer */}
        <div className="px-4 py-2 bg-black/60 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-neutral-500">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>ESC Dismiss</span>
          </div>
          <div>
            Type <span className="text-white">'sound'</span> for full audio options
          </div>
        </div>
      </div>
    </div>
  );
};
