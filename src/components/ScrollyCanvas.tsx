'use client';

import { useRef, useEffect, useState } from 'react';
import { useScroll } from 'framer-motion';

const FRAME_COUNT = 120;
const FRAME_PREFIX = '/sequence/frame_';
const FRAME_SUFFIX = '_delay-0.066s.png';

function getFrameUrl(index: number): string {
  const frameNum = index.toString().padStart(3, '0');
  return `${FRAME_PREFIX}${frameNum}${FRAME_SUFFIX}`;
}

function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops: number[] = Array(columns).fill(1);

    const draw = () => {
      ctx.fillStyle = 'rgba(18, 18, 18, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#00ff41';
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;
        
        ctx.fillStyle = `hsl(${120 + Math.random() * 60}, 100%, ${50 + Math.random() * 50}%)`;
        ctx.fillText(char, x, y);

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 50);

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [images, setImages] = useState<HTMLImageElement[]>([]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = getFrameUrl(i);
      img.onload = () => {
        loadedCount++;
        if (loadedCount === FRAME_COUNT) {
          setImages(loadedImages);
        }
      };
      loadedImages.push(img);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (value) => {
      const frameIndex = Math.round(value * (FRAME_COUNT - 1));
      setCurrentFrame(frameIndex);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  const currentImage = images[currentFrame];

  return (
    <div ref={containerRef} className="h-[500vh]">
      <MatrixRain />
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden bg-transparent p-4 md:p-8 lg:p-12">
        <div className="relative rounded-lg border-4 border-[#2a2a2a] bg-black p-2 shadow-2xl md:p-3 lg:p-4">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded bg-[#1a1a1a] px-3 py-1 text-xs text-gray-500 md:text-sm">
            <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-red-500 md:mr-2"></span>
            <span className="hidden md:inline">NOW PLAYING</span>
          </div>
          {images.length > 0 && currentImage ? (
            <img
              src={currentImage.src}
              alt="Animation frame"
              className="h-[50vh] max-h-[400px] w-auto max-w-[90vw] rounded bg-black object-contain md:max-h-[500px] lg:max-h-[600px]"
            />
          ) : (
            <div className="h-[50vh] max-h-[400px] w-auto max-w-[90vw] rounded bg-black object-contain md:max-h-[500px] lg:max-h-[600px] flex items-center justify-center">
              <span className="text-gray-500">Loading...</span>
            </div>
          )}
          <div className="mt-2 flex justify-between text-xs text-gray-600 md:mt-3 md:text-sm">
            <span>◀ PREV</span>
            <span className="animate-pulse">● PLAYING</span>
            <span>NEXT ▶</span>
          </div>
        </div>
      </div>
    </div>
  );
}
