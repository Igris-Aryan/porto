import React, { useState } from 'react';
import { 
  Brain, 
  Code2, 
  Search, 
  Compass, 
  Camera, 
  Palette, 
  BookOpen, 
  Rocket, 
  Sparkles,
  ArrowUpRight,
  Eye,
  SlidersHorizontal
} from 'lucide-react';
import { playUiClick, playUiHover } from '../utils/audio';
import { ScrollReveal } from './ScrollReveal';

export interface InterestItem {
  id: string;
  number: string;
  title: string;
  description: string;
  domain: string;
  category: 'tech' | 'analytical' | 'creative' | 'exploration';
  icon: React.ReactNode;
  highlightTag: string;
}

const interestsList: InterestItem[] = [
  {
    id: 'ai-emerging',
    number: '01',
    title: 'AI & Emerging Technology',
    description: 'Exploring artificial intelligence, emerging technologies, futuristic concepts, and how intelligent systems can solve real-world problems.',
    domain: 'INTELLIGENCE & FUTURE',
    category: 'tech',
    icon: <Brain className="w-5 h-5" />,
    highlightTag: 'Neural Models & Autonomous Logic'
  },
  {
    id: 'coding-experimentation',
    number: '02',
    title: 'Coding & Experimentation',
    description: 'Experimenting with code, exploring software development, understanding systems beneath the surface, and finding unconventional solutions to technical challenges.',
    domain: 'SYSTEMS & CREATIVE CODE',
    category: 'tech',
    icon: <Code2 className="w-5 h-5" />,
    highlightTag: 'Kernel Models & Interactive Demos'
  },
  {
    id: 'case-solving',
    number: '03',
    title: 'Case Solving & Investigation',
    description: 'Exploring criminal mysteries, analyzing evidence, connecting clues, questioning assumptions, recognizing patterns, and using logical deduction to understand complex cases.',
    domain: 'DEDUCTION & ANALYSIS',
    category: 'analytical',
    icon: <Search className="w-5 h-5" />,
    highlightTag: 'Forensic Logic & Threat Topologies'
  },
  {
    id: 'travel-exploration',
    number: '04',
    title: 'Travel & Exploration',
    description: 'Discovering unfamiliar places, experiencing different environments, and finding inspiration through travel and new perspectives.',
    domain: 'PERSPECTIVE & EXPEDITIONS',
    category: 'exploration',
    icon: <Compass className="w-5 h-5" />,
    highlightTag: 'Cross-Cultural Environments'
  },
  {
    id: 'photography-storytelling',
    number: '05',
    title: 'Photography & Visual Storytelling',
    description: 'Capturing meaningful moments through cinematic compositions, atmospheric lighting, shadows, and distinctive visual perspectives.',
    domain: 'CINEMATIC COMPOSITION',
    category: 'creative',
    icon: <Camera className="w-5 h-5" />,
    highlightTag: 'Chiaroscuro & Street Narratives'
  },
  {
    id: 'digital-design',
    number: '06',
    title: 'Digital Design & Aesthetics',
    description: 'Exploring visual composition, typography, digital experiences, minimal interfaces, and distinctive design aesthetics.',
    domain: 'UI/UX & VISUAL RESTRAINT',
    category: 'creative',
    icon: <Palette className="w-5 h-5" />,
    highlightTag: 'Zero-Pill Discipline & Micro-Motion'
  },
  {
    id: 'reading-intellectual',
    number: '07',
    title: 'Reading & Intellectual Exploration',
    description: 'Exploring thought-provoking books and ideas involving science fiction, human identity, technology, consciousness, and possible futures.',
    domain: 'LITERATURE & CONSCIOUSNESS',
    category: 'exploration',
    icon: <BookOpen className="w-5 h-5" />,
    highlightTag: 'Speculative Sci-Fi & Philosophy'
  },
  {
    id: 'futuristic-concepts',
    number: '08',
    title: 'Futuristic Concepts & Personal Projects',
    description: 'Imagining intelligent personal assistants, futuristic interfaces, and innovative software concepts, with an interest in translating imagination into practical technology.',
    domain: 'SPECULATIVE PROTOTYPES',
    category: 'tech',
    icon: <Rocket className="w-5 h-5" />,
    highlightTag: 'Ambient Computing & Digital Twins'
  }
];

type CategoryFilter = 'all' | 'tech' | 'analytical' | 'creative' | 'exploration';

interface BeyondTheCodeProps {
  onCursorChange?: (mode: 'default' | 'hover') => void;
}

export const BeyondTheCode: React.FC<BeyondTheCodeProps> = ({ onCursorChange }) => {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');
  const [activeCardId, setActiveCardId] = useState<string | null>(null);

  const filteredInterests = activeFilter === 'all' 
    ? interestsList 
    : interestsList.filter(item => item.category === activeFilter);

  const filterTabs: { id: CategoryFilter; label: string; count: number }[] = [
    { id: 'all', label: 'ALL FACETS', count: interestsList.length },
    { id: 'tech', label: 'TECH & PROTOTYPES', count: interestsList.filter(i => i.category === 'tech').length },
    { id: 'analytical', label: 'DEDUCTION & MYSTERY', count: interestsList.filter(i => i.category === 'analytical').length },
    { id: 'creative', label: 'VISUAL & DESIGN', count: interestsList.filter(i => i.category === 'creative').length },
    { id: 'exploration', label: 'EXPEDITIONS & BOOKS', count: interestsList.filter(i => i.category === 'exploration').length },
  ];

  return (
    <section id="interests" className="py-24 sm:py-32 border-t border-white/5 relative bg-[#07080a]">
      {/* Subtle background ambient aura */}
      <div className="absolute top-1/4 -right-40 w-96 h-96 bg-[#ff007f]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -left-40 w-96 h-96 bg-[#ccff00]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 relative z-10">
        {/* Section Header */}
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start mb-16 sm:mb-20">
            {/* Eyebrow & Main Title (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2.5 text-xs font-mono tracking-widest text-neutral-400 uppercase">
              <span className="w-2 h-2 bg-[#ff007f] shadow-[0_0_8px_#ff007f] rounded-xs" />
              <span>08 / MULTIDISCIPLINARY EXPLORATION</span>
            </div>

            <h2 className="text-4xl sm:text-6xl md:text-7xl font-display font-bold text-white tracking-tight leading-[0.95]">
              BEYOND THE <br />
              <span className="text-[#ccff00]">CODE.</span>
            </h2>

            <div className="pt-2">
              <p className="text-xl sm:text-2xl font-display font-semibold text-white tracking-tight flex items-center gap-2.5">
                <Sparkles className="w-5 h-5 text-[#ff007f] shrink-0" />
                <span>Curiosity is a lifestyle.</span>
              </p>
            </div>
          </div>

          {/* Introductory Narrative Block (5 cols) */}
          <div className="lg:col-span-5 lg:pt-10">
            <div className="p-6 sm:p-7 rounded-2xl border border-white/10 bg-[#0c0d11]/80 backdrop-blur-md relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#ff007f] via-[#ccff00] to-transparent" />
              <p className="text-sm sm:text-base text-neutral-200 leading-relaxed font-light italic">
                “Beyond technology, I’m drawn to ideas, mysteries, visual storytelling, and experiences that challenge the way I see the world. Whether I’m investigating a complex case, exploring emerging technologies, or capturing a moment through my camera, I’m always looking for something worth understanding.”
              </p>
              <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono text-neutral-400">
                <span className="uppercase text-[#ccff00] font-medium">8 INQUIRY VECTORS</span>
                <span>SYSTEMS & PHILOSOPHY</span>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>

        {/* Filter Toolbar (Segmented Controls) */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 bg-[#0d0e12] border border-white/10 rounded-2xl mb-12 max-w-3xl">
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  playUiClick();
                  setActiveFilter(tab.id);
                }}
                onMouseEnter={() => {
                  playUiHover();
                  onCursorChange?.('hover');
                }}
                onMouseLeave={() => onCursorChange?.('default')}
                className={`py-2 px-3.5 sm:px-4 text-xs font-mono tracking-wider rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
                  isActive
                    ? 'bg-neutral-800 text-[#ccff00] shadow-lg border border-[#ccff00]/40 font-bold shadow-[0_0_15px_rgba(204,255,0,0.15)]'
                    : 'text-neutral-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <span>{tab.label}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  isActive ? 'bg-[#ccff00]/20 text-[#ccff00]' : 'bg-white/5 text-neutral-400'
                }`}>
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Hobbies & Interests Grid (4 columns on desktop, 2 on tablet, 1 on mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredInterests.map((item, idx) => {
            const isSelected = activeCardId === item.id;

            return (
              <ScrollReveal key={item.id} scale distance={20} delay={idx * 0.04}>
                <div
                  onClick={() => {
                    playUiClick();
                    setActiveCardId(prev => (prev === item.id ? null : item.id));
                  }}
                onMouseEnter={() => {
                  playUiHover();
                  onCursorChange?.('hover');
                }}
                onMouseLeave={() => onCursorChange?.('default')}
                className={`group p-6 sm:p-7 rounded-2xl border transition-all duration-300 relative overflow-hidden bg-[#0c0d10] flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? 'border-[#ff007f] bg-[#0e1014] shadow-[0_0_30px_rgba(255,0,127,0.2)] -translate-y-1'
                    : 'border-white/8 hover:border-[#ccff00]/40 hover:bg-[#0f1115] hover:shadow-[0_0_25px_rgba(204,255,0,0.1)] hover:-translate-y-1'
                }`}
              >
                {/* Top Ambient Card Glow on Hover */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:bg-[#ccff00]/10 transition-colors pointer-events-none" />

                <div>
                  {/* Top Bar: Icon Container + Sequential Index */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[#ccff00] group-hover:bg-[#ccff00] group-hover:text-black group-hover:border-[#ccff00] transition-all duration-300 shadow-sm">
                      {item.icon}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-mono">
                      <span className="text-neutral-400 font-bold group-hover:text-[#ff007f] transition-colors">
                        {item.number}
                      </span>
                      <span className="text-neutral-700">/</span>
                      <span className="text-neutral-400">08</span>
                    </div>
                  </div>

                  {/* Domain Classification */}
                  <div className="text-[11px] font-mono text-neutral-400 uppercase tracking-widest mb-2 font-medium">
                    {item.domain}
                  </div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl font-display font-bold text-white group-hover:text-white transition-colors tracking-tight leading-snug">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-neutral-400 group-hover:text-neutral-300 transition-colors leading-relaxed font-light mt-3">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Footer Accent */}
                <div className="mt-6 pt-4 border-t border-white/6 flex items-center justify-between text-[11px] font-mono">
                  <span className="text-neutral-400 group-hover:text-[#ccff00] transition-colors">
                    {item.highlightTag}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-600 group-hover:text-[#ccff00] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </ScrollReveal>
          );
        })}
        </div>

        {/* Closing Philosophical Footnote */}
        <div className="mt-12 sm:mt-16 p-6 rounded-2xl border border-white/8 bg-[#090a0d] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-[#ccff00] animate-ping" />
            <p className="text-xs sm:text-sm font-mono text-neutral-300">
              <span className="text-white font-bold">CROSS-DISCIPLINARY COUPLING:</span> How analytical deduction, visual aesthetics, and emerging systems inform secure engineering.
            </p>
          </div>
          <div className="text-xs font-mono text-neutral-400 shrink-0">
            CONTINUOUS EXPERIMENTATION
          </div>
        </div>
      </div>
    </section>
  );
};
