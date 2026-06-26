import React, { useState } from 'react';

const INITIAL = { applicant_name: '', email: '', phone: '', selected_program: '', message: '' };
const PROGRAMS = [
  { value: '', label: 'Select a program' },
  { value: '7day', label: '7-Day Certificate Program' },
  { value: '15day', label: '15-Day Certificate Program' },
  { value: 'diploma', label: 'Diploma in UAV Engineering' },
  { value: 'other', label: 'General Inquiry' },
];

function validate(f) {
  const e = {};
  if (!f.applicant_name.trim() || f.applicant_name.trim().length < 2) e.applicant_name = 'Full name must be at least 2 characters.';
  if (!f.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = 'Enter a valid email address.';
  if (!f.phone.trim() || !/^[6-9]\d{9}$/.test(f.phone.replace(/\s/g, ''))) e.phone = 'Enter a valid 10-digit Indian mobile number.';
  if (!f.selected_program) e.selected_program = 'Select a program.';
  return e;
}

const CONTACT = [
  { label: 'Email', value: 'admissions@prabhudrone.com' },
  { label: 'Phone', value: '+91 89791 36222' },
  { label: 'WhatsApp', value: '+91 89791 36222' },
  { label: 'Landline', value: '0121-2992399' },
  { label: 'Office Hours', value: 'Mon – Sat, 9 AM – 6 PM IST' },
  { label: 'Location', value: 'Atrara, Hapur-Meerut, 245206' },
];

export default function AdmissionsPage() {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle');
  const [apiError, setApiError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...form, [name]: value };
    setForm(updated);
    if (touched[name]) setErrors(prev => ({ ...prev, [name]: validate(updated)[name] }));
  };
  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    setErrors(prev => ({ ...prev, [name]: validate(form)[name] }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ applicant_name: true, email: true, phone: true, selected_program: true });
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setStatus('submitting');
    try {
      const res = await fetch('/api/leads/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      if (res.ok) { setStatus('success'); setForm(INITIAL); setTouched({}); setErrors({}); }
      else { const d = await res.json().catch(() => ({})); setApiError(d.detail || 'Submission failed.'); setStatus('error'); }
    } catch { setApiError('Network error. Please try again.'); setStatus('error'); }
  };

  return (
    <main style={{ paddingTop: 68 }}>
      {/* Header */}
      <div style={{ background: 'var(--color-surface)', borderBottom: '1px solid var(--color-ink-100)', padding: '4rem 0 3rem' }}>
        <div className="container-xl" style={{ maxWidth: 700 }}>
          <p className="eyebrow animate-fade-up" style={{ marginBottom: '0.75rem' }}>Admissions</p>
          <h1 className="display-xl animate-fade-up delay-100" style={{ marginBottom: '1rem' }}>Apply for a Program</h1>
          <p className="body-lg animate-fade-up delay-200">
            Submit your inquiry and our admissions team will contact you within 24 hours
            with program details, batch schedules, and fee structure.
          </p>
        </div>
      </div>

      {/* Content */}
      <section id="apply" style={{ padding: '5rem 0' }}>
        <div className="container-xl" style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '5rem', alignItems: 'start' }} className="admissions-grid">
          {/* Left: contact info + links */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div>
              <div className="accent-line" style={{ marginBottom: '1.25rem' }} />
              <h2 className="heading-md" style={{ marginBottom: '0.75rem' }}>Get in touch</h2>
              <p className="body-md">Our admissions counsellors are available to answer all your questions about eligibility, schedules, and fees.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {CONTACT.map(item => (
                <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', padding: '0.875rem 1.125rem', background: 'var(--color-surface)', borderRadius: 10, border: '1px solid var(--color-ink-100)' }}>
                  <span style={{ fontSize: '0.8125rem', color: 'var(--color-ink-400)', fontFamily: 'var(--font-mono)', flexShrink: 0 }}>{item.label}</span>
                  <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-navy-700)', textAlign: 'right' }}>{item.value}</span>
                </div>
              ))}
            </div>

            <div style={{ background: 'var(--color-navy-700)', borderRadius: 16, padding: '1.75rem', color: 'white' }}>
              <p style={{ fontSize: '1rem', fontWeight: 700, fontFamily: 'var(--font-display)', marginBottom: '0.5rem' }}>Next Batch Starting</p>
              <p style={{ fontSize: '1.75rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--color-cyan-300)', lineHeight: 1, marginBottom: '0.75rem' }}>July 14, 2026</p>
              <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.55)' }}>Limited seats available across all programs. Early registration is recommended.</p>
            </div>
          </div>

          {/* Right: form */}
          <div className="card" style={{ padding: '2.5rem' }}>
            {status === 'success' ? (
              <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--color-cyan-50)', border: '2px solid var(--color-cyan-200)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                    <path d="M6 14l6 6 10-12" stroke="var(--color-cyan-500)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="heading-md" style={{ marginBottom: '0.75rem' }}>Application Received</h3>
                <p className="body-md" style={{ maxWidth: 320, margin: '0 auto 2rem' }}>
                  Thank you. Our admissions team will contact you within 24 business hours.
                </p>
                <button className="btn-outline" onClick={() => setStatus('idle')}>Submit Another Inquiry</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate aria-label="Admission inquiry form">
                <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-navy-700)', fontFamily: 'var(--font-display)', marginBottom: '0.375rem' }}>Admission Inquiry</h2>
                <p style={{ fontSize: '0.8125rem', color: 'var(--color-ink-400)', marginBottom: '2rem' }}>All fields are required unless marked optional.</p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  {/* Name */}
                  <div>
                    <label htmlFor="applicant_name" style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-ink-700)', marginBottom: '0.5rem' }}>Full Name</label>
                    <input id="applicant_name" name="applicant_name" type="text" value={form.applicant_name} onChange={handleChange} onBlur={handleBlur} placeholder="Your full name" className={`input ${errors.applicant_name && touched.applicant_name ? 'input-error' : ''}`} autoComplete="name" />
                    {errors.applicant_name && touched.applicant_name && <p role="alert" style={{ fontSize: '0.78rem', color: '#dc2626', marginTop: '0.375rem' }}>{errors.applicant_name}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-ink-700)', marginBottom: '0.5rem' }}>Email Address</label>
                    <input id="email" name="email" type="email" value={form.email} onChange={handleChange} onBlur={handleBlur} placeholder="you@example.com" className={`input ${errors.email && touched.email ? 'input-error' : ''}`} autoComplete="email" />
                    {errors.email && touched.email && <p role="alert" style={{ fontSize: '0.78rem', color: '#dc2626', marginTop: '0.375rem' }}>{errors.email}</p>}
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-ink-700)', marginBottom: '0.5rem' }}>Mobile Number</label>
                    <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} onBlur={handleBlur} placeholder="10-digit mobile number" className={`input ${errors.phone && touched.phone ? 'input-error' : ''}`} maxLength={10} autoComplete="tel" />
                    {errors.phone && touched.phone && <p role="alert" style={{ fontSize: '0.78rem', color: '#dc2626', marginTop: '0.375rem' }}>{errors.phone}</p>}
                  </div>

                  {/* Program */}
                  <div>
                    <label htmlFor="selected_program" style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-ink-700)', marginBottom: '0.5rem' }}>Program of Interest</label>
                    <select id="selected_program" name="selected_program" value={form.selected_program} onChange={handleChange} onBlur={handleBlur} className={`input ${errors.selected_program && touched.selected_program ? 'input-error' : ''}`} style={{ cursor: 'pointer' }}>
                      {PROGRAMS.map(p => <option key={p.value} value={p.value} disabled={!p.value}>{p.label}</option>)}
                    </select>
                    {errors.selected_program && touched.selected_program && <p role="alert" style={{ fontSize: '0.78rem', color: '#dc2626', marginTop: '0.375rem' }}>{errors.selected_program}</p>}
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-ink-700)', marginBottom: '0.5rem' }}>
                      Message <span style={{ color: 'var(--color-ink-400)', fontWeight: 400 }}>(optional)</span>
                    </label>
                    <textarea id="message" name="message" rows={4} value={form.message} onChange={handleChange} placeholder="Any specific questions or preferred batch dates..." className="input" style={{ resize: 'vertical' }} />
                  </div>

                  {status === 'error' && (
                    <p role="alert" style={{ fontSize: '0.875rem', color: '#dc2626', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 8, padding: '0.75rem 1rem' }}>{apiError}</p>
                  )}

                  <button type="submit" disabled={status === 'submitting'} className="btn-navy" style={{ justifyContent: 'center', padding: '0.875rem', fontSize: '0.9375rem', opacity: status === 'submitting' ? 0.7 : 1 }}>
                    {status === 'submitting' ? 'Submitting...' : 'Submit Application'}
                  </button>

                  <p style={{ fontSize: '0.75rem', color: 'var(--color-ink-400)', textAlign: 'center' }}>
                    Your information is kept private and used solely for admission purposes.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <style>{`.admissions-grid { @media (max-width: 768px) { grid-template-columns: 1fr !important; gap: 2.5rem !important; } }`}</style>
    </main>
  );
}
