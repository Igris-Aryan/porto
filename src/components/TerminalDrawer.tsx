import React, { useState, useEffect, useRef } from 'react';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2, Trash2 } from 'lucide-react';
import { 
  playUiClick, 
  playUiHover, 
  playSuccessChord, 
  setSfxEnabled, 
  setSoundProfile, 
  setSoundVolume,
  getAudioConfig,
  SoundProfile,
  SoundVolume
} from '../utils/audio';

interface TerminalDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
  onOpenResume: () => void;
}

interface CommandLog {
  command?: string;
  output: React.ReactNode;
}

export const TerminalDrawer: React.FC<TerminalDrawerProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onOpenResume
}) => {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<CommandLog[]>([
    {
      output: (
        <div className="space-y-1 text-neutral-400">
          <div className="text-white font-bold">
            ARYAN KAUSHAL [SYS-CORE v2.4.0 — x86_64]
          </div>
          <div>Type <span className="text-emerald-400 font-bold">'help'</span> for available commands or <span className="text-emerald-400 font-bold">'whoami'</span> to view profile.</div>
        </div>
      )
    }
  ]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      playUiClick();
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = inputVal.trim();
    if (!raw) return;

    setCommandHistory(prev => [...prev, raw]);
    setHistoryIdx(-1);
    setInputVal('');
    playUiClick();

    const parts = raw.split(' ');
    const cmd = parts[0].toLowerCase();
    const arg = parts.slice(1).join(' ').toLowerCase();

    let outputNode: React.ReactNode = null;

    switch (cmd) {
      case 'help':
        outputNode = (
          <div className="space-y-1 text-xs">
            <div className="text-[#ff007f] font-bold">AVAILABLE COMMANDS:</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-neutral-300">
              <div><span className="text-[#ccff00]">whoami</span> — Identity, bio & focus</div>
              <div><span className="text-[#ccff00]">skills</span> — Engineering toolkit</div>
              <div><span className="text-[#ccff00]">projects</span> — Flagship architectures</div>
              <div><span className="text-[#ccff00]">cat resume</span> — View credentials & CV</div>
              <div><span className="text-emerald-400">goto &lt;sec&gt;</span> — Jump (e.g. goto work)</div>
              <div><span className="text-emerald-400">contact</span> — Email, GitHub & coordinates</div>
              <div><span className="text-emerald-400">github</span> — Open GitHub (github.com/Igris-Aryan)</div>
              <div><span className="text-emerald-400">linkedin</span> — Open LinkedIn profile</div>
              <div><span className="text-emerald-400">download</span> — Download source ZIP</div>
              <div><span className="text-emerald-400">scada</span> — Launch SCADA threat sandbox</div>
              <div><span className="text-emerald-400">sfx &lt;on|off&gt;</span> — Audio feedback toggle</div>
              <div><span className="text-emerald-400">clear</span> — Wipe console screen</div>
              <div><span className="text-emerald-400">exit</span> — Dismiss terminal window</div>
            </div>
          </div>
        );
        break;

      case 'whoami':
        outputNode = (
          <div className="space-y-1 text-xs text-neutral-300">
            <div className="text-white font-bold">ARYAN KAUSHAL</div>
            <div>Computer Science Engineering Undergraduate</div>
            <div className="text-neutral-400">Specialization: High-Performance Intelligent Software, SCADA Systems & Threat Detection</div>
            <div>Location: New Delhi, India · Available for Engineering Opportunities</div>
          </div>
        );
        break;

      case 'skills':
        outputNode = (
          <div className="space-y-1.5 text-xs text-neutral-300">
            <div><span className="text-emerald-400 font-bold">Languages:</span> C++, Rust, Python, Go, TypeScript, SQL, Assembly</div>
            <div><span className="text-cyan-400 font-bold">Systems & AI:</span> PyTorch, TensorRT, YOLOv8, OpenCV, Linux Kernel, SCADA</div>
            <div><span className="text-amber-400 font-bold">Infrastructure:</span> Docker, Kubernetes, Kafka, Redis, PostgreSQL, Git</div>
          </div>
        );
        break;

      case 'projects':
        outputNode = (
          <div className="space-y-2 text-xs text-neutral-300">
            <div>
              <span className="text-white font-bold">1. Sentry Vision Physical Security</span>
              <p className="text-neutral-400">Computer Vision edge pipeline utilizing custom-pruned YOLOv8 models for real-time sub-15ms threat detection.</p>
            </div>
            <div>
              <span className="text-white font-bold">2. SmartGrid SCADA Cyber Defense</span>
              <p className="text-neutral-400">State-estimation anomaly detection engine defending critical electrical substations against injection attacks.</p>
            </div>
            <div>
              <span className="text-white font-bold">3. WordPulse Financial Sentiment</span>
              <p className="text-neutral-400">Distributed event-driven pipeline processing 10,000+ financial records/sec with sub-second aggregate latency.</p>
            </div>
          </div>
        );
        break;

      case 'cat':
        if (arg === 'resume' || arg === 'cv') {
          onOpenResume();
          outputNode = <div className="text-emerald-400 text-xs">Opening official resume document viewer...</div>;
        } else {
          outputNode = <div className="text-red-400 text-xs">File not found: '{arg}'. Try: 'cat resume'</div>;
        }
        break;

      case 'goto':
        if (['home', 'about', 'building', 'work', 'skills', 'research', 'journey', 'interests', 'hobbies', 'contact'].includes(arg)) {
          const targetSection = arg === 'hobbies' ? 'interests' : arg;
          onNavigate(targetSection);
          outputNode = <div className="text-emerald-400 text-xs">Navigating to #{targetSection}...</div>;
        } else {
          outputNode = <div className="text-red-400 text-xs">Unknown section: '{arg}'. Valid: home, about, building, work, skills, research, journey, interests, contact.</div>;
        }
        break;

      case 'interests':
      case 'hobbies':
        onNavigate('interests');
        outputNode = (
          <div className="space-y-1 text-xs text-neutral-300">
            <div className="text-[#ccff00] font-bold">NAVIGATING TO BEYOND THE CODE...</div>
            <div className="text-neutral-400">“Curiosity is a lifestyle.” Exploring AI, case deduction, photography, travel & futuristic concepts.</div>
          </div>
        );
        break;

      case 'contact':
        outputNode = (
          <div className="space-y-1 text-xs text-neutral-300">
            <div>Email: <a href="mailto:aryankaushal269@gmail.com" className="text-emerald-400 underline">aryankaushal269@gmail.com</a></div>
            <div>GitHub: <a href="https://github.com/Igris-Aryan" target="_blank" rel="noopener noreferrer" className="text-white underline">github.com/Igris-Aryan</a></div>
            <div>LinkedIn: <a href="https://www.linkedin.com/in/aryan-kaushalll" target="_blank" rel="noopener noreferrer" className="text-[#ccff00] underline">linkedin.com/in/aryan-kaushalll</a></div>
            <div>Coordinates: New Delhi, India (UTC+5:30)</div>
            <div>Status: Actively building & collaborating</div>
          </div>
        );
        break;

      case 'github':
        window.open('https://github.com/Igris-Aryan', '_blank', 'noopener,noreferrer');
        outputNode = <div className="text-emerald-400 text-xs">Opening GitHub profile: 'https://github.com/Igris-Aryan'...</div>;
        break;

      case 'linkedin':
        window.open('https://www.linkedin.com/in/aryan-kaushalll', '_blank', 'noopener,noreferrer');
        outputNode = <div className="text-emerald-400 text-xs">Opening LinkedIn profile: 'https://www.linkedin.com/in/aryan-kaushalll'...</div>;
        break;

      case 'download':
        window.location.href = '/aryan-portfolio.zip';
        outputNode = <div className="text-emerald-400 text-xs">Triggering download for 'aryan-portfolio.zip'...</div>;
        break;

      case 'scada':
      case 'grid':
        onNavigate('scada-sandbox');
        playSuccessChord();
        outputNode = (
          <div className="space-y-1 text-xs text-neutral-300">
            <div className="text-emerald-400 font-bold">NAVIGATING TO SUBSTATION SCADA DEFENSE BENCH...</div>
            <div className="text-neutral-400">Interactive hardware-in-the-loop topology simulator active at #scada-sandbox.</div>
            <div className="text-white">Active vectors: Modbus Coil Trip, FDI Sensor Spoof, DNP3 Flood, Replay Attack.</div>
          </div>
        );
        break;

      case 'sfx':
        if (arg === 'on') {
          setSfxEnabled(true);
          playSuccessChord();
          outputNode = <div className="text-emerald-400 text-xs">Tactile sound effects enabled.</div>;
        } else if (arg === 'off') {
          setSfxEnabled(false);
          outputNode = <div className="text-neutral-400 text-xs">Sound effects muted.</div>;
        } else if (arg.startsWith('profile')) {
          const profileName = arg.replace('profile', '').trim() as SoundProfile;
          if (['organic', 'mechanical', 'minimal'].includes(profileName)) {
            setSoundProfile(profileName);
            playUiClick();
            outputNode = <div className="text-emerald-400 text-xs">Sound profile switched to: '{profileName}'.</div>;
          } else {
            outputNode = <div className="text-amber-400 text-xs">Available profiles: organic, mechanical, minimal</div>;
          }
        } else if (arg.startsWith('vol')) {
          const volName = arg.replace('vol', '').trim() as SoundVolume;
          if (['low', 'medium', 'high'].includes(volName)) {
            setSoundVolume(volName);
            playUiClick();
            outputNode = <div className="text-emerald-400 text-xs">Sound volume set to: '{volName}'.</div>;
          } else {
            outputNode = <div className="text-amber-400 text-xs">Available volumes: low, medium, high</div>;
          }
        } else if (arg === 'test' || arg === 'click') {
          playUiClick();
          outputNode = <div className="text-cyan-400 text-xs">Played 'ui_click' organic audio clip.</div>;
        } else if (arg === 'hover') {
          playUiHover();
          outputNode = <div className="text-cyan-400 text-xs">Played 'ui_hover' subtle micro-tick.</div>;
        } else {
          const cfg = getAudioConfig();
          outputNode = (
            <div className="space-y-1 text-xs text-neutral-300">
              <div className="text-white font-bold">SFX SOUND SYSTEM CONFIGURATION:</div>
              <div>State: <span className={cfg.enabled ? 'text-[#ccff00] font-bold' : 'text-neutral-500'}>{cfg.enabled ? 'ENABLED' : 'MUTED'}</span></div>
              <div>Profile: <span className="text-[#ff007f] font-bold">{cfg.profile.toUpperCase()}</span> (organic | mechanical | minimal)</div>
              <div>Volume: <span className="text-white font-bold">{cfg.volume.toUpperCase()}</span> (low | medium | high)</div>
              <div className="text-neutral-500 mt-1">Usage: sfx on | sfx off | sfx profile &lt;name&gt; | sfx vol &lt;level&gt; | sfx test</div>
            </div>
          );
        }
        break;

      case 'clear':
        setHistory([]);
        return;

      case 'exit':
      case 'close':
      case 'quit':
        onClose();
        return;

      default:
        outputNode = (
          <div className="text-red-400 text-xs">
            command not found: {cmd}. Type 'help' for command list.
          </div>
        );
    }

    setHistory(prev => [...prev, { command: raw, output: outputNode }]);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const nextIdx = historyIdx === -1 ? commandHistory.length - 1 : Math.max(0, historyIdx - 1);
        setHistoryIdx(nextIdx);
        setInputVal(commandHistory[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx !== -1) {
        const nextIdx = historyIdx + 1;
        if (nextIdx >= commandHistory.length) {
          setHistoryIdx(-1);
          setInputVal('');
        } else {
          setHistoryIdx(nextIdx);
          setInputVal(commandHistory[nextIdx]);
        }
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className={`fixed bottom-0 left-0 right-0 z-50 bg-[#07080a] border-t border-white/15 shadow-2xl transition-all duration-300 font-mono ${
        isExpanded ? 'h-[80vh]' : 'h-72 sm:h-80'
      }`}
    >
      {/* Title bar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 bg-black/60 select-none">
        <div className="flex items-center gap-2 text-xs text-neutral-300">
          <TerminalIcon className="w-3.5 h-3.5 text-emerald-400" />
          <span>aryan@sys-core:~ (tty1)</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setHistory([])}
            className="p-1 text-neutral-400 hover:text-white transition-colors"
            title="Clear console"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1 text-neutral-400 hover:text-white transition-colors"
            title={isExpanded ? 'Minimize' : 'Maximize'}
          >
            {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={onClose}
            className="p-1 text-neutral-400 hover:text-red-400 transition-colors"
            title="Close terminal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Output log */}
      <div 
        className="p-4 overflow-y-auto space-y-3 text-xs" 
        style={{ height: 'calc(100% - 75px)' }}
        onClick={() => inputRef.current?.focus()}
      >
        {history.map((item, idx) => (
          <div key={idx} className="space-y-1">
            {item.command && (
              <div className="flex items-center gap-2 text-neutral-400">
                <span className="text-emerald-400 font-bold">aryan@sys-core:~$</span>
                <span className="text-white">{item.command}</span>
              </div>
            )}
            <div className="text-neutral-300 pl-4">{item.output}</div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input row */}
      <form 
        onSubmit={handleCommandSubmit}
        className="flex items-center gap-2 px-4 py-2.5 bg-black/80 border-t border-white/10"
      >
        <span className="text-emerald-400 font-bold text-xs select-none">aryan@sys-core:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={inputVal}
          onChange={e => setInputVal(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a command (try 'projects', 'skills', 'cat resume', 'help')..."
          className="w-full bg-transparent text-xs text-white placeholder-neutral-600 focus:outline-none"
          autoFocus
        />
      </form>
    </div>
  );
};
