import React, { useState } from 'react';
import { skillsCategories, skillsData, SkillDetail } from '../data/skills';
import { ArrowRight, Layers } from 'lucide-react';
import { playUiClick, playUiHover } from '../utils/audio';
import { ScrollReveal } from './ScrollReveal';

interface SkillsProps {
  onCursorChange?: (mode: 'default' | 'hover') => void;
}

export const Skills: React.FC<SkillsProps> = ({ onCursorChange }) => {
  const [activeCategory, setActiveCategory] = useState<string>("PROGRAMMING");
  const [selectedSkill, setSelectedSkill] = useState<SkillDetail>(skillsData[0]);

  const filteredSkills = skillsData.filter(s => s.category === activeCategory);

  const handleSelectSkill = (skill: SkillDetail) => {
    setSelectedSkill(skill);
  };

  return (
    <section id="skills" className="py-24 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <div className="flex items-center gap-2.5 text-xs font-mono tracking-widest text-neutral-400 uppercase mb-3">
                <span className="w-2 h-2 bg-[#ff007f] shadow-[0_0_8px_#ff007f] rounded-xs" />
                <span>05 / TECHNICAL TAXONOMY</span>
              </div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-white tracking-tight">
                WHAT I WORK WITH.
              </h2>
            </div>
            <p className="text-sm font-mono text-neutral-400 max-w-sm">
              Disciplined tool selection grounded in low-level control, defensive guarantees, and scalable machine intelligence.
            </p>
          </div>
        </ScrollReveal>

        {/* Category Tabs (Segmented Buttons allowed per Zero-Pill discipline) */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 bg-[#0d0e12] border border-white/10 rounded-2xl mb-12 max-w-2xl">
          {skillsCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  playUiClick();
                  setActiveCategory(cat.id);
                  const firstOfCat = skillsData.find(s => s.category === cat.id);
                  if (firstOfCat) setSelectedSkill(firstOfCat);
                }}
                onMouseEnter={() => {
                  playUiHover();
                  onCursorChange?.('hover');
                }}
                onMouseLeave={() => onCursorChange?.('default')}
                className={`flex-1 py-2.5 px-4 text-xs font-mono tracking-wider rounded-xl transition-all cursor-pointer ${
                  isActive
                    ? 'bg-neutral-800 text-[#ccff00] shadow-lg border border-[#ccff00]/40 font-bold shadow-[0_0_15px_rgba(204,255,0,0.15)]'
                    : 'text-neutral-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Master-Detail Interactive Surface */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Technology List (5 cols) */}
          <div className="lg:col-span-5 space-y-2">
            <span className="text-[11px] font-mono tracking-widest text-neutral-400 uppercase block mb-3">
              SELECT TO INSPECT SPECIFICATION
            </span>
            <div className="space-y-2">
              {filteredSkills.map((skill) => {
                const isSelected = selectedSkill.id === skill.id;
                return (
                  <button
                    key={skill.id}
                    onClick={() => {
                      playUiClick();
                      handleSelectSkill(skill);
                    }}
                    onMouseEnter={() => {
                      playUiHover();
                      onCursorChange?.('hover');
                    }}
                    onMouseLeave={() => onCursorChange?.('default')}
                    className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between group cursor-pointer ${
                      isSelected
                        ? 'border-[#ff007f]/50 bg-[#12141a] text-white shadow-lg shadow-[#ff007f]/10'
                        : 'border-white/5 bg-[#0b0c0f] text-neutral-300 hover:border-white/20 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-2 h-2 rounded-full transition-all ${isSelected ? 'bg-[#ff007f] shadow-[0_0_8px_#ff007f]' : 'bg-neutral-700'}`} />
                      <span className="text-base font-display font-medium">{skill.name}</span>
                    </div>
                    <ArrowRight className={`w-4 h-4 transition-transform ${
                      isSelected ? 'text-[#ccff00] translate-x-1' : 'text-neutral-600 group-hover:text-neutral-400'
                    }`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Specification Inspector Card (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-8 rounded-2xl border border-white/12 bg-[#0c0d11] space-y-8 relative overflow-hidden shadow-2xl">
              {/* Subtle top indicator */}
              <div className="flex items-center justify-between border-b border-white/8 pb-4">
                <div className="flex items-center gap-2 text-xs font-mono text-[#ccff00] font-bold">
                  <Layers className="w-4 h-4 text-[#ccff00]" />
                  <span>SPECIFICATION INSPECTOR</span>
                </div>
                <div className="text-xs font-mono text-neutral-400">
                  CATEGORY: {selectedSkill.category}
                </div>
              </div>

              {/* Title */}
              <div>
                <h3 className="text-3xl sm:text-4xl font-display font-bold text-white mb-2">
                  {selectedSkill.name}
                </h3>
              </div>

              {/* 1. What It Is */}
              <div className="space-y-2">
                <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider block">
                  01. WHAT IT IS
                </span>
                <p className="text-base text-neutral-200 leading-relaxed font-light">
                  {selectedSkill.whatItIs}
                </p>
              </div>

              {/* 2. How I Use It */}
              <div className="space-y-2">
                <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider block">
                  02. HOW I USE IT IN PRACTICE
                </span>
                <p className="text-base text-neutral-300 leading-relaxed font-light">
                  {selectedSkill.howIUseIt}
                </p>
              </div>

              {/* 3. Related Technologies */}
              <div className="space-y-3 pt-2 border-t border-white/8">
                <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider block">
                  03. RELATED STACK & LIBRARIES
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedSkill.relatedTechnologies.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 text-xs font-mono bg-white/5 border border-white/10 rounded-lg text-neutral-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
