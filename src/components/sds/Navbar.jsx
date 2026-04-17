import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const LOGO_URL = "https://media.base44.com/images/public/user_69c3fb680fcc5cb55c91da2c/6f81b3997_WhatsAppImage2026-03-30at102337PM.jpg";

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Team', href: '#team' },
  { label: 'Contact', href: '#contact' },
  { label: 'Opt-In Policy', href: '#optin-policy' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50, background: scrolled ? 'rgba(245,244,241,0.97)' : 'transparent', borderBottom: scrolled ? '1px solid #e2e0db' : 'none', transition: 'background 0.3s' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
        <button onClick={() => handleNav('#home')} style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'none', border: 'none', cursor: 'pointer' }}>
          <img src={LOGO_URL} alt="SDS Logo" style={{ height: 52, width: 52, objectFit: 'contain', borderRadius: 4 }} />
          <div>
            <div style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: 14, letterSpacing: 2, color: '#1a1c1e' }}>SDS</div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: '#888', letterSpacing: 2 }}>PROPERTY SOLUTION</div>
          </div>
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 32 }} className="hidden lg:flex">
          {NAV_LINKS.map(link => (
            <button key={link.href} onClick={() => handleNav(link.href)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'JetBrains Mono, monospace', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', color: '#666' }}>
              {link.label}
            </button>
          ))}
          <a href="tel:5722241224" style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#c5922a', color: '#fff', padding: '10px 20px', fontFamily: 'JetBrains Mono, monospace', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', textDecoration: 'none' }}>
            <Phone size={13} /> (572) 224-1224
          </a>
        </div>

        <button onClick={() => setMobileOpen(!mobileOpen)} style={{ background: 'none', border: 'none', cursor: 'pointer' }} className="lg:hidden">
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div style={{ background: '#f5f4f1', borderTop: '1px solid #e2e0db', padding: '16px 24px' }}>
          {NAV_LINKS.map(link => (
            <button key={link.href} onClick={() => handleNav(link.href)}
              style={{ display: 'block', width: '100%', textAlign: 'left', padding: '12px 0', background: 'none', border: 'none', borderBottom: '1px solid #e2e0db', cursor: 'pointer', fontFamily: 'JetBrains Mono, monospace', fontSize: 13, letterSpacing: 2, textTransform: 'uppercase' }}>
              {link.label}
            </button>
          ))}
          <a href="tel:5722241224" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, background: '#c5922a', color: '#fff', padding: '12px', marginTop: 12, fontFamily: 'JetBrains Mono, monospace', fontSize: 13, letterSpacing: 2, textTransform: 'uppercase', textDecoration: 'none' }}>
            <Phone size={14} /> (572) 224-1224
          </a>
        </div>
      )}
    </nav>
  );
}