import React from 'react';

const stats = [
  { value: '10+', label: 'Years Experience' },
  { value: '500+', label: 'Projects Completed' },
  { value: '50+', label: 'States Served' },
  { value: '98%', label: 'Client Satisfaction' },
];

export default function AboutSection({ irrigationImage }) {
  return (
    <section id="about" style={{ padding: '96px 24px', background: '#f5f4f1' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 80, alignItems: 'center' }}>
        <div>
          <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, letterSpacing: 4, color: '#c5922a', textTransform: 'uppercase', marginBottom: 16 }}>Who We Are</p>
          <h2 style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: 'clamp(32px, 5vw, 56px)', textTransform: 'uppercase', marginBottom: 24, lineHeight: 0.95 }}>About<br />SDS Property<br />Solution</h2>
          <div style={{ width: 80, height: 2, background: '#c5922a', marginBottom: 32 }} />
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 16, color: '#555', lineHeight: 1.8, marginBottom: 20 }}>
            SDS Property Solution LLC is a nationwide property services company delivering precision landscaping, irrigation, maintenance, and repair solutions. Founded on principles of structural excellence and attention to detail, we serve residential and commercial clients across the country.
          </p>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 16, color: '#555', lineHeight: 1.8 }}>
            Our team brings engineering-grade precision to every project — from blueprint to final inspection — ensuring your property is maintained to the highest standards.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, marginTop: 48 }}>
            {stats.map(s => (
              <div key={s.label}>
                <div style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: 36, color: '#c5922a' }}>{s.value}</div>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, letterSpacing: 2, color: '#999', textTransform: 'uppercase', marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ position: 'relative' }}>
          <img src={irrigationImage} alt="Irrigation system" style={{ width: '100%', height: 500, objectFit: 'cover' }} />
          <div style={{ position: 'absolute', bottom: -20, left: -20, width: 180, height: 180, border: '4px solid #c5922a', zIndex: -1 }} />
        </div>
      </div>
    </section>
  );
}