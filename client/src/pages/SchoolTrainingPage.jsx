import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HoveringDrone } from '../components/DroneAnimations';

const navH = 72;

/* Default school programs if API is unavailable */
const DEFAULT_SCHOOL_PROGRAMS = [
  {
    id: 'stem-intro',
    badge: 'STEM Basics',
    title: 'Introduction to Drones — STEM Module',
    duration: '5 Days',
    duration_hours: '20 Hours',
    base_price: '3,500',
    level: 'foundation',
    is_featured: false,
    description: 'A beginner-friendly STEM module designed for school students (Grades 6-8). Covers the basics of how drones work — aerodynamics, propellers, motors, and simple coding activities using block-based platforms.',
    highlights: [
      'What is a Drone? — Parts & Anatomy',
      'Basic Aerodynamics for Students',
      'Block-Based Coding (Scratch/Blockly)',
      'Building a Mini Paper Drone Model',
      'Drone Safety & Rules Awareness',
      'Fun Quiz & Certificate',
    ],
  },
  {
    id: 'school-pilot',
    badge: 'Junior Pilot',
    title: 'Junior Drone Pilot Program',
    duration: '10 Days',
    duration_hours: '40 Hours',
    base_price: '6,500',
    level: 'intermediate',
    is_featured: true,
    description: 'Designed for senior school students (Grades 9-12), this program provides hands-on flight experience using educational drone kits, simulator training, and a grounding in drone regulations and career pathways.',
    highlights: [
      'Drone Flight Simulator Training',
      'Hands-On Educational Drone Kit Assembly',
      'Basic Flight Maneuvers (Takeoff, Hover, Land)',
      'GPS & Navigation Concepts',
      'Drone Career Pathways Overview',
      'Aerial Photography Basics',
      'Certificate & Badge Award',
    ],
  },
  {
    id: 'school-stem-lab',
    badge: 'STEM Lab',
    title: 'School Drone STEM Lab Program',
    duration: '30 Days',
    duration_hours: '60 Hours',
    base_price: '12,000',
    level: 'advanced',
    is_featured: false,
    description: 'A comprehensive program for schools looking to integrate drone technology into their existing STEM curriculum. Includes lab setup consultation, teacher training, student workshops, and a drone racing competition at the end.',
    highlights: [
      'Complete STEM Lab Integration Plan',
      'Teacher Training & Workshop Materials',
      'Advanced Flight & Autonomous Modes',
      'Basic Python Coding for Drones',
      'Drone Racing Competition',
      'School Drone Club Formation Guide',
    ],
  },
];

const FEATURES = [
  {
    iconD: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253',
    title: 'Curriculum Aligned',
    desc: 'All school programs are mapped to CBSE, ICSE, and State Board STEM syllabus requirements for seamless academic integration.',
  },
  {
    iconD: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
    title: 'Hands-On Learning',
    desc: 'Students learn by doing — assembling drone kits, flying simulators, and participating in drone challenges and competitions.',
  },
  {
    iconD: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z',
    title: 'Teacher Training Included',
    desc: 'Every program includes a dedicated teacher training module to ensure sustainability and continued learning beyond the program.',
  },
  {
    iconD: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z',
    title: 'Certificates & Badges',
    desc: 'All participating students receive official Prabhu Drone R&D certificates and digital badges recognizing their achievement.',
  },
];

const GRADE_GROUPS = [
  { grades: 'Grades 6–8', label: 'Middle School', color: 'var(--cyan-500)', desc: 'Introduction to drone basics, STEM concepts, and fun building activities.' },
  { grades: 'Grades 9–10', label: 'High School', color: 'var(--navy-600)', desc: 'Simulator training, drone assembly, and hands-on flight experience.' },
  { grades: 'Grades 11–12', label: 'Senior Secondary', color: 'var(--navy-800)', desc: 'Advanced topics including programming, GIS mapping, and career guidance.' },
];

export default function SchoolTrainingPage() {
  const [programs, setPrograms] = useState(DEFAULT_SCHOOL_PROGRAMS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPrograms = async () => {
      try {
        const res = await fetch('/api/programs/?type=school');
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
      {/* ─── Hero ─── */}
      <section style={{ background: 'linear-gradient(135deg, #0f172a 0%, #164e63 100%)', padding: '5rem 0 4rem', position: 'relative', overflow: 'hidden' }}>
        {/* Decorative grid */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(255,255,255,0.04) 1px, transparent 0)', backgroundSize: '28px 28px', pointerEvents: 'none' }} />

        <div className="container reveal-fade-up" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '2rem', alignItems: 'center' }} className="school-hero-grid">
            <div>
              <div className="breadcrumb" style={{ marginBottom: '1.5rem' }}>
                <Link to="/" style={{ color: 'rgba(255,255,255,0.5)' }}>Home</Link>
                <span className="sep" style={{ color: 'rgba(255,255,255,0.25)' }}>/</span>
                <span style={{ color: 'rgba(255,255,255,0.8)' }}>School Training</span>
              </div>
              <p className="eyebrow" style={{ color: 'var(--cyan-400)', marginBottom: '0.875rem' }}>School Drone Programs</p>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 800, color: 'white', marginBottom: '1.25rem', letterSpacing: '-0.035em', lineHeight: 1.1 }}>
                Drone Education<br />for Schools & Students
              </h1>
              <p style={{ fontSize: '1.0625rem', color: 'rgba(255,255,255,0.7)', maxWidth: 560, lineHeight: 1.75, marginBottom: '2rem' }}>
                Inspiring the next generation of innovators through hands-on drone technology programs designed specifically for K-12 students and school institutions.
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link to="/contact"><button className="btn btn-accent">Enquire for Your School</button></Link>
                <a href="#programs"><button className="btn btn-outline-white">View Programs</button></a>
              </div>
            </div>
            <div className="hide-on-mobile">
              <HoveringDrone size={200} color="#06b6d4" showSignal={true} showShadow={false} />
            </div>
          </div>
        </div>
        <style>{`.school-hero-grid { @media (max-width: 768px) { grid-template-columns: 1fr !important; } }`}</style>
      </section>

      {/* ─── Grade-wise Overview ─── */}
      <section style={{ background: 'var(--white)', padding: '5rem 0', borderBottom: '1px solid var(--ink-100)' }}>
        <div className="container">
          <div className="section-header reveal-fade-up">
            <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>Age-Appropriate Learning</p>
            <h2 className="display-lg">Programs for Every Grade Level</h2>
            <p className="body-md" style={{ marginTop: '0.75rem' }}>Tailored drone education mapped to student capabilities and curriculum standards.</p>
          </div>
          <div className="three-col">
            {GRADE_GROUPS.map((g, i) => (
              <div key={g.label} className={`card reveal-fade-up reveal-delay-${(i + 1) * 100}`} style={{ padding: '2rem', textAlign: 'center', borderTop: `3px solid ${g.color}` }}>
                <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: `${g.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem' }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '0.875rem', color: g.color }}>{g.grades.split('–')[0].replace('Grades ', '')}</span>
                </div>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ink-400)', marginBottom: '0.375rem' }}>{g.grades}</p>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--navy-700)', marginBottom: '0.75rem', fontFamily: 'var(--font-display)' }}>{g.label}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--ink-500)', lineHeight: 1.7 }}>{g.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Programs ─── */}
      <section id="programs" className="section" style={{ background: 'var(--surface)' }}>
        <div className="container">
          <div className="section-header reveal-fade-up">
            <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>School Programs</p>
            <h2 className="display-lg">Our School Training Programs</h2>
            <p className="body-md" style={{ marginTop: '0.75rem' }}>Engaging, hands-on drone programs designed to spark curiosity and build future-ready skills.</p>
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
                const badge = p.badge || (p.level === 'foundation' ? 'Beginner' : p.level === 'intermediate' ? 'Intermediate' : 'Advanced');

                return (
                  <article key={p.id} className={`reveal-fade-up reveal-delay-${(i + 1) * 100}`} style={{ background: featured ? 'var(--navy-700)' : 'var(--white)', border: `1px solid ${featured ? 'var(--navy-600)' : 'var(--ink-100)'}`, borderRadius: 20, padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem', boxShadow: featured ? '0 20px 60px rgba(30,53,128,0.2)' : '0 2px 12px rgba(0,0,0,0.04)', transform: featured ? 'scale(1.02)' : 'none', transition: 'box-shadow 0.2s' }}>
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

      {/* ─── Why School Drone Programs ─── */}
      <section style={{ padding: '5rem 0', background: 'var(--white)' }}>
        <div className="container">
          <div className="section-header reveal-fade-up">
            <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>Why Choose Us</p>
            <h2 className="display-lg">Why Schools Trust Prabhu Drone</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            {FEATURES.map((f, i) => (
              <div key={f.title} className={`card reveal-fade-up reveal-delay-${(i + 1) * 100}`} style={{ padding: '2rem' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--cyan-50)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem', color: 'var(--navy-700)' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={f.iconD} /></svg>
                </div>
                <h3 style={{ fontSize: '1.0625rem', fontWeight: 700, color: 'var(--navy-700)', marginBottom: '0.5rem', fontFamily: 'var(--font-display)' }}>{f.title}</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--ink-500)', lineHeight: 1.7 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── How It Works ─── */}
      <section style={{ padding: '5rem 0', background: 'var(--surface)' }}>
        <div className="container">
          <div className="section-header reveal-fade-up">
            <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>How It Works</p>
            <h2 className="display-lg">Getting Started is Easy</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem', maxWidth: '900px', margin: '0 auto' }}>
            {[
              { step: '01', title: 'Contact Us', desc: 'Reach out via our enquiry form or give us a call to discuss your school\'s requirements.' },
              { step: '02', title: 'Customized Plan', desc: 'We create a tailored training plan matching your curriculum, grade levels, and budget.' },
              { step: '03', title: 'On-Site Training', desc: 'Our certified trainers visit your school with all equipment and conduct the program.' },
              { step: '04', title: 'Certification', desc: 'Students receive certificates, and your school gets a drone lab setup consultation.' },
            ].map((s, i) => (
              <div key={s.step} className={`reveal-fade-up reveal-delay-${(i + 1) * 100}`} style={{ textAlign: 'center', position: 'relative' }}>
                <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'var(--navy-700)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', color: 'white', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1rem' }}>
                  {s.step}
                </div>
                <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--navy-700)', fontSize: '1.0625rem', marginBottom: '0.5rem' }}>{s.title}</h4>
                <p style={{ fontSize: '0.875rem', color: 'var(--ink-500)', lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="section reveal-fade-up" style={{ background: 'linear-gradient(135deg, #164e63, #0891b2)', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: 600 }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, color: 'white', marginBottom: '1rem' }}>Bring Drone Education to Your School</h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '2rem' }}>We partner with schools across India to introduce cutting-edge drone technology training. Get in touch today!</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact"><button className="btn btn-accent btn-lg">Contact Us →</button></Link>
            <Link to="/training"><button className="btn btn-outline-white btn-lg">Certificate Programs</button></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
