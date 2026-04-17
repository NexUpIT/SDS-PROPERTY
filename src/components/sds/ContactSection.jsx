import React, { useState } from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" style={{ padding: '96px 24px', background: '#f5f4f1' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ marginBottom: 64 }}>
          <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, letterSpacing: 4, color: '#c5922a', textTransform: 'uppercase', marginBottom: 16 }}>Reach Out</p>
          <h2 style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: 'clamp(32px, 5vw, 64px)', textTransform: 'uppercase', marginBottom: 16 }}>Contact Us</h2>
          <div style={{ width: 80, height: 2, background: '#c5922a' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 64 }}>
          <div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
              {[
                { icon: Phone, label: 'Phone', value: '(572) 224-1224', href: 'tel:5722241224' },
                { icon: Mail, label: 'Email', value: 'office@sdspropertysolution.com', href: 'mailto:office@sdspropertysolution.com' },
                { icon: MapPin, label: 'Address', value: '2915 N Classen Ste 120-F 1194\nOklahoma City, OK 73106', href: null },
              ].map(item => {
                const Icon = item.icon;
                return (
                  <div key={item.label} style={{ display: 'flex', gap: 20 }}>
                    <div style={{ width: 44, height: 44, background: 'rgba(197,146,42,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon size={18} color="#c5922a" />
                    </div>
                    <div>
                      <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, letterSpacing: 2, color: '#999', textTransform: 'uppercase', marginBottom: 6 }}>{item.label}</div>
                      {item.href ? (
                        <a href={item.href} style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, color: '#1a1c1e', textDecoration: 'none' }}>{item.value}</a>
                      ) : (
                        <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, color: '#1a1c1e', whiteSpace: 'pre-line', margin: 0 }}>{item.value}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            {submitted ? (
              <div style={{ padding: 40, border: '1px solid #c5922a', textAlign: 'center' }}>
                <div style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: 24, textTransform: 'uppercase', color: '#c5922a', marginBottom: 12 }}>Message Sent!</div>
                <p style={{ fontFamily: 'Inter, sans-serif', color: '#666' }}>We'll be in touch with you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {[
                  { key: 'name', label: 'Full Name', type: 'text' },
                  { key: 'email', label: 'Email Address', type: 'email' },
                  { key: 'phone', label: 'Phone Number', type: 'tel' },
                ].map(field => (
                  <div key={field.key}>
                    <label style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: '#888', display: 'block', marginBottom: 8 }}>{field.label}</label>
                    <input
                      type={field.type}
                      required
                      value={form[field.key]}
                      onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                      style={{ width: '100%', padding: '12px 16px', border: '1px solid #e2e0db', background: '#fff', fontFamily: 'Inter, sans-serif', fontSize: 14, outline: 'none', boxSizing: 'border-box' }}
                    />
                  </div>
                ))}
                <div>
                  <label style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: '#888', display: 'block', marginBottom: 8 }}>Message</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    style={{ width: '100%', padding: '12px 16px', border: '1px solid #e2e0db', background: '#fff', fontFamily: 'Inter, sans-serif', fontSize: 14, outline: 'none', resize: 'vertical', boxSizing: 'border-box' }}
                  />
                </div>
                <button type="submit" style={{ background: '#c5922a', color: '#fff', padding: '14px 32px', fontFamily: 'JetBrains Mono, monospace', fontSize: 12, letterSpacing: 3, textTransform: 'uppercase', border: 'none', cursor: 'pointer', alignSelf: 'flex-start' }}>
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}