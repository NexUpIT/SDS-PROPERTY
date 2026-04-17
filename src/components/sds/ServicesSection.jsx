import React from 'react';
import { Leaf, Droplets, Wrench, Hammer } from 'lucide-react';

const services = [
  {
    icon: Leaf,
    title: 'Landscaping',
    description: 'Full-service landscape design and installation — transforming outdoor spaces with precision grading, planting, and finishing.',
    imageKey: 'landscaping',
  },
  {
    icon: Droplets,
    title: 'Irrigation',
    description: 'Engineered irrigation systems for efficient water delivery, from design and installation to seasonal adjustments and repairs.',
    imageKey: null,
  },
  {
    icon: Wrench,
    title: 'Maintenance',
    description: 'Ongoing property upkeep including lawn care, pruning, fertilization, and seasonal cleanups to keep your property pristine.',
    imageKey: 'maintenance',
  },
  {
    icon: Hammer,
    title: 'Repair',
    description: 'Structural and cosmetic repairs to fencing, hardscaping, drainage systems, and exterior property features.',
    imageKey: 'repair',
  },
];

export default function ServicesSection({ images }) {
  return (
    <section id="services" style={{ padding: '96px 24px', background: '#1a1c1e' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ marginBottom: 64 }}>
          <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, letterSpacing: 4, color: '#c5922a', textTransform: 'uppercase', marginBottom: 16 }}>What We Do</p>
          <h2 style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: 'clamp(32px, 5vw, 64px)', textTransform: 'uppercase', color: '#fff', marginBottom: 16 }}>Our Services</h2>
          <div style={{ width: 80, height: 2, background: '#c5922a' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 32 }}>
          {services.map(service => {
            const Icon = service.icon;
            const img = service.imageKey ? images[service.imageKey] : null;
            return (
              <div key={service.title} style={{ border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.03)', overflow: 'hidden' }}>
                {img && (
                  <div style={{ height: 200, overflow: 'hidden' }}>
                    <img src={img} alt={service.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                )}
                <div style={{ padding: 32 }}>
                  <div style={{ width: 40, height: 40, background: 'rgba(197,146,42,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
                    <Icon size={20} color="#c5922a" />
                  </div>
                  <h3 style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: 20, textTransform: 'uppercase', color: '#fff', marginBottom: 12 }}>{service.title}</h3>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, color: 'rgba(255,255,255,0.55)', lineHeight: 1.75 }}>{service.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}