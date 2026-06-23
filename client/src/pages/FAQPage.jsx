import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const navH = 72;

const FAQS = [
  { cat: 'Training', q: 'What drone training programs do you offer?', a: 'We offer a 7-Day Foundation Certificate, 15-Day Professional Certificate, and a 6-Month Diploma in UAV Engineering — catering to beginners, professionals, and engineers.' },
  { cat: 'Training', q: 'Is the training hands-on or theory-based?', a: 'Our training is 100% hands-on. Students build, program, and fly drones from day one. All theory is supplemented with practical lab sessions.' },
  { cat: 'Labs', q: 'Do you set up drone labs for educational institutions?', a: 'Yes! We design and deploy complete drone laboratories for schools, colleges, and research institutions including all equipment, training, and support.' },
  { cat: 'Labs', q: 'How long does drone lab installation take?', a: 'A standard lab installation typically takes 2–4 weeks depending on the size. We handle design, procurement, installation, and initial training.' },
  { cat: 'Products', q: 'What drone platforms do you provide?', a: 'We offer FPV drone systems, surveillance UAV platforms, educational drone kits, and all supporting components and avionics.' },
  { cat: 'Products', q: 'Can you build custom drones for specific use cases?', a: 'Yes. We offer custom UAV development for specific payload, endurance, or application requirements. Contact us with your specifications.' },
  { cat: 'General', q: 'Where are you located?', a: 'We are based in Atrara, Hapur-Meerut, 245206, India. We serve clients across India with on-site lab setup and remote training support.' },
  { cat: 'General', q: 'Is placement assistance available?', a: 'Yes, placement assistance is provided for 15-Day and Diploma program graduates through our industry network in agri-tech, survey, and defence sectors.' },
];

const CATS = ['All', 'Training', 'Labs', 'Products', 'General'];

function FAQItem({ q, a, cat }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: '1px solid var(--ink-100)' }}>
      <button onClick={() => setOpen(!open)} style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '1.375rem 0', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', gap: '1rem' }}>
        <span style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--ink-900)', lineHeight: 1.5 }}>{q}</span>
        <span style={{ flexShrink: 0, width: 28, height: 28, borderRadius: '50%', border: `1.5px solid ${open ? 'var(--navy-700)' : 'var(--ink-200)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', color: open ? 'var(--navy-700)' : 'var(--ink-400)', transition: 'all 0.2s', transform: open ? 'rotate(45deg)' : 'none' }}>+</span>
      </button>
      {open && <p style={{ fontSize: '0.9375rem', color: 'var(--ink-500)', lineHeight: 1.75, paddingBottom: '1.375rem' }}>{a}</p>}
    </div>
  );
}

export default function FAQPage() {
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? FAQS : FAQS.filter(f => f.cat === filter);

  return (
    <main style={{ paddingTop: navH }}>
      <section style={{ background: 'linear-gradient(135deg,var(--navy-950),var(--navy-700))', padding: '5rem 0 4rem' }}>
        <div className="container reveal-fade-up">
          <div className="breadcrumb" style={{ marginBottom: '1.5rem' }}>
            <Link to="/" style={{ color: 'rgba(255,255,255,0.5)' }}>Home</Link>
            <span className="sep" style={{ color: 'rgba(255,255,255,0.25)' }}>/</span>
            <span style={{ color: 'rgba(255,255,255,0.8)' }}>FAQ</span>
          </div>
          <p className="eyebrow" style={{ color: 'var(--cyan-400)', marginBottom: '0.875rem' }}>Help Center</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 800, color: 'white', letterSpacing: '-0.035em' }}>Frequently Asked Questions</h1>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--white)' }}>
        <div className="container" style={{ maxWidth: 820, margin: '0 auto' }}>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2.5rem' }} className="reveal-fade-up">
            {CATS.map(c => (
              <button key={c} className={`btn btn-sm ${filter === c ? 'btn-primary' : 'btn-outline'}`} onClick={() => setFilter(c)}>{c}</button>
            ))}
          </div>
          <div className="reveal-fade-up reveal-delay-100">
            {filtered.map(f => <FAQItem key={f.q} q={f.q} a={f.a} cat={f.cat} />)}
          </div>
          <div style={{ textAlign: 'center', marginTop: '3rem', padding: '2rem', background: 'var(--surface)', borderRadius: 16, border: '1px solid var(--ink-100)' }} className="reveal-fade-up reveal-delay-200">
            <p style={{ fontWeight: 600, color: 'var(--navy-700)', marginBottom: '0.5rem', fontFamily: 'var(--font-display)' }}>Still have questions?</p>
            <p style={{ color: 'var(--ink-500)', marginBottom: '1.25rem', fontSize: '0.9rem' }}>Our team is happy to help. Reach out directly.</p>
            <Link to="/contact"><button className="btn btn-primary">Contact Us</button></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
