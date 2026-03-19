'use client';
import { useEffect, useRef, useState } from 'react';

interface PreloaderReturn {
  images: HTMLImageElement[];
  loadedCount: number;
  isLoaded: boolean;
  progress: number;
}

export function useFramePreloader(
  totalFrames: number,
  framePath: (i: number) => string
): PreloaderReturn {
  const [loadedCount, setLoadedCount] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const imagesRef = useRef<HTMLImageElement[]>([]);

  useEffect(() => {
    const images: HTMLImageElement[] = new Array(totalFrames);
    let loaded = 0;

    // Preload in batches for better performance
    const BATCH_SIZE = 10;
    let currentBatch = 0;

    const loadBatch = (batchIndex: number) => {
      const start = batchIndex * BATCH_SIZE;
      const end = Math.min(start + BATCH_SIZE, totalFrames);

      for (let i = start; i < end; i++) {
        const img = new Image();
        img.src = framePath(i);
        img.onload = () => {
          loaded++;
          images[i] = img;
          setLoadedCount(loaded);

          if (loaded === totalFrames) {
            imagesRef.current = images;
            setIsLoaded(true);
          }
        };
        img.onerror = () => {
          loaded++;
          setLoadedCount(loaded);
          if (loaded === totalFrames) {
            imagesRef.current = images;
            setIsLoaded(true);
          }
        };
        images[i] = img;
      }

      if (end < totalFrames) {
        // Stagger batches slightly for smoother loading
        setTimeout(() => loadBatch(batchIndex + 1), 50);
      }
    };

    loadBatch(currentBatch);
    imagesRef.current = images;
  }, [totalFrames, framePath]);

  return {
    images: imagesRef.current,
    loadedCount,
    isLoaded,
    progress: loadedCount / totalFrames,
  };
}
