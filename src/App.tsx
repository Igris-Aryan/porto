import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { InterestSwitcher } from './components/InterestSwitcher';
import { About } from './components/About';
import { CurrentlyBuilding } from './components/CurrentlyBuilding';
import { ProjectShowcase } from './components/ProjectShowcase';
import { Skills } from './components/Skills';
import { TechnologyMap } from './components/TechnologyMap';
import { Research } from './components/Research';
import { Timeline } from './components/Timeline';
import { BeyondTheCode } from './components/BeyondTheCode';
import { Resume, ResumeSectionTrigger } from './components/Resume';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CustomCursor, CursorMode } from './components/CustomCursor';
import { PhotoProvider, useAryanPhoto } from './context/PhotoContext';
import { ScrollFeatures } from './components/ScrollFeatures';
import { ReadingProgressBar } from './components/ReadingProgressBar';
import { CommandPalette } from './components/CommandPalette';
import { TerminalDrawer } from './components/TerminalDrawer';
import { SystemStatusHUD } from './components/SystemStatusHUD';
import { AmbientCanvas } from './components/AmbientCanvas';
import { playUiClick } from './utils/audio';
import { initLenis, stopLenis, startLenis, scrollToElement } from './utils/lenis';
import { Camera, Check } from 'lucide-react';

function AppContent() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [cursorMode, setCursorMode] = useState<CursorMode>('default');
  const [cursorText, setCursorText] = useState<string>('');
  const [resumeOpen, setResumeOpen] = useState<boolean>(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState<boolean>(false);
  const [terminalOpen, setTerminalOpen] = useState<boolean>(false);
  const { isCustomPhoto, openFilePicker } = useAryanPhoto();

  // Initialize Lenis smooth inertial scrolling
  useEffect(() => {
    const cleanup = initLenis();
    return () => {
      cleanup?.();
    };
  }, []);

  // Pause / Resume smooth scroll when modals are toggled
  useEffect(() => {
    if (resumeOpen || commandPaletteOpen) {
      stopLenis();
    } else {
      startLenis();
    }
  }, [resumeOpen, commandPaletteOpen]);

  // Scroll detection to update active section for navbar & digital twin
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'building', 'work', 'skills', 'research', 'journey', 'interests', 'resume', 'contact'];
      const scrollPosition = window.scrollY + 250;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Global keyboard shortcuts (Cmd+K / Ctrl+K for palette, ` for terminal)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd + K or Ctrl + K
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(prev => !prev);
        playUiClick();
      }

      // Backtick ` for terminal (when not typing in an input/textarea)
      const target = e.target as HTMLElement;
      const isInput = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || (target as unknown as { isContentEditable: boolean }).isContentEditable);
      if (e.key === '`' && !isInput && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        setTerminalOpen(prev => !prev);
        playUiClick();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const scrollToSection = (sectionId: string) => {
    scrollToElement(sectionId, -70);
  };

  const handleCursorChange = (mode: CursorMode, text: string = '') => {
    setCursorMode(mode);
    setCursorText(text);
  };

  return (
    <div className="min-h-screen bg-[#08090a] text-[#ededed] relative selection:bg-[#ff007f]/30 selection:text-[#ccff00]">
      {/* Interactive Background Canvas (Neural / Grid / Minimal) */}
      <AmbientCanvas />

      {/* Desktop Precision Cursor */}
      <CustomCursor cursorMode={cursorMode} cursorText={cursorText} />

      {/* Thin Reading Progress Bar at the very top */}
      <ReadingProgressBar />

      {/* Top Bar Navigation Contract */}
      <Navbar
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onOpenResume={() => setResumeOpen(true)}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        onCursorChange={handleCursorChange}
      />

      <main className="relative">
        {/* 01 — HOME / HERO */}
        <Hero
          onExploreWork={() => scrollToSection('work')}
          onAboutMe={() => scrollToSection('about')}
          onCursorChange={handleCursorChange}
          currentSection={activeSection}
        />

        {/* Dynamic Interest Switcher */}
        <InterestSwitcher onCursorChange={handleCursorChange} />

        {/* 02 — ABOUT */}
        <About
          onExploreWork={() => scrollToSection('work')}
          onCursorChange={handleCursorChange}
        />

        {/* 03 — CURRENTLY BUILDING */}
        <CurrentlyBuilding onCursorChange={handleCursorChange} />

        {/* 04 — SELECTED WORK & CASE STUDIES */}
        <ProjectShowcase
          onCursorChange={handleCursorChange}
          onProjectSelect={(proj) => {
            if (proj) {
              handleCursorChange('default');
            }
          }}
        />

        {/* 05 — TECHNOLOGY / SKILLS */}
        <Skills onCursorChange={handleCursorChange} />

        {/* 06 — INTERCONNECTED ECOSYSTEM MAP */}
        <TechnologyMap onCursorChange={handleCursorChange} />

        {/* 07 — RESEARCH & EXPERIMENTATION */}
        <Research onCursorChange={handleCursorChange} />

        {/* 08 — JOURNEY TIMELINE */}
        <Timeline onCursorChange={handleCursorChange} />

        {/* 09 — BEYOND THE CODE (HOBBIES & INTERESTS) */}
        <BeyondTheCode onCursorChange={handleCursorChange} />

        {/* 10 — RESUME TRIGGER & PREVIEW */}
        <ResumeSectionTrigger
          onOpen={() => setResumeOpen(true)}
          onCursorChange={handleCursorChange}
        />

        {/* 10 — CONTACT & CONVERGENCE */}
        <Contact onCursorChange={handleCursorChange} />
      </main>

      {/* Resume Document Modal */}
      <Resume
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
        onCursorChange={handleCursorChange}
      />

      {/* Full Scroll System: Top Progress Bar, Section Rail, and Quick Return */}
      <ScrollFeatures
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onCursorChange={handleCursorChange}
      />

      {/* Footer */}
      <Footer
        onBackToTop={() => scrollToSection('home')}
        onCursorChange={handleCursorChange}
      />

      {/* Interactive Command Palette (Cmd + K / Ctrl + K) */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onNavigate={scrollToSection}
        onOpenResume={() => setResumeOpen(true)}
        onOpenTerminal={() => setTerminalOpen(true)}
        onCursorChange={handleCursorChange}
      />

      {/* Interactive Unix Hacker Terminal Drawer (~) */}
      <TerminalDrawer
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onNavigate={scrollToSection}
        onOpenResume={() => setResumeOpen(true)}
      />

      {/* Live Systems Telemetry, Timezone & Quick Launch HUD */}
      <SystemStatusHUD
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        onOpenTerminal={() => setTerminalOpen(true)}
        onCursorChange={handleCursorChange}
      />

      {/* Discrete Bottom-Left Exact Photo Status Badge & Quick Selector */}
      <div className="fixed bottom-4 left-4 z-40">
        <button
          onClick={openFilePicker}
          onMouseEnter={() => handleCursorChange('hover')}
          onMouseLeave={() => handleCursorChange('default')}
          className="group flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0a0b0d]/90 border border-white/10 hover:border-white/30 backdrop-blur-md shadow-2xl text-[11px] font-mono text-neutral-400 hover:text-white transition-all cursor-pointer"
          title="Click to select image file directly from your device, or drag & drop anywhere"
        >
          {isCustomPhoto ? (
            <>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-emerald-400 font-medium">PHOTO ACTIVE</span>
              <span className="text-neutral-600 hidden sm:inline">· CHANGE</span>
            </>
          ) : (
            <>
              <Camera className="w-3.5 h-3.5 text-[#ccff00] group-hover:scale-110 transition-transform" />
              <span>LOAD CUSTOM PHOTO</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <PhotoProvider>
      <AppContent />
    </PhotoProvider>
  );
}
