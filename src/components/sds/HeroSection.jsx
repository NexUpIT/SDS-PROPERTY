import React from 'react';

const LOGO_URL = "https://media.base44.com/images/public/user_69c3fb680fcc5cb55c91da2c/6f81b3997_WhatsAppImage2026-03-30at102337PM.jpg";

export default function HeroSection({ heroImage }) {
  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0 }}>
        <img src={heroImage} alt="SDS Property" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(26,28,30,0.92) 0%, rgba(26,28,30,0.65) 60%, rgba(26,28,30,0.3) 100%)' }} />
      </div>

      <div style={{ position: 'relative', zIndex: 10, maxWidth: 1200, margin: '0 auto', padding: '120px 24px 80px', width: '100%' }}>
        <div style={{ maxWidth: 640 }}>
          <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, letterSpacing: 4, color: '#c5922a', textTransform: 'uppercase', marginBottom: 24 }}>
            Trusted Nationwide Solution
          </p>
          <h1 style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: 'clamp(48px, 8vw, 96px)', lineHeight: 0.92, textTransform: 'uppercase', color: '#fff', marginBottom: 32 }}>
            Precision<br />
            <span style={{ color: '#c5922a' }}>Property</span><br />
            Stewardship
          </h1>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 17, color: 'rgba(255,255,255,0.7)', maxWidth: 500, lineHeight: 1.7, marginBottom: 40 }}>
            Redefining property maintenance through structural precision and uncompromising quality. Landscaping, irrigation, maintenance, and repair — engineered to perfection.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
            <button onClick={() => scrollTo('#contact')}
              style={{ background: '#c5922a', color: '#fff', padding: '14px 32px', fontFamily: 'JetBrains Mono, monospace', fontSize: 12, letterSpacing: 3, textTransform: 'uppercase', border: 'none', cursor: 'pointer' }}>
              Get a Quote
            </button>
            <button onClick={() => scrollTo('#services')}
              style={{ background: 'transparent', color: '#fff', padding: '14px 32px', fontFamily: 'JetBrains Mono, monospace', fontSize: 12, letterSpacing: 3, textTransform: 'uppercase', border: '1px solid rgba(255,255,255,0.3)', cursor: 'pointer' }}>
              Our Services
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}