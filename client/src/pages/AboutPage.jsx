import React from 'react';
import { Link } from 'react-router-dom';

const navH = 72;

export default function AboutPage() {
  return (
    <main style={{ paddingTop: navH }}>
      <section style={{ background: 'linear-gradient(135deg,var(--navy-950),var(--navy-700))', padding: '5rem 0 4rem' }}>
        <div className="container reveal-fade-up">
          <div className="breadcrumb" style={{ marginBottom: '1.5rem' }}>
            <Link to="/" style={{ color: 'rgba(255,255,255,0.5)' }}>Home</Link>
            <span className="sep" style={{ color: 'rgba(255,255,255,0.25)' }}>/</span>
            <span style={{ color: 'rgba(255,255,255,0.8)' }}>About Us</span>
          </div>
          <p className="eyebrow" style={{ color: 'var(--cyan-400)', marginBottom: '0.875rem' }}>About Prabhu Drone R&D</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 800, color: 'white', letterSpacing: '-0.035em', marginBottom: '1.25rem' }}>India's Premier UAV Innovation Company</h1>
          <p style={{ fontSize: '1.0625rem', color: 'rgba(255,255,255,0.7)', maxWidth: 600, lineHeight: 1.75 }}>
            Prabhu Drone Research & Development Pvt. Ltd. is a UAV company based in Atrara, Hapur-Meerut (245206) delivering complete drone lab solutions, training programs, and aerospace-grade drone platforms for India's growing UAV ecosystem.
          </p>
        </div>
      </section>

      {/* Lab Photo */}
      <section style={{ padding: 0, background: 'var(--white)' }}>
        <div style={{ position: 'relative', height: 420, overflow: 'hidden' }}>
          <img src="/drone-shots/lab-interior.png" alt="Prabhu Drone R&D lab" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(15,23,60,0.8) 0%, rgba(15,23,60,0.2) 60%, transparent 100%)' }} />
          <div style={{ position: 'absolute', top: '50%', left: 48, transform: 'translateY(-50%)', maxWidth: 420 }} className="reveal-slide-left">
            <p style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, color: 'white', lineHeight: 1.3, marginBottom: '0.75rem' }}>State-of-the-Art UAV Lab Facility</p>
            <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.9375rem', lineHeight: 1.7 }}>Our Atrara, Hapur-Meerut facility houses drone assembly, testing, R&D, and training all under one roof.</p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="container">
          <div className="two-col">
            <div className="reveal-slide-left">
              <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>Our Mission</p>
              <h2 className="display-lg" style={{ marginBottom: '1.25rem' }}>Democratizing UAV Technology in India</h2>
              <p className="body-lg" style={{ marginBottom: '1.25rem' }}>
                Our mission is to make UAV technology accessible, practical, and industry-ready for every student, institution, and enterprise in India. We believe that hands-on drone education and world-class testing infrastructure are the cornerstones of India's emerging aerospace ecosystem.
              </p>
              <p className="body-md">
                From setting up the first drone labs in Telangana's engineering colleges to training hundreds of UAV professionals — Prabhu Drone R&D is at the forefront of India's drone revolution.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { n: '500+', l: 'Students Trained' },
                { n: '50+', l: 'Drone Labs Deployed' },
                { n: '6+', l: 'Years of Excellence' },
                { n: '100%', l: 'Hands-On Approach' },
              ].map((s, i) => (
                <div key={s.l} className={`card reveal-fade-up reveal-delay-${(i + 1) * 80}`} style={{ padding: '1.5rem', display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800, color: 'var(--navy-700)', flexShrink: 0 }}>{s.n}</p>
                  <p style={{ fontWeight: 600, color: 'var(--ink-600)', fontSize: '1rem' }}>{s.l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Drone Gallery */}
      <section className="section" style={{ background: 'var(--navy-950)' }}>
        <div className="container">
          <div className="reveal-fade-up" style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <p className="eyebrow" style={{ color: 'var(--cyan-400)', marginBottom: '0.75rem' }}>Our Capabilities</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, color: 'white' }}>UAV Solutions We Deliver</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="about-gallery">
            {[
              { img: '/drone-shots/aerial-shot.png', label: 'Aerial Survey & Mapping' },
              { img: '/drone-shots/fpv-racing.png', label: 'FPV Training Programs' },
              { img: '/drone-shots/surveillance-shot.png', label: 'Surveillance UAV Systems' },
              { img: '/drone-shots/agriculture-shot.png', label: 'Agricultural Drone Solutions' },
            ].map((g, i) => (
              <div key={g.label} className={`reveal-fade-up reveal-delay-${(i + 1) * 100}`} style={{ borderRadius: 16, overflow: 'hidden', position: 'relative', boxShadow: '0 8px 32px rgba(0,0,0,0.4)' }}>
                <img src={g.img} alt={g.label} style={{ width: '100%', height: 260, objectFit: 'cover', display: 'block' }} />
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)', padding: '1rem 1.25rem' }}>
                  <p style={{ color: 'white', fontWeight: 700, fontFamily: 'var(--font-display)' }}>{g.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <style>{`.about-gallery { @media (max-width: 640px) { grid-template-columns: 1fr !important; } }`}</style>
      </section>

      <section className="section reveal-fade-up" style={{ background: 'linear-gradient(135deg,var(--navy-900),var(--cyan-700))', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: 600 }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, color: 'white', marginBottom: '1rem' }}>Ready to Work With Us?</h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '2rem' }}>Get in touch to discuss drone lab setup, training programs, or UAV procurement.</p>
          <Link to="/contact"><button className="btn btn-accent btn-lg">Contact Us</button></Link>
        </div>
      </section>
    </main>
  );
}
