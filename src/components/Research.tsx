import React, { useState } from 'react';
import { researchArchive, ResearchTopic } from '../data/research';
import { ChevronDown, ChevronUp, FileCode, CheckCircle, Clock } from 'lucide-react';
import { ScadaSandbox } from './ScadaSandbox';
import { ScrollReveal } from './ScrollReveal';

interface ResearchProps {
  onCursorChange?: (mode: 'default' | 'hover') => void;
}

export const Research: React.FC<ResearchProps> = ({ onCursorChange }) => {
  const [expandedIndices, setExpandedIndices] = useState<number[]>([0]);

  const toggleExpand = (index: number) => {
    setExpandedIndices(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  return (
    <section id="research" className="py-24 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <div className="flex items-center gap-2.5 text-xs font-mono tracking-widest text-neutral-400 uppercase mb-3">
                <span className="w-1.5 h-1.5 bg-[#ccff00] shadow-[0_0_8px_#ccff00]" />
                <span>06 / SCIENTIFIC ARCHIVE</span>
              </div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-white tracking-tight">
                RESEARCH &<br />
                <span className="text-neutral-400">EXPERIMENTATION.</span>
              </h2>
            </div>
            <p className="text-sm font-mono text-neutral-400 max-w-sm">
              Empirical inquiries into cyber-physical vulnerabilities, graph anomaly detection, and defensive autonomous nodes.
            </p>
          </div>
        </ScrollReveal>

        {/* Editorial Research Archive Accordion / Expandable Matrix */}
        <div className="space-y-4">
          {researchArchive.map((topic, idx) => {
            const isExpanded = expandedIndices.includes(idx);
            return (
              <div
                key={topic.number}
                className="rounded-2xl border border-white/8 bg-[#0b0c0f] overflow-hidden transition-all duration-300 hover:border-white/20"
              >
                {/* Header row */}
                <button
                  onClick={() => toggleExpand(idx)}
                  onMouseEnter={() => onCursorChange?.('hover')}
                  onMouseLeave={() => onCursorChange?.('default')}
                  className="w-full text-left p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 group"
                >
                  <div className="flex items-start md:items-center gap-4 sm:gap-6">
                    <span className="text-xs font-mono text-[#ff007f] font-bold">
                      {topic.number}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-neutral-400 mb-1">
                        <span className="text-white font-medium">{topic.category}</span>
                        <span>·</span>
                        <span className="text-[#ccff00] font-medium flex items-center gap-1 bg-[#ccff00]/10 px-1.5 py-0.5 rounded border border-[#ccff00]/25">
                          <Clock className="w-3 h-3 text-[#ccff00]" />
                          <span>{topic.readTime}</span>
                        </span>
                        <span>·</span>
                        <span className="text-emerald-400">{topic.status}</span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-display font-bold text-white group-hover:text-neutral-100 transition-colors">
                        {topic.title}
                      </h3>
                      <p className="text-sm text-neutral-400 mt-1 line-clamp-1">
                        {topic.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end md:self-center">
                    <span className="text-xs font-mono text-neutral-400 hidden sm:inline">
                      {isExpanded ? 'COLLAPSE' : 'EXPAND HYPOTHESIS'}
                    </span>
                    <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-neutral-400 group-hover:text-white group-hover:border-white/30 transition-colors">
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </div>
                </button>

                {/* Expanded Deep Content */}
                {isExpanded && (
                  <div className="px-6 sm:px-8 pb-8 pt-2 border-t border-white/5 space-y-6 animate-in fade-in duration-200">
                    <p className="text-base text-neutral-300 leading-relaxed font-light">
                      {topic.description}
                    </p>

                    {/* Key Investigative Questions */}
                    <div className="space-y-3">
                      <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider block">
                        CORE RESEARCH INVARIANTS & QUESTIONS
                      </span>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {topic.keyQuestions.map((q, qIdx) => (
                          <div
                            key={qIdx}
                            className="p-4 rounded-xl border border-white/6 bg-[#08090b] text-xs text-neutral-300 leading-relaxed"
                          >
                            <span className="text-[#ff007f] font-mono block mb-1">Q_0{qIdx + 1}:</span>
                            {q}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Findings / Methodology */}
                    <div className="p-4 rounded-xl border border-white/8 bg-[#0e1014] flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 text-[#ccff00] shrink-0 mt-0.5" />
                      <div>
                        <span className="text-xs font-mono text-neutral-400 uppercase block mb-1">
                          OBSERVATION & EMPIRICAL CONCLUSION
                        </span>
                        <p className="text-sm text-neutral-200 leading-relaxed">
                          {topic.findingsOrMethodology}
                        </p>
                      </div>
                    </div>

                    {/* Related Disciplines */}
                    <div className="flex flex-wrap items-center gap-2 pt-2">
                      <span className="text-xs font-mono text-neutral-400 uppercase mr-2">
                        DISCIPLINES:
                      </span>
                      {topic.relatedDisciplines.map((d) => (
                        <span
                          key={d}
                          className="px-2.5 py-0.5 text-xs font-mono bg-white/5 border border-white/8 rounded-md text-neutral-400"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Interactive SCADA Cyber-Physical Defense Sandbox Bench */}
        <ScrollReveal scale distance={28}>
          <div id="scada-sandbox" className="mt-20 scroll-mt-24">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#ff007f] uppercase tracking-wider mb-1">
                  <span className="w-2 h-2 bg-[#ccff00] rounded-full animate-ping" />
                  <span>INTERACTIVE HARDWARE-IN-THE-LOOP BENCH</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
                  SUBSTATION SCADA THREAT SIMULATOR.
                </h3>
              </div>
              <p className="text-xs font-mono text-neutral-400 max-w-sm">
                Inject anomalous Modbus / DNP3 packets, trigger circuit breaker failovers, and observe autonomous zero-trust telemetry defense in real time.
              </p>
            </div>

            <ScadaSandbox onCursorChange={onCursorChange} />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
