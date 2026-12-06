import React, { useEffect, useState, useRef } from 'react';

export type CursorMode = 'default' | 'hover' | 'project' | 'drag' | 'link';

interface CustomCursorProps {
  cursorMode?: CursorMode;
  cursorText?: string;
}

export const CustomCursor: React.FC<CustomCursorProps> = ({
  cursorMode = 'default',
  cursorText = ''
}) => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [lerpPos, setLerpPos] = useState({ x: -100, y: -100 });
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const targetRef = useRef({ x: -100, y: -100 });
  const lerpRef = useRef({ x: -100, y: -100 });

  useEffect(() => {
    // Detect touch device
    const checkTouch = () => {
      return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    };
    setIsTouchDevice(checkTouch());

    const updatePosition = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', updatePosition, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    // Smooth RAF lerp loop for outer following ring (Awwwards-grade momentum)
    let animId: number;
    const lerpLoop = () => {
      const dx = targetRef.current.x - lerpRef.current.x;
      const dy = targetRef.current.y - lerpRef.current.y;
      
      // Interpolate with weighted friction
      lerpRef.current.x += dx * 0.22;
      lerpRef.current.y += dy * 0.22;

      setLerpPos({ x: lerpRef.current.x, y: lerpRef.current.y });
      animId = requestAnimationFrame(lerpLoop);
    };
    animId = requestAnimationFrame(lerpLoop);

    return () => {
      window.removeEventListener('mousemove', updatePosition);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      cancelAnimationFrame(animId);
    };
  }, [isVisible]);

  if (isTouchDevice || !isVisible) {
    return null;
  }

  // Dynamic styling based on cursor mode
  const getCursorStyles = () => {
    switch (cursorMode) {
      case 'project':
        return 'w-16 h-16 bg-[#ccff00] text-black font-mono text-[10px] font-bold tracking-wider shadow-[0_0_24px_rgba(204,255,0,0.5)]';
      case 'hover':
      case 'link':
        return 'w-11 h-11 bg-transparent border-2 border-[#ff007f] shadow-[0_0_18px_rgba(255,0,127,0.45)] backdrop-blur-xs';
      case 'drag':
        return 'w-14 h-14 bg-[#ff007f] text-black font-mono text-[9px] font-bold shadow-[0_0_24px_rgba(255,0,127,0.55)]';
      default:
        return 'w-6 h-6 bg-white/10 border border-white/40';
    }
  };

  return (
    <>
      {/* Outer fluid follow circle (lerped momentum) */}
      <div
        className={`fixed top-0 left-0 pointer-events-none z-50 rounded-full flex items-center justify-center transition-all duration-150 ease-out ${getCursorStyles()}`}
        style={{
          transform: `translate3d(${lerpPos.x}px, ${lerpPos.y}px, 0) translate(-50%, -50%)`,
          willChange: 'transform'
        }}
      >
        {cursorMode === 'project' && (cursorText || 'VIEW')}
        {cursorMode === 'drag' && (cursorText || 'DRAG')}
      </div>

      {/* Immediate center pinpoint in electric chartreuse */}
      <div
        className="fixed top-0 left-0 pointer-events-none z-50 w-1.5 h-1.5 bg-[#ccff00] rounded-full shadow-[0_0_8px_#ccff00] transition-opacity duration-150"
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%)`,
          opacity: cursorMode === 'project' || cursorMode === 'drag' ? 0 : 1,
          willChange: 'transform'
        }}
      />
    </>
  );
};
