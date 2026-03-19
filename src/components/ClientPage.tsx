'use client';
import dynamic from 'next/dynamic';

// Dynamically load scroll section to avoid SSR canvas issues
const ScrollSection = dynamic(() => import('@/components/ScrollSection'), {
  ssr: false,
  loading: () => (
    <div
      style={{
        height: '400vh',
        background: '#080808',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        paddingTop: '50vh',
      }}
    >
      <p style={{ color: '#333', fontFamily: 'Inter, sans-serif', fontSize: '0.8rem', letterSpacing: '0.3em' }}>
        LOADING…
      </p>
    </div>
  ),
});

export default function ClientPage() {
  return (
    <main style={{ background: '#080808', minHeight: '100vh' }}>
      {/* Cinematic grain overlay */}
      <div className="grain-overlay" />

      {/* Minimal fixed header */}
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          padding: '24px 40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'linear-gradient(to bottom, rgba(8,8,8,0.9) 0%, transparent 100%)',
        }}
      >
        <a
          href="/"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '1.4rem',
            fontWeight: 300,
            letterSpacing: '0.25em',
            color: '#f5f0e8',
            textDecoration: 'none',
            textTransform: 'uppercase',
          }}
        >
          Brew<span style={{ color: '#c8a96e' }}>Buddy</span>
        </a>

        <nav style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
          {['Story', 'Craft', 'Collection'].map((item) => (
            <a
              key={item}
              href="#"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.7rem',
                fontWeight: 400,
                letterSpacing: '0.25em',
                color: '#888',
                textDecoration: 'none',
                textTransform: 'uppercase',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={(e) => ((e.target as HTMLAnchorElement).style.color = '#c8a96e')}
              onMouseLeave={(e) => ((e.target as HTMLAnchorElement).style.color = '#888')}
            >
              {item}
            </a>
          ))}
          <a
            href="#"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.65rem',
              fontWeight: 400,
              letterSpacing: '0.3em',
              color: '#080808',
              background: '#c8a96e',
              padding: '10px 22px',
              textDecoration: 'none',
              textTransform: 'uppercase',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => {
              const el = e.target as HTMLAnchorElement;
              el.style.background = '#e8c98f';
            }}
            onMouseLeave={(e) => {
              const el = e.target as HTMLAnchorElement;
              el.style.background = '#c8a96e';
            }}
          >
            Shop Now
          </a>
        </nav>
      </header>

      {/* ── MAIN CINEMATIC SCROLL SECTION ── */}
      <ScrollSection />

      {/* ── AFTER ANIMATION CTA ── */}
      <section
        style={{
          position: 'relative',
          minHeight: '100vh',
          background: '#080808',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '80px 20px',
          gap: '40px',
        }}
      >
        {/* Divider line */}
        <div
          style={{
            width: '60px',
            height: '1px',
            background: '#c8a96e',
          }}
        />

        <h2
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(2.5rem, 6vw, 5rem)',
            fontWeight: 300,
            letterSpacing: '0.08em',
            color: '#f5f0e8',
            textAlign: 'center',
            lineHeight: 1.2,
            maxWidth: '700px',
          }}
        >
          Taste the<br />
          <em style={{ color: '#c8a96e', fontStyle: 'italic' }}>Extraordinary</em>
        </h2>

        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.85rem',
            fontWeight: 300,
            letterSpacing: '0.15em',
            color: '#888',
            textAlign: 'center',
            maxWidth: '480px',
            lineHeight: 1.8,
          }}
        >
          Every BrewBuddy creation is a meditation on flavor — small batches,
          rare ingredients, and the kind of care that only comes from true passion.
        </p>

        {/* Feature grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1px',
            background: '#1a1a1a',
            maxWidth: '700px',
            width: '100%',
            marginTop: '20px',
          }}
        >
          {[
            { num: '240', label: 'Frames of Story' },
            { num: '12', label: 'Craft Variants' },
            { num: '100%', label: 'Natural Ingredients' },
          ].map(({ num, label }) => (
            <div
              key={label}
              style={{
                background: '#080808',
                padding: '40px 20px',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
              }}
            >
              <span
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '3rem',
                  fontWeight: 300,
                  color: '#c8a96e',
                  lineHeight: 1,
                }}
              >
                {num}
              </span>
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.65rem',
                  letterSpacing: '0.3em',
                  color: '#555',
                  textTransform: 'uppercase',
                }}
              >
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center', marginTop: '20px' }}>
          <a
            href="#"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.7rem',
              fontWeight: 400,
              letterSpacing: '0.3em',
              color: '#080808',
              background: '#c8a96e',
              padding: '18px 48px',
              textDecoration: 'none',
              textTransform: 'uppercase',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => ((e.target as HTMLAnchorElement).style.background = '#e8c98f')}
            onMouseLeave={(e) => ((e.target as HTMLAnchorElement).style.background = '#c8a96e')}
          >
            Explore Collection
          </a>
          <a
            href="#"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.7rem',
              fontWeight: 400,
              letterSpacing: '0.3em',
              color: '#c8a96e',
              background: 'transparent',
              border: '1px solid #c8a96e',
              padding: '18px 48px',
              textDecoration: 'none',
              textTransform: 'uppercase',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => {
              const el = e.target as HTMLAnchorElement;
              el.style.background = 'rgba(200,169,110,0.08)';
            }}
            onMouseLeave={(e) => {
              const el = e.target as HTMLAnchorElement;
              el.style.background = 'transparent';
            }}
          >
            Our Story
          </a>
        </div>

        {/* Footer */}
        <footer
          style={{
            position: 'absolute',
            bottom: '30px',
            left: '50%',
            transform: 'translateX(-50%)',
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.6rem',
            letterSpacing: '0.3em',
            color: '#333',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
          }}
        >
          © 2026 BrewBuddy. Crafted with passion.
        </footer>
      </section>
    </main>
  );
}
