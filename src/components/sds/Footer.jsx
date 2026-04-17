import React from 'react';

const LOGO_URL = "https://media.base44.com/images/public/user_69c3fb680fcc5cb55c91da2c/6f81b3997_WhatsAppImage2026-03-30at102337PM.jpg";

export default function Footer() {
  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer style={{ background: '#111314', padding: '64px 24px 32px', color: '#fff' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 48, marginBottom: 64 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <img src={LOGO_URL} alt="SDS Logo" style={{ height: 48, width: 48, objectFit: 'contain', borderRadius: 4 }} />
              <div>
                <div style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: 13, letterSpacing: 2 }}>SDS</div>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: '#888', letterSpacing: 2 }}>PROPERTY SOLUTION</div>
              </div>
            </div>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, color: '#888', lineHeight: 1.75, maxWidth: 280 }}>
              Nationwide property services engineered for precision and built to last.
            </p>
          </div>

          <div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, letterSpacing: 2, color: '#c5922a', textTransform: 'uppercase', marginBottom: 20 }}>Navigation</div>
            {['#home', '#services', '#about', '#team', '#contact', '#optin-policy'].map(href => (
              <button key={href} onClick={() => scrollTo(href)}
                style={{ display: 'block', background: 'none', border: 'none', color: '#888', fontFamily: 'Inter, sans-serif', fontSize: 14, cursor: 'pointer', padding: '4px 0', textTransform: 'capitalize' }}>
                {href.replace('#', '').replace('-', ' ')}
              </button>
            ))}
          </div>

          <div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, letterSpacing: 2, color: '#c5922a', textTransform: 'uppercase', marginBottom: 20 }}>Contact</div>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, color: '#888', lineHeight: 2 }}>
              <a href="tel:5722241224" style={{ color: '#888', textDecoration: 'none', display: 'block' }}>(572) 224-1224</a>
              <a href="mailto:office@sdspropertysolution.com" style={{ color: '#888', textDecoration: 'none', display: 'block' }}>office@sdspropertysolution.com</a>
              <span style={{ display: 'block' }}>Oklahoma City, OK 73106</span>
            </p>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 32, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 16 }}>
          <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: '#555', letterSpacing: 1 }}>
            © {new Date().getFullYear()} SDS Property Solution LLC. All rights reserved.
          </p>
          <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: '#555', letterSpacing: 1 }}>
            Licensed · Bonded · Insured
          </p>
        </div>
      </div>
    </footer>
  );
}