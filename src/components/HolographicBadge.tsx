import React, { useState, useRef } from 'react';
import { ShieldCheck, QrCode, Cpu, ArrowRightLeft, Sparkles } from 'lucide-react';
import { useAryanPhoto } from '../context/PhotoContext';
import { playUiClick, playUiHover } from '../utils/audio';

interface HolographicBadgeProps {
  onCursorChange?: (mode: 'default' | 'hover') => void;
}

export const HolographicBadge: React.FC<HolographicBadgeProps> = ({ onCursorChange }) => {
  const { photoUrl } = useAryanPhoto();
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [sheenPos, setSheenPos] = useState({ x: 50, y: 50 });
  const [isFlipped, setIsFlipped] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotX = -((y - centerY) / centerY) * 12;
    const rotY = ((x - centerX) / centerX) * 12;

    setRotateX(rotX);
    setRotateY(rotY);
    setSheenPos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100
    });
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setSheenPos({ x: 50, y: 50 });
    onCursorChange?.('default');
  };

  const handleFlip = () => {
    playUiClick();
    setIsFlipped(!isFlipped);
  };

  return (
    <div className="w-full flex flex-col items-center select-none py-6">
      <div className="flex items-center justify-between w-full max-w-sm mb-3 px-1 text-xs font-mono text-neutral-400">
        <span className="flex items-center gap-1.5 text-neutral-300">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          VERIFIED IDENTITY CARD
        </span>
        <button
          onClick={handleFlip}
          onMouseEnter={() => {
            playUiHover();
            onCursorChange?.('hover');
          }}
          onMouseLeave={() => onCursorChange?.('default')}
          className="flex items-center gap-1 text-[11px] text-[#ff007f] hover:text-[#ccff00] transition-colors cursor-pointer font-bold"
        >
          <ArrowRightLeft className="w-3 h-3 text-[#ccff00]" />
          <span>{isFlipped ? 'VIEW FRONT' : 'FLIP BADGE'}</span>
        </button>
      </div>

      {/* 3D Perspective Card Container */}
      <div
        className="w-full max-w-sm h-60 sm:h-64 cursor-pointer perspective-[1000px]"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={() => onCursorChange?.('hover')}
        onClick={handleFlip}
      >
        <div
          ref={cardRef}
          style={{
            transform: `rotateX(${rotateX}deg) rotateY(${rotateY + (isFlipped ? 180 : 0)}deg)`,
            transformStyle: 'preserve-3d',
            transition: 'transform 0.15s ease-out'
          }}
          className="relative w-full h-full rounded-2xl bg-gradient-to-br from-[#12141a] via-[#0b0c10] to-[#151720] border border-white/15 p-5 shadow-2xl overflow-hidden group"
        >
          {/* Funky Holographic Sheen Layer in Chartreuse & Hot Pink */}
          <div
            className="absolute inset-0 pointer-events-none opacity-45 group-hover:opacity-85 transition-opacity"
            style={{
              background: `radial-gradient(circle at ${sheenPos.x}% ${sheenPos.y}%, rgba(204,255,0,0.22) 0%, rgba(255,0,127,0.18) 35%, transparent 70%)`
            }}
          />

          {/* Microcircuit watermark texture */}
          <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:12px_12px] pointer-events-none" />

          {/* FRONT OF CARD */}
          {!isFlipped ? (
            <div className="relative h-full flex flex-col justify-between z-10">
              {/* Header row */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-[#ccff00]" />
                  <span className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase">
                    CSE SPECIALIST · 2026
                  </span>
                </div>
                <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#ccff00]/15 border border-[#ccff00]/40 text-[#ccff00] font-bold shadow-[0_0_8px_rgba(204,255,0,0.2)]">
                  ACTIVE
                </span>
              </div>

              {/* Identity row with Aryan's photo */}
              <div className="flex items-center gap-4 my-auto">
                <div className="relative w-20 h-20 sm:w-22 sm:h-22 rounded-xl overflow-hidden border border-[#ff007f]/40 shrink-0 shadow-lg shadow-[#ff007f]/10">
                  <img
                    src={photoUrl}
                    alt="Aryan Kaushal"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
                </div>

                <div className="space-y-1 min-w-0">
                  <div className="text-lg sm:text-xl font-display font-bold text-white tracking-tight leading-tight">
                    ARYAN KAUSHAL
                  </div>
                  <div className="text-xs font-mono text-[#ff007f] font-bold tracking-wide">
                    SYSTEMS & CYBERSECURITY
                  </div>
                  <div className="text-[10px] font-mono text-neutral-400 truncate">
                    aryankaushal269@gmail.com
                  </div>
                </div>
              </div>

              {/* Bottom security strip */}
              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-neutral-500">
                <span>UID: AK-8710-2026-CS</span>
                <span className="text-neutral-400">CLICK TO FLIP ↻</span>
              </div>
            </div>
          ) : (
            /* BACK OF CARD */
            <div 
              className="relative h-full flex flex-col justify-between z-10"
              style={{ transform: 'rotateY(180deg)' }}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase">
                  PUBLIC KEY & VERIFICATION
                </span>
                <QrCode className="w-4 h-4 text-neutral-400" />
              </div>

              <div className="space-y-2 text-xs font-mono text-neutral-300">
                <div>
                  <span className="text-[10px] text-neutral-500 block uppercase">CORE FOCUS</span>
                  <span>Intelligent Autonomous Defense & SCADA</span>
                </div>
                <div>
                  <span className="text-[10px] text-neutral-500 block uppercase">PGP FINGERPRINT</span>
                  <span className="text-[10px] text-emerald-400 font-mono break-all">
                    4A7F 9B2C E01D 83F5 62BA C184 7D3E
                  </span>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-neutral-500">
                <span>NEW DELHI · INDIA</span>
                <span className="text-white hover:underline">CLICK TO RETURN</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
