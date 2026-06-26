import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HoveringDrone, FlyingDrone } from '../components/DroneAnimations';

const navH = 72;

/* Default programs shown while API is loading or unavailable */
const DEFAULT_PROGRAMS = [
  {
    id: '7day', badge: 'Foundation', title: '7-Day Certificate', duration: '7 Days', duration_hours: '56 Hours', base_price: '8,500',
    level: 'foundation',
    highlights: ['UAV Aerodynamics & Theory', 'Safety Regulations & DGCA Basics', 'Pre-flight Checks & Maintenance', 'Supervised Field Flights', 'Emergency Procedures', 'Certificate Exam'],
    description: 'Designed for complete beginners — covers UAV theory, safety regulations, and supervised flight practice in a one-week intensive format.',
  },
  {
    id: '15day', badge: 'Professional', title: '15-Day Certificate', duration: '15 Days', duration_hours: '120 Hours', base_price: '18,000',
    level: 'intermediate', is_featured: true,
    highlights: ['Advanced Flight Techniques', 'Drone Mapping & Photogrammetry', 'Aerial Photography/Videography', 'GCS Software Operation', 'Payload Integration', 'Industry Case Studies', 'Placement Assistance'],
    description: 'Advanced techniques, drone mapping, aerial photography, and GCS software for a career in the UAV industry.',
  },
  {
    id: 'diploma', badge: 'Advanced', title: 'Diploma in UAV Engineering', duration: '6 Months', duration_hours: '600+ Hours', base_price: '65,000',
    level: 'advanced',
    highlights: ['UAV Mechanical Design', 'Embedded Systems & Avionics', 'Propulsion Engineering', 'AI/ML in Drones', 'Capstone Project Build', 'Industry Mentorship'],
    description: 'Full-stack UAV engineering — hardware design, avionics, embedded systems, and a mentored capstone project.',
  },
];

const AUDIENCE = [
  { id: 'school', iconD: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5', title: 'School Programs', desc: 'Introducing K-12 students to drone technology through hands-on STEM activities, drone kits, and basic flight concepts. Mapped to school curriculum.', link: '/school-training' },
  { id: 'institution', iconD: 'M4 22V4c0-.5.2-1 .6-1.4C5 2.2 5.5 2 6 2h12c.5 0 1 .2 1.4.6.4.4.6.9.6 1.4v18M10 6h4M10 10h4M10 14h4M10 18h4', title: 'Institution Programs', desc: 'Comprehensive UAV engineering courses for college and university students integrating with B.E/B.Tech coursework and final-year projects.' },
  { id: 'corporate', iconD: 'M20 7H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2zM16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16', title: 'Corporate Programs', desc: 'Customized workforce training for industries deploying drones in agriculture, inspection, logistics, and defence applications.' },
];

export default function TrainingPage() {
  const [programs, setPrograms] = useState(DEFAULT_PROGRAMS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPrograms = async () => {
      try {
        const res = await fetch('/api/programs/?type=certificate');
        if (res.ok) {
          const data = await res.json();
          if (data.length > 0) {
            setPrograms(data);
          }
        }
      } catch (err) {
        // Use default programs on error
      }
      setLoading(false);
    };
    fetchPrograms();
  }, []);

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
                <span style={{ color: 'rgba(255,255,255,0.8)' }}>Certificate Programs</span>
              </div>
              <p className="eyebrow" style={{ color: 'var(--cyan-400)', marginBottom: '0.875rem' }}>UAV Certification Programs</p>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 800, color: 'white', marginBottom: '1.25rem', letterSpacing: '-0.035em', lineHeight: 1.1 }}>
                Training, Skill &<br />Entrepreneurship Development
              </h1>
              <p style={{ fontSize: '1.0625rem', color: 'rgba(255,255,255,0.7)', maxWidth: 560, lineHeight: 1.75, marginBottom: '2rem' }}>
                Industry-oriented UAV certification programs that equip students and professionals with practical expertise in drone technology and operations.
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
            <p className="body-md" style={{ marginTop: '0.75rem' }}>Structured certification programs for different stages of a UAV career.</p>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--ink-400)' }}>
              <p>Loading programs...</p>
            </div>
          ) : (
            <div className="three-col">
              {programs.map((p, i) => {
                const featured = p.is_featured;
                const price = typeof p.base_price === 'number' ? `₹${Number(p.base_price).toLocaleString()}` : `₹${p.base_price}`;
                const topics = Array.isArray(p.highlights) ? p.highlights : [];
                const duration = p.duration_hours ? `${p.duration} · ${p.duration_hours}` : p.duration;
                const badge = p.badge || (p.level === 'foundation' ? 'Foundation' : p.level === 'intermediate' ? 'Professional' : 'Advanced');
                const audience = p.level === 'foundation' ? 'Complete beginners' : p.level === 'intermediate' ? 'Career-focused professionals' : 'Engineers & researchers';

                return (
                  <article key={p.id} id={p.id} className={`reveal-fade-up reveal-delay-${(i + 1) * 100}`} style={{ background: featured ? 'var(--navy-700)' : 'var(--white)', border: `1px solid ${featured ? 'var(--navy-600)' : 'var(--ink-100)'}`, borderRadius: 20, padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem', boxShadow: featured ? '0 20px 60px rgba(30,53,128,0.2)' : '0 2px 12px rgba(0,0,0,0.04)', transform: featured ? 'scale(1.02)' : 'none', transition: 'box-shadow 0.2s' }}>
                    <span className="badge badge-cyan" style={featured ? { background: 'rgba(0,174,239,0.2)', color: 'var(--cyan-300)', border: '1px solid rgba(0,174,239,0.3)' } : {}}>{badge}</span>
                    <h3 style={{ fontSize: '1.375rem', fontWeight: 700, color: featured ? 'white' : 'var(--navy-700)', fontFamily: 'var(--font-display)' }}>{p.title}</h3>
                    <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', letterSpacing: '0.08em', color: featured ? 'rgba(255,255,255,0.5)' : 'var(--ink-400)' }}>{duration}</p>
                    <p style={{ fontSize: '0.875rem', color: featured ? 'rgba(255,255,255,0.7)' : 'var(--ink-500)', lineHeight: 1.7 }}>{p.description}</p>
                    <div style={{ height: 1, background: featured ? 'rgba(255,255,255,0.1)' : 'var(--ink-100)' }} />
                    {topics.length > 0 && (
                      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {topics.map((t) => (
                          <li key={t} style={{ display: 'flex', gap: '0.625rem', fontSize: '0.8125rem', color: featured ? 'rgba(255,255,255,0.75)' : 'var(--ink-700)', alignItems: 'flex-start' }}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--cyan-500)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 2 }}><path d="M5 13l4 4L19 7" /></svg>
                            {t}
                          </li>
                        ))}
                      </ul>
                    )}
                    <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <p style={{ fontSize: '0.68rem', fontFamily: 'var(--font-mono)', letterSpacing: '0.1em', color: featured ? 'rgba(255,255,255,0.4)' : 'var(--ink-400)', marginBottom: 2 }}>STARTING FROM</p>
                        <p style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: featured ? 'var(--cyan-300)' : 'var(--navy-700)' }}>{price}</p>
                      </div>
                      <Link to="/contact"><button className={`btn btn-sm ${featured ? 'btn-accent' : 'btn-primary'}`}>Enquire →</button></Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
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
                <Link to={a.link || '/contact'}><button className="btn btn-outline btn-sm">Learn More</button></Link>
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
