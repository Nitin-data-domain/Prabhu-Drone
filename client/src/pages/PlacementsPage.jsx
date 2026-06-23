import React from 'react';
import { Link } from 'react-router-dom';

const navH = 72;

export default function PlacementsPage() {
  const PLACEMENTS = [
    { name: 'Rahul Sharma', role: 'UAV Pilot', company: 'AgroStar Drones', program: '15-Day Certificate', year: '2026' },
    { name: 'Priya Nair', role: 'Drone Engineer', company: 'SkyTech Solutions', program: 'Diploma UAV Eng.', year: '2025' },
    { name: 'Amit Kumar', role: 'FPV Specialist', company: 'MediaFly India', program: '15-Day Certificate', year: '2025' },
    { name: 'Sunita Reddy', role: 'Survey Pilot', company: 'GeoScan India', program: 'Diploma UAV Eng.', year: '2025' },
    { name: 'Vijay Patel', role: 'Avionics Tech', company: 'DefenceTech UAV', program: 'Diploma UAV Eng.', year: '2024' },
    { name: 'Kavya Singh', role: 'Drone Trainer', company: 'EduFly Academy', program: '15-Day Certificate', year: '2024' },
  ];

  return (
    <main style={{ paddingTop: navH }}>
      <section style={{ background: 'linear-gradient(135deg,var(--navy-950),var(--navy-700))', padding: '5rem 0 4rem' }}>
        <div className="container">
          <div className="breadcrumb" style={{ marginBottom: '1.5rem' }}>
            <Link to="/" style={{ color: 'rgba(255,255,255,0.5)' }}>Home</Link>
            <span className="sep" style={{ color: 'rgba(255,255,255,0.25)' }}>/</span>
            <span style={{ color: 'rgba(255,255,255,0.8)' }}>Placements</span>
          </div>
          <p className="eyebrow" style={{ color: 'var(--cyan-400)', marginBottom: '0.875rem' }}>Career Success</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 800, color: 'white', letterSpacing: '-0.035em' }}>Student Placements</h1>
          <p style={{ fontSize: '1.0625rem', color: 'rgba(255,255,255,0.7)', maxWidth: 540, lineHeight: 1.75, marginTop: '1rem' }}>Our graduates are placed in leading drone companies, agri-tech firms, and defence organisations across India.</p>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="container">
          <div className="section-header">
            <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>Our Alumni</p>
            <h2 className="display-lg">Placed Graduates</h2>
          </div>
          <div className="three-col">
            {PLACEMENTS.map(p => (
              <div key={p.name} className="card" style={{ padding: '1.75rem' }}>
                <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--navy-700)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem', color: 'white', fontSize: '1.25rem', fontWeight: 700, fontFamily: 'var(--font-display)' }}>
                  {p.name.charAt(0)}
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--navy-700)', marginBottom: '0.25rem' }}>{p.name}</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--cyan-600)', fontWeight: 600, marginBottom: '0.25rem' }}>{p.role}</p>
                <p style={{ fontSize: '0.875rem', color: 'var(--ink-500)', marginBottom: '0.75rem' }}>{p.company}</p>
                <div style={{ height: 1, background: 'var(--ink-100)', marginBottom: '0.75rem' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span className="badge badge-navy">{p.program}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--ink-400)', fontFamily: 'var(--font-mono)' }}>{p.year}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--navy-950)', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: 600 }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, color: 'white', marginBottom: '1rem' }}>Start Your UAV Career</h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '2rem' }}>Enroll in our training program and join India's growing UAV industry.</p>
          <Link to="/training"><button className="btn btn-accent btn-lg">View Programs</button></Link>
        </div>
      </section>
    </main>
  );
}
