import React, { useEffect } from 'react';
import { ArrowLeft, ExternalLink, Cpu, CheckCircle2, Clock } from 'lucide-react';
import { Project } from '../data/projects';

interface ProjectCaseStudyProps {
  project: Project | null;
  onClose: () => void;
  onCursorChange?: (mode: 'default' | 'hover') => void;
}

export const ProjectCaseStudy: React.FC<ProjectCaseStudyProps> = ({
  project,
  onClose,
  onCursorChange
}) => {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow || '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#08090a]/95 backdrop-blur-2xl animate-in fade-in duration-300">
      <div className="min-h-screen px-6 sm:px-8 md:px-16 py-12 max-w-5xl mx-auto flex flex-col justify-between">
        {/* Top bar with back action */}
        <div className="flex items-center justify-between border-b border-white/10 pb-6 mb-12">
          <button
            onClick={onClose}
            onMouseEnter={() => onCursorChange?.('hover')}
            onMouseLeave={() => onCursorChange?.('default')}
            className="group inline-flex items-center gap-2 text-xs font-mono tracking-wider text-neutral-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>BACK TO PROJECTS</span>
          </button>

          <div className="flex items-center gap-3 text-xs font-mono text-neutral-400">
            <span className="text-[#ff007f] font-bold">PROJECT {project.number}</span>
            <span className="text-neutral-700">/</span>
            <span className="text-[#ccff00] font-medium flex items-center gap-1.5 bg-[#ccff00]/10 px-2 py-0.5 rounded border border-[#ccff00]/25">
              <Clock className="w-3.5 h-3.5 text-[#ccff00]" />
              {project.readTime}
            </span>
            <span className="text-neutral-700">/</span>
            <span className="text-emerald-400">{project.status}</span>
          </div>
        </div>

        {/* Hero Banner for Case Study */}
        <div className="space-y-8 mb-16">
          <div className="space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#ff007f]">
              {project.category}
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-display font-bold text-white tracking-tight leading-tight">
              {project.title}
            </h1>
            <p className="text-base sm:text-xl text-neutral-300 max-w-3xl font-light">
              {project.summary}
            </p>
          </div>

          {/* Visual Asset Container */}
          <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-black aspect-video max-h-[500px] w-full shadow-2xl">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover filter contrast-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-xs font-mono text-neutral-400">
              <span>{project.subCategory}</span>
              <span>YEAR: {project.year}</span>
            </div>
          </div>

          {/* Key Metrics Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-white/10 py-6">
            {project.caseStudy.metrics.map((metric, idx) => (
              <div key={idx} className="space-y-1">
                <div className="text-2xl sm:text-3xl font-display font-bold text-white tabular-nums">
                  {metric.value}
                </div>
                <div className="text-xs font-mono text-neutral-400 uppercase tracking-wider">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Case Study Deep Dive Sections */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          <div className="md:col-span-8 space-y-12">
            {/* 01. Overview */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono text-neutral-400 uppercase tracking-widest flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#ccff00] shadow-[0_0_6px_#ccff00]" />
                01. OVERVIEW
              </h2>
              <p className="text-base text-neutral-300 leading-relaxed">
                {project.caseStudy.overview}
              </p>
            </div>

            {/* 02. Problem */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono text-neutral-400 uppercase tracking-widest flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#ff007f] shadow-[0_0_6px_#ff007f]" />
                02. THE TECHNICAL PROBLEM
              </h2>
              <p className="text-base text-neutral-300 leading-relaxed">
                {project.caseStudy.problem}
              </p>
            </div>

            {/* 03. Approach */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono text-neutral-400 uppercase tracking-widest flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#ccff00] shadow-[0_0_6px_#ccff00]" />
                03. ARCHITECTURAL APPROACH
              </h2>
              <p className="text-base text-neutral-300 leading-relaxed">
                {project.caseStudy.approach}
              </p>
            </div>

            {/* 04. System Architecture */}
            <div className="space-y-4">
              <h2 className="text-xs font-mono text-neutral-400 uppercase tracking-widest flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#ff007f] shadow-[0_0_6px_#ff007f]" />
                04. SYSTEM PIPELINE & MODULES
              </h2>
              <div className="space-y-2.5">
                {project.caseStudy.architecture.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl border border-white/8 bg-[#0b0c0f] flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#ccff00] shrink-0 mt-0.5" />
                    <span className="text-sm text-neutral-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 05. Result */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono text-neutral-400 uppercase tracking-widest flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#ccff00] shadow-[0_0_6px_#ccff00]" />
                05. VERIFIED RESULTS
              </h2>
              <p className="text-base text-neutral-300 leading-relaxed">
                {project.caseStudy.result}
              </p>
            </div>
          </div>

          {/* Right Rail: Meta & Engineering Role */}
          <div className="md:col-span-4 space-y-8">
            <div className="p-6 rounded-2xl border border-white/10 bg-[#0d0e12] space-y-6">
              <div>
                <span className="text-xs font-mono text-neutral-400 uppercase block mb-2">
                  MY ROLE
                </span>
                <p className="text-sm text-neutral-200 leading-relaxed font-medium">
                  {project.caseStudy.role}
                </p>
              </div>

              <div className="border-t border-white/8 pt-5">
                <span className="text-xs font-mono text-neutral-400 uppercase block mb-3">
                  TECHNOLOGIES UTILIZED
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {project.caseStudy.technology.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs font-mono bg-white/5 border border-white/10 rounded-md text-neutral-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/8 pt-5">
                <span className="text-xs font-mono text-neutral-400 uppercase block mb-2">
                  VERIFICATION
                </span>
                <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                  <Cpu className="w-4 h-4" />
                  <span>Reproducible Research Codebase</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Dismiss */}
        <div className="border-t border-white/10 pt-8 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-6 py-3 text-xs font-mono tracking-wider text-white bg-neutral-900 hover:bg-[#ff007f] hover:text-black hover:font-bold hover:border-[#ff007f] hover:shadow-[0_0_20px_rgba(255,0,127,0.4)] border border-white/15 rounded-xl transition-all cursor-pointer"
          >
            ← CLOSE CASE STUDY
          </button>
          <span className="text-xs font-mono text-neutral-400">
            PRESS ESC TO CLOSE
          </span>
        </div>
      </div>
    </div>
  );
};
