import React from 'react';

const sections = [
  { title: '1. Consent & Communication', text: "By opting in to SDS Property Solution LLC's communication list, you consent to receive text messages, emails, and phone calls regarding property maintenance tips, seasonal reminders, service updates, promotional offers, and appointment confirmations. Message and data rates may apply. Message frequency varies." },
  { title: '2. How We Collect Information', text: 'We collect your contact information when you voluntarily provide it through our website contact form, phone inquiries, in-person consultations, or service agreements. Information collected may include your name, email address, phone number, and property address.' },
  { title: '3. How We Use Your Information', text: 'Your information is used exclusively for the purposes of providing property services, communicating about your service schedule, delivering seasonal property tips and maintenance reminders, and informing you about special offers from SDS Property Solution LLC. We do not sell, rent, or share your personal information with third parties for marketing purposes.' },
  { title: '4. Opting Out', text: 'You may opt out of communications at any time by replying "STOP" to any text message, clicking the "unsubscribe" link in any email, or contacting us directly at office@sdspropertysolution.com or (572) 224-1224. Upon receiving your opt-out request, we will remove you from our communication list within 10 business days.' },
  { title: '5. Data Security', text: 'SDS Property Solution LLC employs industry-standard security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. We retain your information only as long as necessary to fulfill the purposes outlined in this policy.' },
  { title: '6. Changes to This Policy', text: 'We reserve the right to update this Opt-In Policy at any time. Changes will be posted on this page with an updated effective date. Your continued engagement with our communications after changes are posted constitutes acceptance of the revised policy.' },
];

export default function OptInPolicy() {
  return (
    <section id="optin-policy" style={{ padding: '96px 24px', background: '#f5f4f1' }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, letterSpacing: 4, color: '#c5922a', textTransform: 'uppercase', marginBottom: 16 }}>Legal</p>
        <h2 style={{ fontFamily: 'Archivo Black, sans-serif', fontSize: 'clamp(28px, 4vw, 48px)', textTransform: 'uppercase', marginBottom: 32 }}>Opt-In Policy</h2>
        <div style={{ width: 80, height: 2, background: '#c5922a', marginBottom: 56 }} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
          {sections.map(s => (
            <div key={s.title}>
              <h3 style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12 }}>{s.title}</h3>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, color: '#666', lineHeight: 1.75 }}>{s.text}</p>
            </div>
          ))}
        </div>

        <div style={{ borderTop: '1px solid #e2e0db', marginTop: 56, paddingTop: 24 }}>
          <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: '#aaa', letterSpacing: 1 }}>
            SDS Property Solution LLC · 2915 N Classen Ste 120-F 1194, Oklahoma City, OK 73106
          </p>
          <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: '#aaa', letterSpacing: 1, marginTop: 4 }}>
            Effective Date: March 2026 · Last Updated: March 30, 2026
          </p>
        </div>
      </div>
    </section>
  );
}