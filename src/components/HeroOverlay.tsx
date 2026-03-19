'use client';

interface HeroOverlayProps {
  scrollProgress: number;
}

const taglines = [
  { text: 'Crafted for the Bold', sub: 'Small batch. Big character.' },
  { text: 'Every Sip, a Story', sub: 'Brewed with passion. Aged to perfection.' },
  { text: 'The Art of Brewing', sub: 'Where tradition meets innovation.' },
];

function getTaglineOpacity(scrollProgress: number, index: number): number {
  const total = taglines.length;
  const segmentSize = 1 / total;
  const center = segmentSize * index + segmentSize / 2;
  const dist = Math.abs(scrollProgress - center);
  const fadeZone = segmentSize * 0.4;
  if (dist > fadeZone) return 0;
  return Math.max(0, 1 - dist / fadeZone);
}

function getLogoOpacity(p: number): number {
  // Fades in at start, fades out near end
  if (p < 0.05) return p / 0.05;
  if (p > 0.9) return (1 - p) / 0.1;
  return 1;
}

export default function HeroOverlay({ scrollProgress }: HeroOverlayProps) {
  const logoOpacity = getLogoOpacity(scrollProgress);
  const logoY = -scrollProgress * 30;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 10,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Top logo */}
      <div
        style={{
          position: 'absolute',
          top: '10%',
          left: '50%',
          transform: `translateX(-50%) translateY(${logoY}px)`,
          opacity: logoOpacity,
          textAlign: 'center',
          transition: 'none',
        }}
      >
        <h1
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(1.5rem, 4vw, 3.5rem)',
            fontWeight: 300,
            letterSpacing: '0.35em',
            color: '#f5f0e8',
            textTransform: 'uppercase',
            lineHeight: 1,
            textShadow: '0 0 60px rgba(200,169,110,0.3)',
          }}
        >
          Brew<span style={{ color: '#c8a96e' }}>Buddy</span>
        </h1>
        <div
          style={{
            width: '100%',
            height: '1px',
            background: 'linear-gradient(90deg, transparent, #c8a96e, transparent)',
            margin: '12px auto 0',
          }}
        />
      </div>

      {/* Rotating taglines */}
      {taglines.map((tagline, i) => {
        const opacity = getTaglineOpacity(scrollProgress, i);
        const translateY = (1 - opacity) * 20;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              bottom: '15%',
              left: '50%',
              transform: `translateX(-50%) translateY(${translateY}px)`,
              opacity,
              textAlign: 'center',
              transition: 'none',
              width: '90%',
              maxWidth: '600px',
            }}
          >
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 'clamp(1.4rem, 3vw, 2.2rem)',
                fontWeight: 400,
                color: '#f5f0e8',
                letterSpacing: '0.08em',
                textShadow: '0 2px 20px rgba(0,0,0,0.8)',
                marginBottom: '8px',
              }}
            >
              {tagline.text}
            </p>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 'clamp(0.7rem, 1.5vw, 0.9rem)',
                fontWeight: 300,
                color: '#c8a96e',
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                textShadow: '0 1px 10px rgba(0,0,0,0.8)',
              }}
            >
              {tagline.sub}
            </p>
          </div>
        );
      })}

      {/* Scroll indicator (visible only at start) */}
      <div
        style={{
          position: 'absolute',
          bottom: '5%',
          left: '50%',
          transform: 'translateX(-50%)',
          opacity: Math.max(0, 1 - scrollProgress * 12),
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.6rem',
            letterSpacing: '0.4em',
            color: '#888',
            textTransform: 'uppercase',
          }}
        >
          Scroll to explore
        </p>
        <div
          style={{
            width: '1px',
            height: '40px',
            background: 'linear-gradient(to bottom, #c8a96e, transparent)',
            animation: 'scrollPulse 2s ease-in-out infinite',
          }}
        />
      </div>
    </div>
  );
}
