import React, { useEffect, useRef, useState } from 'react';

export type AmbientVisualMode = 'neural' | 'grid' | 'minimal';

const MODE_KEY = 'aryan_visual_mode_v1';

export const getAmbientMode = (): AmbientVisualMode => {
  if (typeof window === 'undefined') return 'neural';
  try {
    const saved = localStorage.getItem(MODE_KEY);
    if (saved === 'neural' || saved === 'grid' || saved === 'minimal') return saved;
  } catch {
    // fallback
  }
  return 'neural';
};

export const setAmbientMode = (mode: AmbientVisualMode): void => {
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(MODE_KEY, mode);
      window.dispatchEvent(new CustomEvent('aryan-visual-mode-changed', { detail: mode }));
    } catch {
      // fallback
    }
  }
};

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseRadius: number;
  color: string;
}

export const AmbientCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<AmbientVisualMode>(getAmbientMode());
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({ x: -1000, y: -1000, active: false });

  useEffect(() => {
    const handleModeChange = (e: Event) => {
      const custom = e as CustomEvent;
      if (custom.detail) {
        setMode(custom.detail);
      }
    };
    window.addEventListener('aryan-visual-mode-changed', handleModeChange);
    return () => window.removeEventListener('aryan-visual-mode-changed', handleModeChange);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize, { passive: true });

    // Track mouse coordinates
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave, { passive: true });

    // Initialize particles for Neural Mode
    const particleCount = Math.min(55, Math.floor((width * height) / 22000));
    const particles: Particle[] = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        baseRadius: Math.random() * 1.5 + 1.0,
        color: Math.random() > 0.7 ? '#ff007f' : Math.random() > 0.4 ? '#ccff00' : '#e2e8f0'
      });
    }

    let gridOffset = 0;

    // Render Loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (mode === 'neural') {
        const mouse = mouseRef.current;

        // Draw connections
        for (let i = 0; i < particles.length; i++) {
          const p1 = particles[i];

          // Update positions
          p1.x += p1.vx;
          p1.y += p1.vy;

          if (p1.x < 0) p1.x = width;
          if (p1.x > width) p1.x = 0;
          if (p1.y < 0) p1.y = height;
          if (p1.y > height) p1.y = 0;

          // Mouse attraction
          if (mouse.active) {
            const dx = mouse.x - p1.x;
            const dy = mouse.y - p1.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 180 && dist > 1) {
              const force = (180 - dist) / 180;
              p1.x += (dx / dist) * force * 0.6;
              p1.y += (dy / dist) * force * 0.6;
            }
          }

          // Draw particle
          ctx.beginPath();
          ctx.arc(p1.x, p1.y, p1.baseRadius, 0, Math.PI * 2);
          ctx.fillStyle = p1.color === '#ff007f' ? 'rgba(255, 0, 127, 0.75)' : p1.color === '#ccff00' ? 'rgba(204, 255, 0, 0.75)' : 'rgba(255, 255, 255, 0.25)';
          ctx.fill();

          // Connect nearby particles
          for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 110) {
              const alpha = (1 - dist / 110) * 0.14;
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
              ctx.lineWidth = 0.75;
              ctx.stroke();
            }
          }

          // Connect to mouse
          if (mouse.active) {
            const dx = p1.x - mouse.x;
            const dy = p1.y - mouse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 130) {
              const alpha = (1 - dist / 130) * 0.35;
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(mouse.x, mouse.y);
              ctx.strokeStyle = p1.color === '#ccff00' ? `rgba(204, 255, 0, ${alpha})` : `rgba(255, 0, 127, ${alpha})`;
              ctx.lineWidth = 1.2;
              ctx.stroke();
            }
          }
        }
      } else if (mode === 'grid') {
        // High-Precision Cyber Coordinate Grid with Subtle Sweep
        gridOffset = (gridOffset + 0.15) % 40;
        const gridSize = 40;

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.025)';
        ctx.lineWidth = 0.5;

        // Vertical lines
        for (let x = 0; x < width; x += gridSize) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, height);
          ctx.stroke();
        }

        // Horizontal lines
        for (let y = 0; y < height; y += gridSize) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
          ctx.stroke();
        }

        // Mouse radar coordinate crosshair
        const mouse = mouseRef.current;
        if (mouse.active) {
          ctx.strokeStyle = 'rgba(255, 0, 127, 0.28)';
          ctx.lineWidth = 1;

          // Crosshair lines
          ctx.beginPath();
          ctx.moveTo(mouse.x, 0);
          ctx.lineTo(mouse.x, height);
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(0, mouse.y);
          ctx.lineTo(width, mouse.y);
          ctx.stroke();

          // Radar circle in funky chartreuse
          ctx.beginPath();
          ctx.arc(mouse.x, mouse.y, 45, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(204, 255, 0, 0.4)';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      } else {
        // Minimal Mode: Soft ambient radial sheen in hot pink and chartreuse under cursor
        const mouse = mouseRef.current;
        if (mouse.active) {
          const grad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 220);
          grad.addColorStop(0, 'rgba(255, 0, 127, 0.08)');
          grad.addColorStop(0.5, 'rgba(204, 255, 0, 0.04)');
          grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, width, height);
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [mode]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-80"
      style={{ willChange: 'transform' }}
    />
  );
};
