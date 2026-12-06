import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Download, FileText, X, Check, Printer } from 'lucide-react';
import { resumeData } from '../data/resume';
import { playUiClick, playUiHover } from '../utils/audio';

interface ResumeProps {
  isOpen: boolean;
  onClose: () => void;
  onCursorChange?: (mode: 'default' | 'hover') => void;
}

export const Resume: React.FC<ResumeProps> = ({
  isOpen,
  onClose,
  onCursorChange
}) => {
  const [copied, setCopied] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(resumeData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#08090a]/95 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-6 md:p-10 animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-[#0c0d11] border border-white/12 rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col">
        {/* Top Control Bar */}
        <div className="px-6 py-4 border-b border-white/8 bg-[#090a0d] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3 text-xs font-mono text-neutral-400">
            <FileText className="w-4 h-4 text-[#ff007f]" />
            <span>CURRICULUM VITAE · {resumeData.lastUpdated}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                playUiClick();
                handlePrint();
              }}
              onMouseEnter={() => {
                playUiHover();
                onCursorChange?.('hover');
              }}
              onMouseLeave={() => onCursorChange?.('default')}
              className="px-3 py-1.5 text-xs font-mono text-neutral-300 hover:text-white border border-white/10 hover:border-white/30 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Print document"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">PRINT / PDF</span>
            </button>

            <a
              href="/aryan-portfolio.zip"
              download="aryan-portfolio.zip"
              onClick={() => playUiClick()}
              onMouseEnter={() => {
                playUiHover();
                onCursorChange?.('hover');
              }}
              onMouseLeave={() => onCursorChange?.('default')}
              className="hidden sm:flex px-3 py-1.5 text-xs font-mono text-neutral-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#ccff00]/40 rounded-lg items-center gap-1.5 transition-colors cursor-pointer"
              title="Download standalone portfolio source code"
            >
              <Download className="w-3.5 h-3.5 text-[#ccff00]" />
              <span>SOURCE (.ZIP)</span>
            </a>

            <a
              href={resumeData.filePath}
              download="Aryan_Kaushal_Resume.pdf"
              onClick={() => playUiClick()}
              onMouseEnter={() => {
                playUiHover();
                onCursorChange?.('hover');
              }}
              onMouseLeave={() => onCursorChange?.('default')}
              className="px-3 py-1.5 text-xs font-mono text-black font-bold bg-[#ff007f] hover:bg-[#ff007f]/90 shadow-[0_0_15px_rgba(255,0,127,0.35)] rounded-lg flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-black" />
              <span>DOWNLOAD PDF</span>
            </a>

            <button
              onClick={() => {
                playUiClick();
                onClose();
              }}
              onMouseEnter={() => {
                playUiHover();
                onCursorChange?.('hover');
              }}
              onMouseLeave={() => onCursorChange?.('default')}
              className="p-1.5 text-neutral-400 hover:text-white rounded-lg transition-colors ml-2 cursor-pointer"
              aria-label="Close Resume"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Resume Content (Formatted like a high-end typography CV) */}
        <div className="p-8 sm:p-12 overflow-y-auto space-y-10 text-neutral-300">
          {/* Header */}
          <div className="border-b border-white/10 pb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
                {resumeData.name}
              </h1>
              <div className="text-sm font-mono text-[#ff007f] font-bold mt-1">
                {resumeData.role}
              </div>
            </div>

            <div className="text-xs font-mono text-neutral-400 space-y-1 sm:text-right">
              <button
                onClick={handleCopyEmail}
                className="hover:text-white transition-colors flex items-center sm:justify-end gap-1.5"
              >
                <span>{resumeData.email}</span>
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : null}
              </button>
              <div>India / Global Remote</div>
            </div>
          </div>

          {/* Summary */}
          <div className="space-y-2">
            <div className="text-xs font-mono text-neutral-400 uppercase tracking-widest">
              PROFILE SUMMARY
            </div>
            <p className="text-sm leading-relaxed text-neutral-300">
              {resumeData.summary}
            </p>
          </div>

          {/* Education */}
          <div className="space-y-4">
            <div className="text-xs font-mono text-neutral-400 uppercase tracking-widest border-b border-white/6 pb-1">
              ACADEMIC FOUNDATION
            </div>
            {resumeData.education.map((edu, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between text-sm font-medium text-white">
                  <span>{edu.degree}</span>
                  <span className="text-xs font-mono text-neutral-400">{edu.period}</span>
                </div>
                <div className="text-xs font-mono text-neutral-400">{edu.institution}</div>
                <ul className="list-disc list-inside text-xs text-neutral-400 space-y-1 pt-1">
                  {edu.details.map((d, dIdx) => (
                    <li key={dIdx}>{d}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Research & Engineering Projects */}
          <div className="space-y-6">
            <div className="text-xs font-mono text-neutral-400 uppercase tracking-widest border-b border-white/6 pb-1">
              SELECTED SYSTEMS & RESEARCH
            </div>
            {resumeData.experienceAndProjects.map((item, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between text-sm font-medium text-white">
                  <span>{item.title}</span>
                  <span className="text-xs font-mono text-neutral-400">{item.period}</span>
                </div>
                <div className="text-xs font-mono text-[#ccff00] font-bold">{item.type}</div>
                <ul className="list-disc list-inside text-xs text-neutral-400 space-y-1">
                  {item.points.map((pt, pIdx) => (
                    <li key={pIdx}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Technical Competencies */}
          <div className="space-y-3">
            <div className="text-xs font-mono text-neutral-400 uppercase tracking-widest border-b border-white/6 pb-1">
              TECHNICAL COMPETENCIES
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              {resumeData.technicalCompetencies.map((comp, idx) => (
                <div key={idx} className="p-3 rounded-xl border border-white/6 bg-[#08090b]">
                  <span className="text-neutral-400 block mb-1 uppercase">{comp.category}</span>
                  <span className="text-neutral-200">{comp.skills}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 px-8 border-t border-white/8 bg-[#090a0d] flex items-center justify-between text-xs font-mono text-neutral-400">
          <span>CONFIGURABLE RESUME SOURCE: /resume.pdf</span>
          <button
            onClick={onClose}
            className="hover:text-white transition-colors"
          >
            CLOSE PREVIEW [ESC]
          </button>
        </div>
      </div>
    </div>
  );
};

export const ResumeSectionTrigger: React.FC<{
  onOpen: () => void;
  onCursorChange?: (mode: 'default' | 'hover') => void;
}> = ({ onOpen, onCursorChange }) => {
  return (
    <section id="resume" className="py-20 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        <div className="p-8 sm:p-12 rounded-3xl border border-white/10 bg-[#0c0d10] flex flex-col md:flex-row md:items-center justify-between gap-8 shadow-2xl">
          <div className="space-y-4 max-w-xl">
            <div className="flex items-center gap-2.5 text-xs font-mono tracking-widest text-neutral-400 uppercase">
              <span className="w-1.5 h-1.5 bg-[#ff007f] shadow-[0_0_8px_#ff007f]" />
              <span>09 / CREDENTIALS & CURRICULUM</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight">
              VIEW<br />
              <span className="bg-gradient-to-r from-white via-neutral-200 to-[#ccff00] bg-clip-text text-transparent">MY RESUME →</span>
            </h2>
            <p className="text-sm text-neutral-400 leading-relaxed font-light">
              Complete documentation of coursework, research publications, engineering prototypes, and technical competencies.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <button
              onClick={onOpen}
              onMouseEnter={() => onCursorChange?.('hover')}
              onMouseLeave={() => onCursorChange?.('default')}
              className="px-6 py-4 text-xs font-mono tracking-wider text-black font-bold bg-[#ff007f] hover:bg-[#ff007f]/90 hover:shadow-[0_0_25px_rgba(255,0,127,0.5)] border border-[#ff007f] rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <span>INSPECT RESUME</span>
              <ArrowUpRight className="w-4 h-4 text-black" />
            </button>

            <a
              href={resumeData.filePath}
              download="Aryan_Kaushal_Resume.pdf"
              onMouseEnter={() => onCursorChange?.('hover')}
              onMouseLeave={() => onCursorChange?.('default')}
              className="px-6 py-4 text-xs font-mono tracking-wider text-neutral-300 hover:text-black hover:bg-[#ccff00] hover:font-bold border border-white/10 hover:border-[#ccff00] rounded-xl flex items-center justify-center gap-2 transition-all hover:shadow-[0_0_20px_rgba(204,255,0,0.4)]"
            >
              <Download className="w-4 h-4 text-[#ccff00] group-hover:text-black" />
              <span>PDF FILE</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
