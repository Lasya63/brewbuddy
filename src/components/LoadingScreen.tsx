'use client';
import { useEffect, useState } from 'react';

interface LoadingScreenProps {
  progress: number;
  isLoaded: boolean;
  onComplete: () => void;
}

export default function LoadingScreen({ progress, isLoaded, onComplete }: LoadingScreenProps) {
  const [visible, setVisible] = useState(true);
  const pct = Math.round(progress * 100);

  useEffect(() => {
    if (isLoaded) {
      const timer = setTimeout(() => {
        setVisible(false);
        onComplete();
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [isLoaded, onComplete]);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center"
      style={{
        background: '#080808',
        opacity: isLoaded ? 0 : 1,
        transition: 'opacity 0.6s ease',
        pointerEvents: isLoaded ? 'none' : 'all',
      }}
    >
      {/* Logo */}
      <div style={{ marginBottom: '48px', textAlign: 'center' }}>
        <h1
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '2.5rem',
            fontWeight: 300,
            letterSpacing: '0.3em',
            color: '#f5f0e8',
            textTransform: 'uppercase',
          }}
        >
          Brew<span style={{ color: '#c8a96e' }}>Buddy</span>
        </h1>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.7rem',
            letterSpacing: '0.4em',
            color: '#888',
            textTransform: 'uppercase',
            marginTop: '8px',
          }}
        >
          Premium Craft Experience
        </p>
      </div>

      {/* Progress bar */}
      <div
        style={{
          width: '220px',
          height: '1px',
          background: '#2a2a2a',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${pct}%`,
            background: 'linear-gradient(90deg, #c8a96e, #e8c98f)',
            transition: 'width 0.15s ease',
          }}
        />
      </div>

      {/* Percentage */}
      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '0.7rem',
          letterSpacing: '0.3em',
          color: '#555',
          marginTop: '20px',
        }}
      >
        {pct}%
      </p>
    </div>
  );
}
