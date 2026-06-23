import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const navH = 72;

const DRONES = [
  { id: 'fpv', cat: 'FPV', img: '/drone-shots/fpv-racing.png', name: 'FPV Racing Drone Kit', price: '₹24,999', tag: 'Popular', desc: 'High-speed FPV drone kit with 5" propellers, F4 flight controller, 4-in-1 ESC, and FPV camera. Ready to fly with goggles included.', specs: ['Top Speed: 120 km/h', 'Flight Time: 8-12 min', 'Weight: 250g', 'Range: 1.5 km'] },
  { id: 'fpv2', cat: 'FPV', img: '/drone-shots/fpv-racing.png', name: 'Long Range FPV System', price: '₹38,999', tag: '', desc: 'Extended range FPV platform with ExpressLRS 2.4GHz link, digital FPV system, and 6S Li-ion battery pack.', specs: ['Range: 5+ km', 'Flight Time: 25 min', 'Camera: 1080p Digital', 'Protocol: ELRS'] },
  { id: 'surv', cat: 'Surveillance', img: '/drone-shots/surveillance-shot.png', name: 'Hexacopter Surveillance UAV', price: '₹1,89,000', tag: 'Professional', desc: 'Heavy-lift hexacopter platform for aerial surveillance, inspection, and payload deployment with dual camera gimbal.', specs: ['Payload: 3kg', 'Flight Time: 45 min', 'Range: 10 km', 'Camera: 4K/30fps Gimbal'] },
  { id: 'surv2', cat: 'Surveillance', img: '/drone-shots/aerial-shot.png', name: 'Fixed-Wing Mapping UAV', price: '₹2,45,000', tag: '', desc: 'VTOL fixed-wing UAV for long-endurance mapping missions with integrated photogrammetry suite and RTK GPS.', specs: ['Endurance: 90 min', 'Coverage: 200 ha/flight', 'RTK GPS: ±2cm', 'Speed: 72 km/h'] },
  { id: 'edu', cat: 'Educational', img: '/drone-shots/hero-drone.png', name: 'Quadcopter Learning Kit', price: '₹12,999', tag: 'Bestseller', desc: 'Complete educational drone kit with modular frame, beginner-safe props, included Arduino controller board, and curriculum guide.', specs: ['Skill Level: Beginner', 'Age: 14+', 'Build Time: 3hrs', 'Includes: Curriculum'] },
  { id: 'edu2', cat: 'Educational', img: '/drone-shots/hero-drone.png', name: 'Advanced Build Kit', price: '₹21,500', tag: '', desc: 'Intermediate-level build kit featuring F7 FC, 30×30 stack, carbon frame, and companion computer for ROS integration.', specs: ['Level: Intermediate', 'FC: F7 + Barometer', 'Companion: RPi Zero', 'Frame: 450mm Carbon'] },
];

const CATS = ['All', 'FPV', 'Surveillance', 'Educational'];

export default function DronesPage() {
  const [cat, setCat] = useState('All');
  const filtered = cat === 'All' ? DRONES : DRONES.filter(d => d.cat === cat);

  return (
    <main style={{ paddingTop: navH }}>
      {/* Hero */}
      <section style={{ background: 'linear-gradient(135deg,var(--navy-950),var(--navy-700))', padding: '5rem 0 4rem' }}>
        <div className="container reveal-fade-up">
          <div className="breadcrumb" style={{ marginBottom: '1.5rem' }}>
            <Link to="/" style={{ color: 'rgba(255,255,255,0.5)' }}>Home</Link>
            <span className="sep" style={{ color: 'rgba(255,255,255,0.25)' }}>/</span>
            <span style={{ color: 'rgba(255,255,255,0.8)' }}>Drones</span>
          </div>
          <p className="eyebrow" style={{ color: 'var(--cyan-400)', marginBottom: '0.875rem' }}>Drone Platforms</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 800, color: 'white', marginBottom: '1.25rem', letterSpacing: '-0.035em' }}>UAV Systems & Platforms</h1>
          <p style={{ fontSize: '1.0625rem', color: 'rgba(255,255,255,0.7)', maxWidth: 540, lineHeight: 1.75 }}>From FPV racing drones to heavy-lift surveillance UAVs and educational kits — precision-built for performance.</p>
        </div>
      </section>

      {/* Filter */}
      <section style={{ background: 'var(--white)', borderBottom: '1px solid var(--ink-100)', padding: '1.25rem 0', position: 'sticky', top: navH, zIndex: 10 }}>
        <div className="container" style={{ display: 'flex', gap: '0.625rem', flexWrap: 'wrap' }}>
          {CATS.map(c => (
            <button key={c} onClick={() => setCat(c)} className={`btn btn-sm ${cat === c ? 'btn-primary' : 'btn-outline'}`}>{c}</button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="container">
          <div className="service-grid">
            {filtered.map((d, i) => (
              <article key={d.id} id={d.id} className={`card reveal-fade-up reveal-delay-${(i + 1) * 100}`} style={{ overflow: 'hidden' }}>
                <div style={{ height: 220, overflow: 'hidden', position: 'relative' }}>
                  <img src={d.img} alt={d.name} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                    <span className="badge badge-navy">{d.cat}</span>
                    {d.tag && <span className="badge badge-cyan">{d.tag}</span>}
                  </div>
                  <h3 style={{ fontSize: '1.0625rem', fontWeight: 700, color: 'var(--navy-700)', marginBottom: '0.625rem', fontFamily: 'var(--font-display)' }}>{d.name}</h3>
                  <p style={{ fontSize: '0.8375rem', color: 'var(--ink-500)', lineHeight: 1.65, marginBottom: '1rem' }}>{d.desc}</p>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.375rem', marginBottom: '1.25rem' }}>
                    {d.specs.map(s => (
                      <p key={s} style={{ fontSize: '0.75rem', color: 'var(--ink-500)', background: 'var(--surface)', borderRadius: 6, padding: '0.375rem 0.625rem' }}>{s}</p>
                    ))}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <p style={{ fontSize: '1.375rem', fontWeight: 800, color: 'var(--navy-700)', fontFamily: 'var(--font-display)' }}>{d.price}</p>
                    <Link to="/contact"><button className="btn btn-primary btn-sm">Enquire</button></Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Components */}
      <section id="components" className="section" style={{ background: 'var(--navy-950)' }}>
        <div className="container">
          <div className="reveal-fade-up" style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <p className="eyebrow" style={{ color: 'var(--cyan-400)', marginBottom: '0.75rem' }}>Components</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, color: 'white' }}>Drone Components & Accessories</h2>
          </div>
          <div className="service-grid">
            {[
              { iconD: 'M13 10V3L4 14h7v7l9-11h-7z', name: 'Brushless Motors', range: '₹450 – ₹3,200' },
              { iconD: 'M3 5h12M9 3v2m1.048 3.938A9 9 0 0112 18a9 9 0 01-8.953-10h17.906A9 9 0 0112 18a9 9 0 01-1.048-.062M9 3v2', name: 'LiPo Batteries', range: '₹1,200 – ₹8,500' },
              { iconD: 'M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18', name: 'Flight Controllers', range: '₹2,500 – ₹18,000' },
              { iconD: 'M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0', name: 'RC Transmitters', range: '₹3,800 – ₹22,000' },
              { iconD: 'M15 10l4.553-2.069A1 1 0 0121 8.868V15.13a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z', name: 'FPV Cameras', range: '₹1,800 – ₹12,000' },
              { iconD: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', name: 'Video Goggles', range: '₹8,500 – ₹45,000' },
            ].map((c, i) => (
              <div key={c.name} className={`card-dark reveal-fade-up reveal-delay-${(i + 1) * 80}`} style={{ padding: "1.5rem", display: "flex", gap: "1rem", alignItems: "center" }}>
                <div style={{ color: "var(--cyan-400)", flexShrink: 0 }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={c.iconD} /></svg>
                </div>
                <div>
                  <p style={{ fontWeight: 700, color: "white", fontSize: "0.9375rem" }}>{c.name}</p>
                  <p style={{ fontSize: "0.8125rem", color: "var(--cyan-400)", fontFamily: "var(--font-mono)" }}>{c.range}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="reveal-fade-up reveal-delay-200" style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link to="/contact"><button className="btn btn-accent">Request Full Catalogue</button></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
