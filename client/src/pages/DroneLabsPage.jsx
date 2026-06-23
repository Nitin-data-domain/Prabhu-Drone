import React from 'react';
import { Link } from 'react-router-dom';
import { RadarDrone, PatrolDrone } from '../components/DroneAnimations';

const navH = 72;

function PageHero({ eyebrow, title, desc, bg = 'linear-gradient(135deg,var(--navy-950),var(--navy-700))' }) {
  return (
    <section style={{ background: bg, padding: '5rem 0 4rem', marginTop: 0 }}>
      <div className="container reveal-fade-up">
        <div className="breadcrumb" style={{ marginBottom: '1.5rem' }}>
          <Link to="/" style={{ color: 'rgba(255,255,255,0.5)' }}>Home</Link>
          <span className="sep" style={{ color: 'rgba(255,255,255,0.25)' }}>/</span>
          <span style={{ color: 'rgba(255,255,255,0.8)' }}>{eyebrow}</span>
        </div>
        <p className="eyebrow" style={{ color: 'var(--cyan-400)', marginBottom: '0.875rem' }}>{eyebrow}</p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 800, color: 'white', marginBottom: '1.25rem', letterSpacing: '-0.035em', lineHeight: 1.1 }}>{title}</h1>
        {desc && <p style={{ fontSize: '1.0625rem', color: 'rgba(255,255,255,0.7)', maxWidth: 560, lineHeight: 1.75 }}>{desc}</p>}
      </div>
    </section>
  );
}

function LabIcon({ d }) {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const LABS = [
  { iconD: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5', title: 'Lab Infrastructure Design', desc: 'Custom layout planning and equipment selection for your institution\'s drone lab requirements.' },
  { iconD: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065zM15 12a3 3 0 11-6 0 3 3 0 016 0z', title: 'Equipment & Installation', desc: 'Full installation of benches, tools, charging stations, simulators, and drone platforms.' },
  { iconD: 'M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18', title: 'Testing & Simulation Setup', desc: 'Integration of UAV simulation software, propulsion test rigs, and data acquisition systems.' },
  { iconD: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253', title: 'Curriculum Integration', desc: 'Ready-to-use lesson plans and lab exercises aligned with the installed equipment.' },
  { iconD: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z', title: 'Safety Systems', desc: 'Flight cage installations, emergency stop systems, and safety protocol documentation.' },
  { iconD: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15', title: 'Maintenance & Support', desc: 'Annual maintenance contracts with on-site support and component replacement services.' },
];

const PACKAGES = [
  { name: 'Starter Lab', price: '₹3,50,000', items: ['5 Educational Drone Kits', 'Assembly Workbench ×2', 'Basic Simulator PC ×2', 'Safety Flight Cage 6×6m', 'Starter Curriculum Pack'], color: 'var(--navy-50)', border: 'var(--navy-100)' },
  { name: 'Professional Lab', price: '₹8,50,000', items: ['10 Multi-Rotor Platforms', 'Propulsion Test Rig', '5 Workstations w/ Software', 'FPV Drone System ×2', 'Full Curriculum + Support', '1-Year Maintenance'], color: 'var(--navy-700)', border: 'var(--navy-700)', featured: true },
  { name: 'Research Lab', price: '₹18,0,000', items: ['20+ Drone Fleet', 'Advanced UAV Test Rigs', 'Ground Control Station', 'Fixed-Wing UAV Platform', 'R&D Support Package', '3D Printer Workstation', '2-Year Full Support'], color: 'var(--cyan-50)', border: 'var(--cyan-200)' },
];

export default function DroneLabsPage() {
  return (
    <main style={{ paddingTop: navH }}>
      <PageHero eyebrow="Drone Labs" title="Complete Drone Lab Solutions" desc="Build a world-class drone engineering environment. We design, supply, and deploy end-to-end drone laboratory infrastructure for schools, colleges, and research institutions across India." />

      {/* Animated drone banner above lab photo */}
      <section style={{ background: 'var(--navy-950)', padding: '2.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.06)' }} className="reveal-fade-up">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <div style={{ textAlign: 'center' }}>
            <RadarDrone size={140} bgColor="rgba(0,174,239,0.05)" />
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', letterSpacing: '0.1em', marginTop: '0.5rem' }}>UAV TESTING</p>
          </div>
          <div style={{ textAlign: 'center', maxWidth: 420 }}>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, color: 'white', marginBottom: '0.5rem' }}>Intelligent Lab Solutions</p>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem', lineHeight: 1.65 }}>From simulation rigs to full flight cage installations — designed for real UAV engineering workflows.</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <PatrolDrone size={140} color="#00AEEF" darkColor="#1e3580" />
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', letterSpacing: '0.1em', marginTop: '0.5rem' }}>SURVEILLANCE</p>
          </div>
        </div>
      </section>

      {/* Drone Lab Photo Banner */}
      <section style={{ background: 'var(--white)', padding: '0' }}>
        <div style={{ position: 'relative', height: 380, overflow: 'hidden' }}>
          <img src="/drone-shots/lab-interior.png" alt="Drone lab environment" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(15,23,60,0.85) 0%, rgba(15,23,60,0.3) 60%, transparent 100%)' }} />
          <div style={{ position: 'absolute', top: '50%', left: 48, transform: 'translateY(-50%)', maxWidth: 480 }} className="reveal-slide-left">
            <p className="eyebrow" style={{ color: 'var(--cyan-400)', marginBottom: '0.75rem' }}>State-of-the-Art</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem,3vw,2.25rem)', fontWeight: 700, color: 'white', lineHeight: 1.2, marginBottom: '1rem' }}>Professional Drone Lab Environment</h2>
            <p style={{ fontSize: '0.9375rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.7 }}>Fully equipped workbenches, flight simulators, test rigs, and component libraries — everything your institution needs.</p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section" style={{ background: 'var(--white)' }}>
        <div className="container">
          <div className="section-header reveal-fade-up">
            <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>What We Provide</p>
            <h2 className="display-lg">Everything for Your Drone Lab</h2>
          </div>
          <div className="service-grid">
            {LABS.map((l, i) => (
              <div key={l.title} className={`card reveal-fade-up reveal-delay-${(i + 1) * 80}`} style={{ padding: '1.75rem' }}>
                <div style={{ color: 'var(--cyan-500)', marginBottom: '1rem' }}><LabIcon d={l.iconD} /></div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--navy-700)', marginBottom: '0.5rem', fontFamily: 'var(--font-display)' }}>{l.title}</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--ink-500)', lineHeight: 1.7 }}>{l.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="section" style={{ background: 'var(--surface)' }}>
        <div className="container">
          <div className="section-header reveal-fade-up">
            <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>Lab Packages</p>
            <h2 className="display-lg">Educational Lab Packages</h2>
            <p className="body-md" style={{ marginTop: '0.75rem' }}>Scalable packages designed for different institution sizes and budgets.</p>
          </div>
          <div className="three-col">
            {PACKAGES.map((p, i) => (
              <div key={p.name} className={`reveal-fade-up reveal-delay-${(i + 1) * 100}`} style={{ background: p.featured ? 'var(--navy-700)' : 'var(--white)', border: `1.5px solid ${p.border}`, borderRadius: 20, padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: p.featured ? 'white' : 'var(--navy-700)', fontFamily: 'var(--font-display)' }}>{p.name}</h3>
                <p style={{ fontSize: '2rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: p.featured ? 'var(--cyan-400)' : 'var(--navy-700)' }}>{p.price}</p>
                <div style={{ height: 1, background: p.featured ? 'rgba(255,255,255,0.15)' : 'var(--ink-100)' }} />
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                  {p.items.map((it) => (
                    <li key={it} style={{ display: 'flex', gap: '0.625rem', fontSize: '0.875rem', color: p.featured ? 'rgba(255,255,255,0.8)' : 'var(--ink-700)' }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--cyan-500)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 2 }}><path d="M5 13l4 4L19 7" /></svg>
                      {it}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" style={{ marginTop: 'auto' }}>
                  <button className={`btn ${p.featured ? 'btn-accent' : 'btn-primary'}`} style={{ width: '100%' }}>Request Quote</button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section reveal-fade-up" style={{ background: 'var(--navy-950)', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: 640 }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, color: 'white', marginBottom: '1rem' }}>Ready to Set Up Your Drone Lab?</h2>
          <p style={{ color: 'rgba(255,255,255,0.65)', marginBottom: '2rem' }}>Our team will visit your institution, assess requirements, and provide a custom proposal.</p>
          <Link to="/contact"><button className="btn btn-accent btn-lg">Schedule a Consultation →</button></Link>
        </div>
      </section>
    </main>
  );
}
