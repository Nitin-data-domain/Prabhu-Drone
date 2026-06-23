import React, { useState } from 'react';

const DEMO_TYPES = [
  { id: 'fpv', label: 'FPV Drone Demo' },
  { id: 'surveillance', label: 'Surveillance UAV Demo' },
  { id: 'edu-kit', label: 'Educational Drone Kit' },
  { id: 'lab-setup', label: 'Drone Lab Setup' },
  { id: '3d-printing', label: '3D Printing Solutions' },
  { id: 'uav-testing', label: 'UAV Testing Equipment' },
  { id: 'training', label: 'Training Programs' },
];

export default function RequestDemoPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', org: '', demoType: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const update = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ paddingTop: 'calc(var(--nav-h) + 4rem)', minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', maxWidth: 480 }}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#f0fdf4', border: '2px solid #22c55e', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5"><path d="M20 6L9 17l-5-5"/></svg>
          </div>
          <h1 className="display-lg" style={{ marginBottom: '0.75rem', color: '#15803d' }}>Demo Requested!</h1>
          <p className="body-lg">Our team will contact you within 24 hours to schedule your demo.</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: 'calc(var(--nav-h) + 2rem)', minHeight: '100vh' }}>
      <div style={{ background: 'linear-gradient(135deg, var(--navy-950) 0%, var(--cyan-700) 100%)', padding: '3.5rem 0 3rem', marginBottom: '2rem' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>Product Demo</p>
          <h1 className="display-xl" style={{ color: 'white', marginBottom: '0.75rem' }}>Request a Demo</h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.0625rem', maxWidth: 520, margin: '0 auto' }}>
            Experience our drones and equipment firsthand. Book a free personalized demo.
          </p>
        </div>
      </div>

      <div className="container" style={{ maxWidth: 600, paddingBottom: '4rem' }}>
        <div className="admin-card" style={{ padding: '2.5rem' }}>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div><label className="label">Full Name *</label><input className="input" value={form.name} onChange={e => update('name', e.target.value)} required /></div>
              <div><label className="label">Email *</label><input className="input" type="email" value={form.email} onChange={e => update('email', e.target.value)} required /></div>
              <div><label className="label">Phone *</label><input className="input" value={form.phone} onChange={e => update('phone', e.target.value)} required /></div>
              <div><label className="label">Organization</label><input className="input" value={form.org} onChange={e => update('org', e.target.value)} /></div>
              <div style={{ gridColumn: '1 / -1' }}>
                <label className="label">Demo Type *</label>
                <select className="input" value={form.demoType} onChange={e => update('demoType', e.target.value)} required>
                  <option value="">Select a demo type</option>
                  {DEMO_TYPES.map(d => <option key={d.id} value={d.id}>{d.label}</option>)}
                </select>
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <label className="label">Message</label>
                <textarea className="input" rows={4} value={form.message} onChange={e => update('message', e.target.value)} placeholder="Tell us about your requirements..." />
              </div>
            </div>
            <button className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: '1.5rem' }} type="submit">Request Demo</button>
          </form>
        </div>
      </div>
    </div>
  );
}
