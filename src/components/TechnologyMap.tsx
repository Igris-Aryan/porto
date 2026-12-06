import React, { useState } from 'react';
import { ecosystemNodes, EcosystemNode } from '../data/skills';
import { Network, Info } from 'lucide-react';

interface TechnologyMapProps {
  onCursorChange?: (mode: 'default' | 'hover') => void;
  onNodeSelect?: (nodeId: string) => void;
}

export const TechnologyMap: React.FC<TechnologyMapProps> = ({
  onCursorChange,
  onNodeSelect
}) => {
  const [selectedNodeId, setSelectedNodeId] = useState<string>("aryan");

  const selectedNode = ecosystemNodes.find(n => n.id === selectedNodeId) || ecosystemNodes[0];

  // Coordinates on a 500x500 normalized canvas
  const nodePositions: Record<string, { x: number; y: number }> = {
    aryan: { x: 250, y: 250 },
    ai: { x: 250, y: 80 },
    cybersecurity: { x: 390, y: 130 },
    software: { x: 410, y: 310 },
    automation: { x: 330, y: 430 },
    linux: { x: 170, y: 430 },
    systems: { x: 90, y: 310 },
    research: { x: 110, y: 130 }
  };

  const handleNodeClick = (node: EcosystemNode) => {
    setSelectedNodeId(node.id);
    onNodeSelect?.(node.id);
  };

  const isConnected = (sourceId: string, targetId: string) => {
    if (selectedNodeId === 'aryan') return true;
    if (sourceId === selectedNodeId || targetId === selectedNodeId) return true;
    const current = ecosystemNodes.find(n => n.id === selectedNodeId);
    return !!current?.connectedTo.includes(targetId) || !!current?.connectedTo.includes(sourceId);
  };

  return (
    <section className="py-20 border-t border-white/5 relative bg-[#090a0d]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2.5 text-xs font-mono tracking-widest text-neutral-400 uppercase mb-3">
              <span className="w-2 h-2 bg-[#ff007f] shadow-[0_0_8px_#ff007f] rounded-xs" />
              <span>SYSTEMS ARCHITECTURE MAP</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white tracking-tight">
              INTERCONNECTED ECOSYSTEM
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-mono text-neutral-400 max-w-sm">
            Interactive structural diagram representing cross-disciplinary synthesis and systems convergence.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Interactive Topology Graph (7 cols) */}
          <div className="lg:col-span-7 relative p-4 sm:p-8 rounded-3xl border border-white/8 bg-[#07080a] flex items-center justify-center min-h-[420px] sm:min-h-[500px]">
            {/* SVG Visual Canvas */}
            <svg
              viewBox="0 0 500 500"
              className="w-full h-auto max-w-[480px] select-none"
            >
              {/* Outer boundary guidelines */}
              <circle cx="250" cy="250" r="185" fill="none" stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" />
              <circle cx="250" cy="250" r="90" fill="none" stroke="rgba(255,255,255,0.06)" />

              {/* Interconnection Lines */}
              {ecosystemNodes.map((node) => {
                const start = nodePositions[node.id];
                if (!start) return null;

                return node.connectedTo.map((targetId) => {
                  const end = nodePositions[targetId];
                  if (!end) return null;
                  const active = isConnected(node.id, targetId);

                  return (
                    <line
                      key={`${node.id}-${targetId}`}
                      x1={start.x}
                      y1={start.y}
                      x2={end.x}
                      y2={end.y}
                      stroke={active ? (selectedNodeId === node.id || selectedNodeId === targetId ? '#ff007f' : 'rgba(204,255,0,0.45)') : 'rgba(255,255,255,0.04)'}
                      strokeWidth={active && (selectedNodeId === node.id || selectedNodeId === targetId) ? 2 : 1}
                      strokeDasharray={selectedNodeId !== 'aryan' && active ? 'none' : '4 4'}
                      className="transition-all duration-500"
                    />
                  );
                });
              })}

              {/* Render Nodes */}
              {ecosystemNodes.map((node) => {
                const pos = nodePositions[node.id];
                if (!pos) return null;
                const isSelected = selectedNodeId === node.id;
                const isCenter = node.id === 'aryan';
                const isRelated = isConnected(selectedNodeId, node.id);

                return (
                  <g
                    key={node.id}
                    onClick={() => handleNodeClick(node)}
                    onMouseEnter={() => onCursorChange?.('hover')}
                    onMouseLeave={() => onCursorChange?.('default')}
                    className="cursor-pointer group"
                  >
                    {/* Pulsing ring on selected */}
                    {isSelected && (
                      <circle
                        cx={pos.x}
                        cy={pos.y}
                        r={isCenter ? 36 : 28}
                        fill="none"
                        stroke="#ff007f"
                        strokeWidth="1.5"
                        className="animate-ping opacity-40"
                      />
                    )}

                    {/* Node circle */}
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={isCenter ? 32 : 22}
                      fill={isSelected ? (isCenter ? '#ff007f' : '#ccff00') : isCenter ? '#18181b' : '#0e0f13'}
                      stroke={isSelected ? '#ffffff' : isRelated ? 'rgba(204,255,0,0.6)' : 'rgba(255,255,255,0.1)'}
                      strokeWidth={isSelected ? 2 : 1}
                      className="transition-all duration-300 group-hover:stroke-white"
                    />

                    {/* Node text label */}
                    <text
                      x={pos.x}
                      y={pos.y + (isCenter ? 4 : 3)}
                      textAnchor="middle"
                      fill={isSelected ? (isCenter ? '#ffffff' : '#000000') : isRelated ? '#ededed' : '#71717a'}
                      fontSize={isCenter ? '11' : '8.5'}
                      fontFamily="var(--font-mono)"
                      fontWeight={isSelected ? '700' : '400'}
                      letterSpacing="0.05em"
                      className="pointer-events-none select-none uppercase"
                    >
                      {node.name}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="absolute bottom-4 left-6 text-[10px] font-mono text-neutral-400">
              [ CLICK ANY NODE TO TRACE CONVERGENCE ]
            </div>
          </div>

          {/* Node Specification Panel (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl border border-white/10 bg-[#0c0d10] space-y-6 shadow-xl">
              <div className="flex items-center justify-between border-b border-white/8 pb-4">
                <div className="flex items-center gap-2 text-xs font-mono text-[#ccff00] font-bold">
                  <Network className="w-4 h-4 text-[#ccff00]" />
                  <span>CONVERGENCE NODE</span>
                </div>
                <span className="text-xs font-mono text-neutral-400">
                  {selectedNode.group}
                </span>
              </div>

              <div>
                <h3 className="text-3xl font-display font-bold text-white mb-2">
                  {selectedNode.name}
                </h3>
                <p className="text-base text-neutral-300 leading-relaxed font-light">
                  {selectedNode.description}
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/8">
                <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider block">
                  SYNTACTICALLY LINKED DISCIPLINES
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedNode.connectedTo.map((cId) => {
                    const linked = ecosystemNodes.find(n => n.id === cId);
                    if (!linked) return null;
                    return (
                      <button
                        key={cId}
                        onClick={() => setSelectedNodeId(cId)}
                        onMouseEnter={() => onCursorChange?.('hover')}
                        onMouseLeave={() => onCursorChange?.('default')}
                        className="px-3 py-1 text-xs font-mono bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-neutral-300 hover:text-white transition-colors"
                      >
                        → {linked.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2 text-xs font-mono text-neutral-400 flex items-center gap-2">
                <Info className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                <span>Aryan's engineering philosophy views systems, security, and AI as interdependent feedback loops.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
