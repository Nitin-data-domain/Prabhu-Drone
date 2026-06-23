import React, { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function useVisible(threshold = 0.1) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

const PROGRAMS = [
  {
    id: '7-day',
    badge: 'Foundation',
    title: '7-Day Certificate Program',
    duration: '7 Days',
    hours: '56 Contact Hours',
    price: '8,500',
    tagline: 'The fastest entry point into professional drone operation.',
    description: 'An intensive week-long immersion designed to take a complete beginner to a confident, safety-aware drone operator. The program covers UAV theory, regulatory frameworks, practical field sessions, and pre-flight inspection protocols.',
    forWho: ['Beginners with no drone experience', 'Students exploring UAV as a career field', 'Professionals seeking foundational drone knowledge'],
    highlights: [
      'UAV anatomy and component systems',
      'Aerodynamics and flight physics fundamentals',
      'Indian drone regulations and airspace rules overview',
      'Safe flight zone identification',
      'Hands-on field flying (simulator + outdoor)',
      'Pre-flight checklist and maintenance basics',
    ],
    href: '/programs/7-day',
  },
  {
    id: '15-day',
    badge: 'Professional',
    title: '15-Day Certificate Program',
    duration: '15 Days',
    hours: '120 Contact Hours',
    price: '18,000',
    tagline: 'The definitive professional pilot certification.',
    description: 'A comprehensive program covering advanced flight techniques, photogrammetry, GCS software, precision agriculture, and infrastructure inspection workflows. Designed for those seeking immediate employment in the drone industry.',
    forWho: ['7-Day certificate holders', 'Working professionals seeking a career switch', 'Agri-tech and survey firm employees'],
    highlights: [
      'Advanced autonomous and manual flight modes',
      'Aerial photogrammetry and 3D mapping',
      'Ground Control Station (GCS) software',
      'Precision agriculture workflows',
      'Payload and sensor management',
      'Mission planning and regulatory compliance',
      'Certification exam preparation',
    ],
    href: '/programs/15-day',
    featured: true,
  },
  {
    id: 'diploma',
    badge: 'Advanced',
    title: 'Diploma in UAV Engineering',
    duration: '6 Months',
    hours: '600+ Contact Hours',
    price: '65,000',
    tagline: 'India\'s most rigorous UAV engineering education.',
    description: 'A full-spectrum engineering diploma covering UAV hardware design, avionics, embedded systems, computer vision, AI navigation, and a structured capstone project. Graduates are equipped for engineering and R&D roles in the aerospace and defence sectors.',
    forWho: ['Engineering students (B.E./B.Tech)', 'Professionals targeting R&D and design roles', 'Entrepreneurs building drone products'],
    highlights: [
      'Custom UAV hardware design and fabrication',
      'Flight controller architecture and PID tuning',
      'Embedded systems and onboard computing',
      'Computer vision and AI-assisted navigation',
      'Airspace regulation and compliance',
      'Technical documentation standards',
      'Mentored capstone project',
      'Internship placement assistance',
    ],
    href: '/programs/diploma',
  },
];

function ProgramCard({ prog, index, visible }) {
  return (
    <article
      className={`card ${visible ? 'animate-fade-up' : ''}`}
      style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 0, overflow: 'hidden', animationDelay: `${index * 120}ms`, opacity: visible ? undefined : 0 }}
    >
      {/* Left accent panel */}
      <div style={{
        background: prog.featured ? 'var(--color-navy-700)' : 'var(--color-surface)',
        padding: '2.5rem 2rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        borderRight: '1px solid var(--color-ink-100)',
      }}>
        <span style={{
          fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase',
          fontFamily: 'var(--font-mono)',
          padding: '0.25rem 0.75rem', borderRadius: 100, display: 'inline-block',
          background: prog.featured ? 'rgba(0,174,239,0.15)' : 'var(--color-cyan-50)',
          color: prog.featured ? 'var(--color-cyan-300)' : 'var(--color-cyan-600)',
          border: `1px solid ${prog.featured ? 'rgba(0,174,239,0.3)' : 'var(--color-cyan-100)'}`,
        }}>{prog.badge}</span>

        <div>
          <p style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', letterSpacing: '0.1em', textTransform: 'uppercase', color: prog.featured ? 'rgba(255,255,255,0.4)' : 'var(--color-ink-400)', marginBottom: 6 }}>Duration</p>
          <p style={{ fontSize: '1.25rem', fontWeight: 800, color: prog.featured ? 'white' : 'var(--color-navy-700)', fontFamily: 'var(--font-display)' }}>{prog.duration}</p>
          <p style={{ fontSize: '0.8rem', color: prog.featured ? 'rgba(255,255,255,0.5)' : 'var(--color-ink-400)', fontFamily: 'var(--font-mono)', marginTop: 2 }}>{prog.hours}</p>
        </div>

        <div style={{ marginTop: 'auto' }}>
          <p style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', letterSpacing: '0.1em', textTransform: 'uppercase', color: prog.featured ? 'rgba(255,255,255,0.4)' : 'var(--color-ink-400)', marginBottom: 4 }}>Starting From</p>
          <p style={{ fontSize: '1.75rem', fontWeight: 800, color: prog.featured ? 'var(--color-cyan-300)' : 'var(--color-navy-700)', fontFamily: 'var(--font-display)', lineHeight: 1 }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 500, color: prog.featured ? 'rgba(255,255,255,0.4)' : 'var(--color-ink-400)', marginRight: 3 }}>INR</span>
            {prog.price}
          </p>
        </div>

        {prog.featured && (
          <span style={{
            fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)',
            padding: '0.2rem 0.6rem', borderRadius: 4, background: 'var(--color-cyan-500)', color: 'white', display: 'inline-block', marginTop: 4,
          }}>Most Popular</span>
        )}
      </div>

      {/* Right content */}
      <div style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--color-navy-700)', fontFamily: 'var(--font-display)', marginBottom: '0.5rem' }}>{prog.title}</h2>
          <p style={{ fontSize: '0.9375rem', color: 'var(--color-ink-400)', fontStyle: 'italic' }}>{prog.tagline}</p>
        </div>
        <p style={{ fontSize: '0.9375rem', color: 'var(--color-ink-500)', lineHeight: 1.75 }}>{prog.description}</p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          <div>
            <p style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-ink-400)', marginBottom: '0.6rem' }}>Who It Is For</p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem', listStyle: 'none' }}>
              {prog.forWho.map(w => (
                <li key={w} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--color-ink-500)', alignItems: 'flex-start' }}>
                  <span style={{ color: 'var(--color-cyan-500)', fontWeight: 700, flexShrink: 0, marginTop: 2 }}>&#10003;</span>
                  {w}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-ink-400)', marginBottom: '0.6rem' }}>Curriculum Highlights</p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem', listStyle: 'none' }}>
              {prog.highlights.slice(0, 5).map(h => (
                <li key={h} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--color-ink-500)', alignItems: 'flex-start' }}>
                  <span style={{ color: 'var(--color-navy-700)', flexShrink: 0, marginTop: 2 }}>&#8594;</span>
                  {h}
                </li>
              ))}
              {prog.highlights.length > 5 && <li style={{ fontSize: '0.8rem', color: 'var(--color-ink-400)', fontFamily: 'var(--font-mono)' }}>+{prog.highlights.length - 5} more topics</li>}
            </ul>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', marginTop: 'auto', paddingTop: '0.5rem' }}>
          <Link to="/admissions#apply"><button className="btn-navy">Apply Now</button></Link>
          <Link to="/admissions"><button className="btn-outline">Request Brochure</button></Link>
        </div>
      </div>
    </article>
  );
}

export default function ProgramsPage() {
  const [ref, visible] = useVisible(0.05);

  return (
    <main style={{ paddingTop: 68 }}>
      {/* Page header */}
      <div style={{ background: 'var(--color-surface)', borderBottom: '1px solid var(--color-ink-100)', padding: '4rem 0 3rem' }}>
        <div className="container-xl" style={{ maxWidth: 700 }}>
          <p className="eyebrow animate-fade-up" style={{ marginBottom: '0.75rem' }}>Programs</p>
          <h1 className="display-xl animate-fade-up delay-100" style={{ marginBottom: '1rem' }}>
            Training Programs
          </h1>
          <p className="body-lg animate-fade-up delay-200">
            Three structured programs covering every stage of UAV education — from a
            7-day foundation track to a 6-month engineering diploma.
          </p>
        </div>
      </div>

      {/* Program list */}
      <section ref={ref} style={{ padding: '5rem 0' }}>
        <div className="container-xl" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {PROGRAMS.map((prog, i) => (
            <ProgramCard key={prog.id} prog={prog} index={i} visible={visible} />
          ))}
        </div>
      </section>

      {/* Comparison table */}
      <section style={{ padding: '4rem 0 6rem', background: 'var(--color-surface)' }}>
        <div className="container-xl">
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <h2 className="display-lg">Program Comparison</h2>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', background: 'white', borderRadius: 16, overflow: 'hidden', border: '1px solid var(--color-ink-100)' }}>
              <thead>
                <tr style={{ background: 'var(--color-navy-700)', color: 'white' }}>
                  {['Feature', '7-Day Certificate', '15-Day Certificate', 'Diploma'].map(h => (
                    <th key={h} style={{ padding: '1rem 1.25rem', textAlign: 'left', fontSize: '0.8125rem', fontWeight: 600, fontFamily: 'var(--font-display)', letterSpacing: '0.02em' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ['Duration', '7 Days', '15 Days', '6 Months'],
                  ['Contact Hours', '56 hrs', '120 hrs', '600+ hrs'],
                  ['Price (INR)', '8,500', '18,000', '65,000'],
                  ['Hands-On Flying', 'Yes', 'Yes', 'Yes'],
                  ['Autonomous Flight', 'No', 'Yes', 'Yes'],
                  ['Photogrammetry', 'No', 'Yes', 'Yes'],
                  ['Hardware Design', 'No', 'No', 'Yes'],
                  ['Capstone Project', 'No', 'No', 'Yes'],
                  ['Placement Support', 'No', 'Yes', 'Yes'],
                ].map((row, ri) => (
                  <tr key={row[0]} style={{ borderTop: '1px solid var(--color-ink-100)', background: ri % 2 === 0 ? 'white' : 'var(--color-surface)' }}>
                    {row.map((cell, ci) => (
                      <td key={ci} style={{ padding: '0.875rem 1.25rem', fontSize: '0.9rem', color: ci === 0 ? 'var(--color-ink-700)' : 'var(--color-ink-500)', fontWeight: ci === 0 ? 600 : 400 }}>
                        {cell === 'Yes' ? <span style={{ color: 'var(--color-cyan-500)', fontWeight: 700 }}>Yes</span> : cell === 'No' ? <span style={{ color: 'var(--color-ink-300)' }}>—</span> : cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}
