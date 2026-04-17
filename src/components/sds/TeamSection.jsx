import React from 'react';

const members = [
  { name: 'Samuel D. Smith', role: 'Founder & CEO', bio: 'Visionary leader with 10+ years in nationwide property management and landscape architecture.' },
  { name: 'Operations Lead', role: 'Field Director', bio: 'Oversees on-site execution, quality control, and crew coordination across all service regions.' },
  { name: 'Irrigation Engineer', role: 'Systems Specialist', bio: 'Designs and installs precision water management systems engineered for efficiency and longevity.' },
];

export default function TeamSection({ teamImage }) {
  return (
    <section id="team" style={{ padding: '96px 24px', background: '#1a1c1e' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ marginBottom: 64 }}>
          <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, letterSpacing: 4, color: '#c5922a', textTransform: 'uppercase', marginBottom: 16 }}>The People</p>
          <h2 style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: 'clamp(32px, 5vw, 64px)', textTransform: 'uppercase', color: '#fff', marginBottom: 16 }}>Our Team</h2>
          <div style={{ width: 80, height: 2, background: '#c5922a' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 32 }}>
          {members.map((member, i) => (
            <div key={member.name} style={{ border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.03)', padding: 40 }}>
              <div style={{ width: 64, height: 64, background: 'rgba(197,146,42,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24, fontFamily: 'Archivo Black, sans-serif', fontSize: 24, color: '#c5922a' }}>
                {member.name.charAt(0)}
              </div>
              <h3 style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: 18, textTransform: 'uppercase', color: '#fff', marginBottom: 6 }}>{member.name}</h3>
              <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, letterSpacing: 2, color: '#c5922a', textTransform: 'uppercase', marginBottom: 16 }}>{member.role}</p>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, color: 'rgba(255,255,255,0.55)', lineHeight: 1.75 }}>{member.bio}</p>
            </div>
          ))}
        </div>

        {teamImage && (
          <div style={{ marginTop: 64, height: 400, overflow: 'hidden' }}>
            <img src={teamImage} alt="SDS Team" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        )}
      </div>
    </section>
  );
}