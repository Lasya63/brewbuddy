'use client';
import { useEffect, useRef } from 'react';

interface FrameCanvasProps {
  images: HTMLImageElement[];
  frameIndex: number;
  className?: string;
}

export default function FrameCanvas({ images, frameIndex, className }: FrameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = images[frameIndex];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    // Hi-DPI / Retina support
    const dpr = window.devicePixelRatio || 1;
    const W = canvas.clientWidth;
    const H = canvas.clientHeight;

    if (canvas.width !== W * dpr || canvas.height !== H * dpr) {
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);
    }

    // Cover the canvas while maintaining aspect ratio
    const imgAspect = img.naturalWidth / img.naturalHeight;
    const canvasAspect = W / H;

    let drawW: number, drawH: number, offsetX: number, offsetY: number;

    if (imgAspect > canvasAspect) {
      drawH = H;
      drawW = H * imgAspect;
      offsetX = (W - drawW) / 2;
      offsetY = 0;
    } else {
      drawW = W;
      drawH = W / imgAspect;
      offsetX = 0;
      offsetY = (H - drawH) / 2;
    }

    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  }, [images, frameIndex]);

  // Handle window resize
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const observer = new ResizeObserver(() => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const dpr = window.devicePixelRatio || 1;
      const W = canvas.clientWidth;
      const H = canvas.clientHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);
    });
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ display: 'block', width: '100%', height: '100%' }}
    />
  );
}
