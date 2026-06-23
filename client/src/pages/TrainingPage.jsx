import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HoveringDrone, FlyingDrone } from '../components/DroneAnimations';

const navH = 72;

const PROGRAMS = [
  {
    id: '7day', badge: 'Foundation', title: '7-Day Certificate', duration: '7 Days · 56 Hours', price: '₹8,500',
    audience: 'Complete beginners', color: 'var(--cyan-500)',
    topics: ['UAV Aerodynamics & Theory', 'Safety Regulations & DGCA Basics', 'Pre-flight Checks & Maintenance', 'Supervised Field Flights', 'Emergency Procedures', 'Certificate Exam'],
    desc: 'Designed for complete beginners — covers UAV theory, safety regulations, and supervised flight practice in a one-week intensive format.',
  },
  {
    id: '15day', badge: 'Professional', title: '15-Day Certificate', duration: '15 Days · 120 Hours', price: '₹18,000',
    audience: 'Career-focused professionals', featured: true, color: 'var(--navy-700)',
    topics: ['Advanced Flight Techniques', 'Drone Mapping & Photogrammetry', 'Aerial Photography/Videography', 'GCS Software Operation', 'Payload Integration', 'Industry Case Studies', 'Placement Assistance'],
    desc: 'Advanced techniques, drone mapping, aerial photography, and GCS software for a career in the UAV industry.',
  },
  {
    id: 'diploma', badge: 'Advanced', title: 'Diploma in UAV Engineering', duration: '6 Months · 600+ Hours', price: '₹65,000',
    audience: 'Engineers & researchers', color: 'var(--navy-700)',
    topics: ['UAV Mechanical Design', 'Embedded Systems & Avionics', 'Propulsion Engineering', 'AI/ML in Drones', 'Capstone Project Build', 'Industry Mentorship'],
    desc: 'Full-stack UAV engineering — hardware design, avionics, embedded systems, and a mentored capstone project.',
  },
];

const AUDIENCE = [
  { id: 'school', iconD: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5', title: 'School Programs', desc: 'Introducing K-12 students to drone technology through hands-on STEM activities, drone kits, and basic flight concepts. Mapped to school curriculum.' },
  { id: 'institution', iconD: 'M4 22V4c0-.5.2-1 .6-1.4C5 2.2 5.5 2 6 2h12c.5 0 1 .2 1.4.6.4.4.6.9.6 1.4v18M10 6h4M10 10h4M10 14h4M10 18h4', title: 'Institution Programs', desc: 'Comprehensive UAV engineering courses for college and university students integrating with B.E/B.Tech coursework and final-year projects.' },
  { id: 'corporate', iconD: 'M20 7H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2zM16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16', title: 'Corporate Programs', desc: 'Customized workforce training for industries deploying drones in agriculture, inspection, logistics, and defence applications.' },
];

export default function TrainingPage() {
  const [active, setActive] = useState(null);

  return (
    <main style={{ paddingTop: navH }}>
      {/* Hero */}
      <section style={{ background: 'linear-gradient(135deg,var(--navy-950),var(--navy-700))', padding: '5rem 0 4rem' }}>
        <div className="container reveal-fade-up">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '2rem', alignItems: 'center' }} className="training-hero-grid">
            <div>
              <div className="breadcrumb" style={{ marginBottom: '1.5rem' }}>
                <Link to="/" style={{ color: 'rgba(255,255,255,0.5)' }}>Home</Link>
                <span className="sep" style={{ color: 'rgba(255,255,255,0.25)' }}>/</span>
                <span style={{ color: 'rgba(255,255,255,0.8)' }}>Training</span>
              </div>
              <p className="eyebrow" style={{ color: 'var(--cyan-400)', marginBottom: '0.875rem' }}>UAV Training Programs</p>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 800, color: 'white', marginBottom: '1.25rem', letterSpacing: '-0.035em', lineHeight: 1.1 }}>
                Training, Skill &<br />Entrepreneurship Development
              </h1>
              <p style={{ fontSize: '1.0625rem', color: 'rgba(255,255,255,0.7)', maxWidth: 560, lineHeight: 1.75, marginBottom: '2rem' }}>
                Industry-oriented UAV training programs that equip students and professionals with practical expertise in drone technology and operations.
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link to="/contact"><button className="btn btn-accent">Enquire Now</button></Link>
                <a href="#programs"><button className="btn btn-outline-white">View Programs</button></a>
              </div>
            </div>
            <div className="hide-on-mobile">
              <HoveringDrone size={200} color="#00AEEF" showSignal={true} showShadow={false} />
            </div>
          </div>
        </div>
        <style>{`.training-hero-grid { @media (max-width: 768px) { grid-template-columns: 1fr !important; } }`}</style>
      </section>

      {/* Programs */}
      <section id="programs" className="section" style={{ background: 'var(--white)' }}>
        <div className="container">
          <div className="section-header reveal-fade-up">
            <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>Our Courses</p>
            <h2 className="display-lg">Choose Your Learning Path</h2>
            <p className="body-md" style={{ marginTop: '0.75rem' }}>Three structured programs for different stages of a UAV career.</p>
          </div>
          <div className="three-col">
            {PROGRAMS.map((p, i) => (
              <article key={p.id} id={p.id} className={`reveal-fade-up reveal-delay-${(i + 1) * 100}`} style={{ background: p.featured ? 'var(--navy-700)' : 'var(--white)', border: `1px solid ${p.featured ? 'var(--navy-600)' : 'var(--ink-100)'}`, borderRadius: 20, padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem', boxShadow: p.featured ? '0 20px 60px rgba(30,53,128,0.2)' : '0 2px 12px rgba(0,0,0,0.04)', transform: p.featured ? 'scale(1.02)' : 'none', transition: 'box-shadow 0.2s' }}>
                <span className="badge badge-cyan" style={p.featured ? { background: 'rgba(0,174,239,0.2)', color: 'var(--cyan-300)', border: '1px solid rgba(0,174,239,0.3)' } : {}}>{p.badge}</span>
                <h3 style={{ fontSize: '1.375rem', fontWeight: 700, color: p.featured ? 'white' : 'var(--navy-700)', fontFamily: 'var(--font-display)' }}>{p.title}</h3>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', letterSpacing: '0.08em', color: p.featured ? 'rgba(255,255,255,0.5)' : 'var(--ink-400)' }}>{p.duration}</p>
                <p style={{ fontSize: '0.875rem', color: p.featured ? 'rgba(255,255,255,0.7)' : 'var(--ink-500)', lineHeight: 1.7 }}>{p.desc}</p>
                <div style={{ height: 1, background: p.featured ? 'rgba(255,255,255,0.1)' : 'var(--ink-100)' }} />
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {p.topics.map((t) => (
                    <li key={t} style={{ display: 'flex', gap: '0.625rem', fontSize: '0.8125rem', color: p.featured ? 'rgba(255,255,255,0.75)' : 'var(--ink-700)', alignItems: 'flex-start' }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--cyan-500)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 2 }}><path d="M5 13l4 4L19 7" /></svg>
                      {t}
                    </li>
                  ))}
                </ul>
                <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <p style={{ fontSize: '0.68rem', fontFamily: 'var(--font-mono)', letterSpacing: '0.1em', color: p.featured ? 'rgba(255,255,255,0.4)' : 'var(--ink-400)', marginBottom: 2 }}>STARTING FROM</p>
                    <p style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: p.featured ? 'var(--cyan-300)' : 'var(--navy-700)' }}>{p.price}</p>
                  </div>
                  <Link to="/contact"><button className={`btn btn-sm ${p.featured ? 'btn-accent' : 'btn-primary'}`}>Enquire →</button></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Audience */}
      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="container">
          <div className="section-header reveal-fade-up">
            <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>Who We Train</p>
            <h2 className="display-lg">Training for Every Level</h2>
          </div>
          <div className="three-col">
            {AUDIENCE.map((a, i) => (
              <div key={a.id} id={a.id} className={`card reveal-fade-up reveal-delay-${(i + 1) * 100}`} style={{ padding: '2rem', textAlign: 'center' }}>
                <div style={{ color: 'var(--navy-700)', display: 'flex', justifyContent: 'center', marginBottom: '1.25rem' }}>
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"><path d={a.iconD} /></svg>
                </div>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--navy-700)', marginBottom: '0.75rem', fontFamily: 'var(--font-display)' }}>{a.title}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--ink-500)', lineHeight: 1.7, marginBottom: '1.5rem' }}>{a.desc}</p>
                <Link to="/contact"><button className="btn btn-outline btn-sm">Learn More</button></Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section reveal-fade-up" style={{ background: 'linear-gradient(135deg,var(--navy-900),var(--cyan-700))', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: 600 }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, color: 'white', marginBottom: '1rem' }}>Start Your UAV Career Today</h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '2rem' }}>Limited seats available. Register now to secure your spot in the next batch.</p>
          <Link to="/contact"><button className="btn btn-accent btn-lg">Register Now →</button></Link>
        </div>
      </section>
    </main>
  );
}
