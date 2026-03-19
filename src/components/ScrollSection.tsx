'use client';
import { useCallback, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { useFramePreloader } from '@/hooks/useFramePreloader';
import HeroOverlay from './HeroOverlay';
import LoadingScreen from './LoadingScreen';

// Dynamically import canvas to avoid SSR issues
const FrameCanvas = dynamic(() => import('./FrameCanvas'), { ssr: false });

const TOTAL_FRAMES = 240;

function getFramePath(index: number): string {
  const num = String(index + 1).padStart(3, '0');
  return `/frames/ezgif-frame-${num}.jpg`;
}

export default function ScrollSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [interactionReady, setInteractionReady] = useState(false);

  const framePaths = useCallback(getFramePath, []);

  const { images, loadedCount, isLoaded, progress } = useFramePreloader(
    TOTAL_FRAMES,
    framePaths
  );

  const { frameIndex, scrollProgress } = useScrollAnimation({
    totalFrames: TOTAL_FRAMES,
    sectionRef,
    lerpFactor: 0.12,
  });

  const handleLoadComplete = useCallback(() => {
    setInteractionReady(true);
  }, []);

  return (
    <>
      <LoadingScreen
        progress={progress}
        isLoaded={isLoaded}
        onComplete={handleLoadComplete}
      />

      {/* The sticky scroll zone — 400vh gives nice, smooth scroll travel */}
      <div
        ref={sectionRef}
        style={{ height: '400vh', position: 'relative' }}
      >
        {/* Sticky viewport container */}
        <div
          style={{
            position: 'sticky',
            top: 0,
            height: '100vh',
            width: '100%',
            overflow: 'hidden',
            background: '#080808',
          }}
        >
          {/* Canvas fills the entire viewport */}
          {interactionReady && (
            <FrameCanvas
              images={images}
              frameIndex={frameIndex}
              className="absolute inset-0"
            />
          )}

          {/* Gradient vignette for cinematic feel */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.5) 100%)',
              pointerEvents: 'none',
              zIndex: 5,
            }}
          />

          {/* Overlay text & scroll indicator */}
          <HeroOverlay scrollProgress={scrollProgress} />

          {/* Frame counter (dev debug — hidden) */}
          {/* <div style={{position:'absolute',top:10,right:10,color:'white',zIndex:99}}>{frameIndex}</div> */}
        </div>
      </div>
    </>
  );
}
