import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { useAryanPhoto } from '../context/PhotoContext';
import { Camera, RefreshCw } from 'lucide-react';

interface InteractiveCharacterProps {
  currentSection?: string;
  size?: 'hero' | 'about' | 'compact';
  interactive?: boolean;
  className?: string;
  onHoverStateChange?: (isHovered: boolean) => void;
}

export const InteractiveCharacter: React.FC<InteractiveCharacterProps> = ({
  currentSection = 'home',
  size = 'hero',
  className = '',
  onHoverStateChange
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { photoUrl, isCustomPhoto, openFilePicker } = useAryanPhoto();
  const [hasWebGL, setHasWebGL] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Mesh and texture refs for hot updates
  const materialRef = useRef<THREE.MeshStandardMaterial | null>(null);

  // Mouse / cursor position coordinates normalized [-1, 1]
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const blinkRef = useRef({ isBlinking: false, blinkProgress: 0, nextBlinkTime: Date.now() + 3000 });
  const sectionTargetRef = useRef<{ rotY: number; rotX: number; scale: number; lightIntensity: number }>({
    rotY: 0,
    rotX: 0,
    scale: 1,
    lightIntensity: 1.2
  });

  // Update section orientation targets based on section state
  useEffect(() => {
    switch (currentSection) {
      case 'about':
        sectionTargetRef.current = { rotY: 0.22, rotX: -0.04, scale: 1.02, lightIntensity: 1.25 };
        break;
      case 'projects':
      case 'work':
        sectionTargetRef.current = { rotY: -0.18, rotX: 0.08, scale: 1.0, lightIntensity: 1.3 };
        break;
      case 'research':
        sectionTargetRef.current = { rotY: 0.12, rotX: 0.05, scale: 1.04, lightIntensity: 1.4 };
        break;
      case 'resume':
        sectionTargetRef.current = { rotY: -0.05, rotX: -0.02, scale: 0.98, lightIntensity: 1.1 };
        break;
      case 'contact':
        sectionTargetRef.current = { rotY: 0.0, rotX: 0.0, scale: 1.05, lightIntensity: 1.35 };
        break;
      case 'home':
      default:
        sectionTargetRef.current = { rotY: 0.0, rotX: 0.0, scale: 1.0, lightIntensity: 1.2 };
        break;
    }
  }, [currentSection]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const clientX = e.clientX;
    const clientY = e.clientY;

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dist = Math.hypot(clientX - centerX, clientY - centerY);
    const inRange = dist < Math.max(window.innerWidth, window.innerHeight) * 0.8;

    if (inRange) {
      const normX = ((clientX - centerX) / (window.innerWidth / 2));
      const normY = ((clientY - centerY) / (window.innerHeight / 2));
      mouseRef.current.targetX = Math.max(-0.6, Math.min(0.6, normX * 0.4));
      mouseRef.current.targetY = Math.max(-0.5, Math.min(0.5, normY * 0.3));
    }
  }, []);

  const handleMouseEnter = () => {
    setIsHovered(true);
    onHoverStateChange?.(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseRef.current.targetX = 0;
    mouseRef.current.targetY = 0;
    onHoverStateChange?.(false);
  };

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  // Dynamic texture reload when photoUrl updates
  useEffect(() => {
    if (!materialRef.current || !photoUrl) return;
    const loader = new THREE.TextureLoader();
    loader.load(
      photoUrl,
      (newTex) => {
        newTex.generateMipmaps = true;
        newTex.minFilter = THREE.LinearMipmapLinearFilter;
        if (materialRef.current) {
          materialRef.current.map = newTex;
          materialRef.current.needsUpdate = true;
        }
      },
      undefined,
      () => {
        // keep existing texture if load fails
      }
    );
  }, [photoUrl]);

  // Three.js Scene Setup
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    let animationFrameId: number;
    let renderer: THREE.WebGLRenderer | null = null;

    try {
      const width = container.clientWidth || 400;
      const height = container.clientHeight || 500;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
      camera.position.z = 3.6;

      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance'
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      // Studio Chiaroscuro Lighting
      const ambientLight = new THREE.AmbientLight(0x1a1a1f, 1.8);
      scene.add(ambientLight);

      const keyLight = new THREE.DirectionalLight(0xf2f4f8, 2.2);
      keyLight.position.set(-2, 3, 3);
      scene.add(keyLight);

      const fillLight = new THREE.DirectionalLight(0x71717a, 1.2);
      fillLight.position.set(2, 1, 2);
      scene.add(fillLight);

      // Funky Two-Tone Lighting: HOT PINK rim + ELECTRIC CHARTREUSE kicker
      const rimLight = new THREE.DirectionalLight(0xff007f, 2.4);
      rimLight.position.set(2.5, 2.5, -2);
      scene.add(rimLight);

      const chartreuseKicker = new THREE.DirectionalLight(0xccff00, 1.6);
      chartreuseKicker.position.set(-2.5, -2, -1.5);
      scene.add(chartreuseKicker);

      // Texture loader using current photoUrl
      const textureLoader = new THREE.TextureLoader();
      const texture = textureLoader.load(
        photoUrl,
        () => setIsLoaded(true),
        undefined,
        () => setHasWebGL(false)
      );
      texture.generateMipmaps = true;
      texture.minFilter = THREE.LinearMipmapLinearFilter;

      // Curved 3D plane mesh
      const geometry = new THREE.PlaneGeometry(2.1, 2.4, 32, 32);
      const pos = geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = -0.12 * (x * x) - 0.05 * (y * y);
        pos.setZ(i, z);
      }
      geometry.computeVertexNormals();

      const material = new THREE.MeshStandardMaterial({
        map: texture,
        roughness: 0.45,
        metalness: 0.15,
        transparent: true,
        opacity: 0.98
      });
      materialRef.current = material;

      const mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);

      // Dual Cyberpunk Halo Rings in HOT & CHARTREUSE
      const ringGeom = new THREE.RingGeometry(1.24, 1.27, 64);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xff007f,
        transparent: true,
        opacity: 0.22,
        side: THREE.DoubleSide
      });
      const ringMesh = new THREE.Mesh(ringGeom, ringMat);
      ringMesh.position.set(0, 0, -0.2);
      scene.add(ringMesh);

      const ringGeom2 = new THREE.RingGeometry(1.34, 1.36, 64);
      const ringMat2 = new THREE.MeshBasicMaterial({
        color: 0xccff00,
        transparent: true,
        opacity: 0.15,
        side: THREE.DoubleSide
      });
      const ringMesh2 = new THREE.Mesh(ringGeom2, ringMat2);
      ringMesh2.position.set(0, 0, -0.25);
      scene.add(ringMesh2);

      const clock = new THREE.Clock();

      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        const elapsedTime = clock.getElapsedTime();

        mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.06;
        mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.06;

        const breathingFactor = Math.sin(elapsedTime * 1.4) * 0.008;
        const subtleChestY = Math.sin(elapsedTime * 1.4) * 0.015;

        const now = Date.now();
        if (now > blinkRef.current.nextBlinkTime) {
          blinkRef.current.isBlinking = true;
          blinkRef.current.blinkProgress = 0;
          blinkRef.current.nextBlinkTime = now + 4000 + Math.random() * 4000;
        }

        if (blinkRef.current.isBlinking) {
          blinkRef.current.blinkProgress += 0.15;
          if (blinkRef.current.blinkProgress >= Math.PI) {
            blinkRef.current.isBlinking = false;
          }
        }

        const targetRotY = sectionTargetRef.current.rotY + mouseRef.current.x;
        const targetRotX = sectionTargetRef.current.rotX - mouseRef.current.y;
        const targetScale = sectionTargetRef.current.scale + breathingFactor;

        mesh.rotation.y += (targetRotY - mesh.rotation.y) * 0.05;
        mesh.rotation.x += (targetRotX - mesh.rotation.x) * 0.05;
        mesh.position.y = subtleChestY;
        mesh.scale.set(targetScale, targetScale, targetScale);

        rimLight.intensity = sectionTargetRef.current.lightIntensity + Math.sin(elapsedTime * 2.0) * 0.15;
        keyLight.position.x = -2 + mouseRef.current.x * 1.2;
        keyLight.position.y = 3 - mouseRef.current.y * 1.2;

        ringMesh.rotation.z = elapsedTime * 0.05;

        renderer?.render(scene, camera);
      };

      animate();

      const handleResize = () => {
        if (!container || !renderer) return;
        const newWidth = container.clientWidth;
        const newHeight = container.clientHeight;
        camera.aspect = newWidth / newHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(newWidth, newHeight);
      };

      window.addEventListener('resize', handleResize);

      return () => {
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(animationFrameId);
        geometry.dispose();
        ringGeom.dispose();
        material.dispose();
        ringMat.dispose();
        texture.dispose();
        renderer?.dispose();
      };
    } catch {
      setHasWebGL(false);
    }
  }, []);

  const sizeClasses = {
    hero: 'w-[270px] h-[330px] sm:w-[320px] sm:h-[390px] md:w-[340px] md:h-[420px] lg:w-[330px] lg:h-[410px] xl:w-[380px] xl:h-[470px] max-w-full',
    about: 'w-[260px] h-[320px] sm:w-[300px] sm:h-[380px] max-w-full',
    compact: 'w-[140px] h-[160px]'
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative isolate select-none flex items-center justify-center ${sizeClasses[size]} ${className}`}
      aria-label="Aryan Kaushal Interactive Digital Twin"
    >
      {/* Funky Ambient Dual Back Glow */}
      <div 
        className="absolute inset-0 -z-10 rounded-full bg-gradient-to-tr from-[#ff007f]/15 via-transparent to-[#ccff00]/10 blur-3xl pointer-events-none transition-opacity duration-700"
        style={{ opacity: isHovered ? 0.95 : 0.45 }}
      />

      {/* Frame Border Outline with funky hot hover & chartreuse status */}
      <div className="absolute inset-2 sm:inset-4 rounded-3xl border border-white/10 pointer-events-none transition-all duration-500 group-hover:border-[#ff007f]/50 group-hover:shadow-[0_0_30px_rgba(255,0,127,0.15)]">
        <div className="absolute -top-1 -left-1 w-2.5 h-2.5 border-t-2 border-l-2 border-[#ff007f]" />
        <div className="absolute -top-1 -right-1 w-2.5 h-2.5 border-t-2 border-r-2 border-[#ccff00]" />
        <div className="absolute -bottom-1 -left-1 w-2.5 h-2.5 border-b-2 border-l-2 border-[#ccff00]" />
        <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 border-b-2 border-r-2 border-[#ff007f]" />

        {/* Status watermark */}
        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] font-mono tracking-wider">
          <span className="flex items-center gap-1.5 text-neutral-300">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#ccff00] shadow-[0_0_8px_#ccff00] animate-pulse" />
            {isCustomPhoto ? 'EXACT ATTACHED PHOTO' : 'DIGITAL TWIN · REAL IDENTITY'}
          </span>
          <span className="text-[#ccff00] font-semibold hidden sm:inline">STATE: {currentSection.toUpperCase()}</span>
        </div>
      </div>

      {/* Action button overlay on hover to reload/select exact attached photo */}
      <button
        onClick={openFilePicker}
        className="absolute top-6 right-6 z-20 opacity-0 hover:opacity-100 transition-opacity bg-black/85 hover:bg-[#ff007f] hover:text-black hover:font-bold border border-white/20 hover:border-[#ff007f] hover:shadow-[0_0_15px_rgba(255,0,127,0.5)] text-white text-[10px] font-mono px-2.5 py-1 rounded-lg flex items-center gap-1.5 backdrop-blur-xs shadow-lg cursor-pointer"
        title="Select your exact WhatsApp image or drag & drop anywhere"
      >
        <Camera className="w-3 h-3 text-[#ccff00]" />
        <span>{isCustomPhoto ? 'REPLACE PHOTO' : 'USE EXACT PHOTO'}</span>
      </button>

      {/* WebGL Canvas */}
      {hasWebGL ? (
        <canvas
          ref={canvasRef}
          className={`w-full h-full object-contain cursor-grab active:cursor-grabbing transition-opacity duration-700 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ) : (
        <div 
          className="relative w-full h-full overflow-hidden rounded-2xl flex items-center justify-center p-4 transition-transform duration-300"
          style={{
            transform: `perspective(1000px) rotateY(${mouseRef.current.targetX * 15}deg) rotateX(${-mouseRef.current.targetY * 12}deg)`
          }}
        >
          <img
            src={photoUrl}
            alt="Aryan Kaushal Identity Portrait"
            className="w-full h-full object-cover rounded-xl filter grayscale contrast-125"
            referrerPolicy="no-referrer"
          />
        </div>
      )}

      {/* Loading Skeleton */}
      {!isLoaded && hasWebGL && (
        <div className="absolute inset-8 rounded-2xl bg-neutral-900/60 animate-pulse flex items-center justify-center">
          <span className="text-xs font-mono text-neutral-500 tracking-wider">INITIALIZING TWIN...</span>
        </div>
      )}
    </div>
  );
};
