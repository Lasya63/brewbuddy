'use client';
import { useEffect, useRef, useState } from 'react';

interface ScrollAnimationOptions {
  totalFrames: number;
  sectionRef: React.RefObject<HTMLDivElement | null>;
  lerpFactor?: number;
}

interface ScrollAnimationReturn {
  frameIndex: number;
  scrollProgress: number;
  isReady: boolean;
}

export function useScrollAnimation({
  totalFrames,
  sectionRef,
  lerpFactor = 0.12,
}: ScrollAnimationOptions): ScrollAnimationReturn {
  const [frameIndex, setFrameIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);

  const currentFrameRef = useRef(0);
  const targetFrameRef = useRef(0);
  const rafRef = useRef<number>(0);
  const isRunningRef = useRef(false);

  useEffect(() => {
    setIsReady(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      const sectionHeight = section.offsetHeight;
      const scrollableHeight = sectionHeight - window.innerHeight;

      const rawProgress = (window.scrollY - sectionTop) / scrollableHeight;
      const clampedProgress = Math.max(0, Math.min(1, rawProgress));

      setScrollProgress(clampedProgress);
      targetFrameRef.current = clampedProgress * (totalFrames - 1);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionRef, totalFrames]);

  useEffect(() => {
    if (!isReady) return;

    const animate = () => {
      const current = currentFrameRef.current;
      const target = targetFrameRef.current;
      const diff = target - current;

      if (Math.abs(diff) > 0.01) {
        currentFrameRef.current = current + diff * lerpFactor;
        const newIndex = Math.round(currentFrameRef.current);
        const clamped = Math.max(0, Math.min(totalFrames - 1, newIndex));
        setFrameIndex(clamped);
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    isRunningRef.current = true;
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      isRunningRef.current = false;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isReady, lerpFactor, totalFrames]);

  return { frameIndex, scrollProgress, isReady };
}
