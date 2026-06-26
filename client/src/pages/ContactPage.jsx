import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const navH = 72;

function ContactIcon({ d }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const CONTACT_INFO = [
  { iconD: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z', label: 'Address', val: 'Atrara, Hapur-Meerut, 245206' },
  { iconD: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z', label: 'Phone', val: '+91 89791 36222 / 0121-2992399' },
  { iconD: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', label: 'Email', val: 'info@prabhudronerandd.in' },
  { iconD: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', label: 'Working Hours', val: 'Mon–Sat: 9:00 AM – 6:00 PM' },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: 'Training Enquiry', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setSent(true);
    setLoading(false);
  };

  return (
    <main style={{ paddingTop: navH }}>
      <section style={{ background: 'linear-gradient(135deg,var(--navy-950),var(--navy-700))', padding: '5rem 0 4rem' }}>
        <div className="container reveal-fade-up">
          <div className="breadcrumb" style={{ marginBottom: '1.5rem' }}>
            <Link to="/" style={{ color: 'rgba(255,255,255,0.5)' }}>Home</Link>
            <span className="sep" style={{ color: 'rgba(255,255,255,0.25)' }}>/</span>
            <span style={{ color: 'rgba(255,255,255,0.8)' }}>Contact</span>
          </div>
          <p className="eyebrow" style={{ color: 'var(--cyan-400)', marginBottom: '0.875rem' }}>Get In Touch</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 800, color: 'white', letterSpacing: '-0.035em' }}>Contact Us</h1>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="container">
          <div className="two-col" style={{ alignItems: 'flex-start' }}>
            {/* Info */}
            <div className="reveal-slide-left">
              <h2 className="display-lg" style={{ marginBottom: '1.25rem' }}>Let's Build Something Together</h2>
              <p className="body-lg" style={{ marginBottom: '2.5rem' }}>Whether you're interested in drone lab setup, training programs, or UAV systems — reach out and our team will get back to you within 24 hours.</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {CONTACT_INFO.map((it, i) => (
                  <div key={it.label} className={`reveal-fade-up reveal-delay-${(i + 1) * 80}`} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                    <div style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--navy-50)', border: '1px solid var(--navy-100)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--navy-700)', flexShrink: 0 }}>
                      <ContactIcon d={it.iconD} />
                    </div>
                    <div>
                      <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--ink-400)', fontFamily: 'var(--font-mono)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 2 }}>{it.label}</p>
                      <p style={{ fontSize: '0.9375rem', color: 'var(--ink-700)', fontWeight: 500 }}>{it.val}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div className="reveal-slide-right" style={{ background: 'var(--white)', border: '1px solid var(--ink-100)', borderRadius: 24, padding: '2.5rem' }}>
              {sent ? (
                <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                  <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#dcfce7', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem' }}>
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--navy-700)', marginBottom: '0.75rem', fontFamily: 'var(--font-display)' }}>Message Sent!</h3>
                  <p style={{ color: 'var(--ink-500)' }}>Thank you for reaching out. Our team will contact you within 24 hours.</p>
                  <button className="btn btn-primary" style={{ marginTop: '2rem' }} onClick={() => setSent(false)}>Send Another Message</button>
                </div>
              ) : (
                <form onSubmit={submit}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--navy-700)', marginBottom: '1.75rem', fontFamily: 'var(--font-display)' }}>Send Us a Message</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                    <div><label className="label">Name *</label><input className="input" name="name" value={form.name} onChange={handle} placeholder="Your full name" required /></div>
                    <div><label className="label">Phone *</label><input className="input" name="phone" value={form.phone} onChange={handle} placeholder="+91 XXXXX XXXXX" required /></div>
                  </div>
                  <div style={{ marginBottom: '1rem' }}>
                    <label className="label">Email *</label>
                    <input className="input" type="email" name="email" value={form.email} onChange={handle} placeholder="your@email.com" required />
                  </div>
                  <div style={{ marginBottom: '1rem' }}>
                    <label className="label">Subject</label>
                    <select className="input" name="subject" value={form.subject} onChange={handle}>
                      <option>Training Enquiry</option>
                      <option>Drone Lab Setup</option>
                      <option>Drone Purchase</option>
                      <option>UAV Testing Equipment</option>
                      <option>General Enquiry</option>
                    </select>
                  </div>
                  <div style={{ marginBottom: '1.5rem' }}>
                    <label className="label">Message *</label>
                    <textarea className="input" name="message" value={form.message} onChange={handle} rows={5} placeholder="Tell us about your requirements..." required style={{ resize: 'vertical' }} />
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                    {loading ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
