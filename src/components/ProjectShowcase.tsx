import React, { useState } from 'react';
import { ArrowUpRight, Clock } from 'lucide-react';
import { Project, projectsData } from '../data/projects';
import { ProjectCaseStudy } from './ProjectCaseStudy';
import { ScrollReveal } from './ScrollReveal';
import { playUiClick, playUiHover } from '../utils/audio';

interface ProjectShowcaseProps {
  onCursorChange?: (mode: 'default' | 'hover' | 'project' | 'link', text?: string) => void;
  onProjectSelect?: (project: Project | null) => void;
}

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({
  onCursorChange,
  onProjectSelect
}) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);

  const handleOpenCaseStudy = (project: Project) => {
    playUiClick();
    setSelectedProject(project);
    onProjectSelect?.(project);
  };

  const handleCloseCaseStudy = () => {
    setSelectedProject(null);
    onProjectSelect?.(null);
  };

  return (
    <section id="work" className="py-24 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <div className="flex items-center gap-2.5 text-xs font-mono tracking-widest text-neutral-400 uppercase mb-3">
                <span className="w-1.5 h-1.5 bg-[#ccff00] shadow-[0_0_8px_#ccff00]" />
                <span>04 / SELECTED WORK</span>
              </div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-white tracking-tight">
                ENGINEERED<br />
                <span className="text-neutral-400">PROTOTYPES.</span>
              </h2>
            </div>
            <p className="text-sm font-mono text-neutral-400 max-w-sm">
              Deep technical investigations, AI threat mitigation pipelines, and low-latency distributed software.
            </p>
          </div>
        </ScrollReveal>

        {/* Large Editorial Project Presentations (Alternating or Large Flow) */}
        <div className="space-y-16 sm:space-y-24">
          {projectsData.map((project, idx) => {
            const isHovered = hoveredProjectId === project.id;
            const isEven = idx % 2 === 0;

            return (
              <ScrollReveal key={project.id} scale distance={28} delay={idx * 0.05}>
                <div
                  onClick={() => handleOpenCaseStudy(project)}
                  onMouseEnter={() => {
                    playUiHover();
                    setHoveredProjectId(project.id);
                    onCursorChange?.('project', 'CASE STUDY');
                  }}
                onMouseLeave={() => {
                  setHoveredProjectId(null);
                  onCursorChange?.('default');
                }}
                className="group cursor-pointer rounded-3xl border border-white/8 bg-[#0c0d10] p-6 sm:p-10 transition-all duration-500 hover:border-[#ff007f]/35 hover:bg-[#0e0f13] shadow-xl hover:shadow-[0_0_30px_rgba(255,0,127,0.08)]"
              >
                <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                  isEven ? '' : 'lg:flex-row-reverse'
                }`}>
                  {/* Visual Asset Plate (7 cols) */}
                  <div className={`lg:col-span-7 relative rounded-2xl overflow-hidden aspect-video bg-black border border-white/10 ${
                    isEven ? 'order-1' : 'order-1 lg:order-2'
                  }`}>
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover filter contrast-110 group-hover:scale-105 transition-transform duration-700 ease-out"
                      referrerPolicy="no-referrer"
                    />

                    {/* Subtle gradient vignette */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

                    {/* Corner Tag with Status & Estimated Reading Time */}
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <div className="text-[10px] font-mono text-neutral-300 bg-black/70 backdrop-blur-xs px-2.5 py-1 rounded border border-white/10">
                        {project.status}
                      </div>
                      <div className="text-[10px] font-mono text-[#ccff00] bg-black/75 backdrop-blur-xs px-2 py-1 rounded border border-[#ccff00]/30 flex items-center gap-1 font-medium shadow-[0_0_8px_rgba(204,255,0,0.15)]">
                        <Clock className="w-3 h-3 text-[#ccff00]" />
                        <span>{project.readTime}</span>
                      </div>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono text-neutral-300">
                      <span>{project.subCategory}</span>
                      <span className="hidden sm:inline">0{idx + 1} OF 04</span>
                    </div>
                  </div>

                  {/* Editorial Description Column (5 cols) */}
                  <div className={`lg:col-span-5 space-y-6 ${
                    isEven ? 'order-2' : 'order-2 lg:order-1'
                  }`}>
                    {/* Project Number, Category & Reading Time */}
                    <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-neutral-400">
                      <span className="text-xl font-display font-bold text-[#ff007f]">
                        {project.number}
                      </span>
                      <span>/</span>
                      <span className="uppercase tracking-wider">{project.category}</span>
                      <span>/</span>
                      <span className="text-[#ccff00] font-medium flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#ccff00]" />
                        {project.readTime}
                      </span>
                    </div>

                    {/* Project Title */}
                    <h3 className="text-2xl sm:text-3xl font-display font-bold text-white group-hover:text-neutral-100 transition-colors leading-tight">
                      {project.title}
                    </h3>

                    {/* Summary */}
                    <p className="text-sm sm:text-base text-neutral-400 leading-relaxed font-light">
                      {project.summary}
                    </p>

                    {/* Unboxed tags */}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-neutral-400 pt-1">
                      {project.tags.map((tag, tIdx) => (
                        <React.Fragment key={tag}>
                          <span className="text-neutral-300">{tag}</span>
                          {tIdx < project.tags.length - 1 && <span className="text-neutral-700">·</span>}
                        </React.Fragment>
                      ))}
                    </div>

                    {/* Interactive Action Link */}
                    <div className="pt-4 flex items-center gap-2 text-xs font-mono tracking-wider text-white group-hover:text-[#ccff00] transition-colors">
                      <span>EXPLORE CASE STUDY & ARCHITECTURE</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 text-[#ccff00]" />
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
        </div>
      </div>

      {/* Case Study Modal Drawer */}
      {selectedProject && (
        <ProjectCaseStudy
          project={selectedProject}
          onClose={handleCloseCaseStudy}
          onCursorChange={onCursorChange}
        />
      )}
    </section>
  );
};
