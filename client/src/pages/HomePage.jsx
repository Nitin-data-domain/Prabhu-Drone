import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { getStoredBlogs } from '../utils/blogStorage';
import { getActiveHeroSlides, resetHeroSlides } from '../utils/heroStorage';


/* ─── Full-Width Hero Slider (Shiprocket-style) ─── */
function HeroSlider() {
  const [slides, setSlides] = useState([]);
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef(null);
  const progressRef = useRef(null);
  const DURATION = 8000; // 8 seconds per slide

  useEffect(() => {
    const loaded = getActiveHeroSlides();
    if (!loaded.length) {
      resetHeroSlides();
      setSlides(getActiveHeroSlides());
    } else {
      setSlides(loaded);
    }
  }, []);

  const count = slides.length;

  const goTo = useCallback((idx) => {
    if (animating || count < 2 || idx === current) return;
    setAnimating(true);
    setProgress(0);
    setTimeout(() => {
      setCurrent(idx);
      setAnimating(false);
    }, 700);
  }, [animating, count, current]);

  const next = useCallback(() => {
    if (count < 2) return;
    goTo((current + 1) % count);
  }, [current, count, goTo]);

  const prev = useCallback(() => {
    if (count < 2) return;
    goTo((current - 1 + count) % count);
  }, [current, count, goTo]);

  // Auto-advance + progress bar
  useEffect(() => {
    if (count < 2) return;
    const step = 50; // update every 50ms
    let elapsed = 0;
    progressRef.current = setInterval(() => {
      elapsed += step;
      setProgress(Math.min(elapsed / DURATION, 1));
      if (elapsed >= DURATION) {
        elapsed = 0;
        setProgress(0);
        next();
      }
    }, step);
    return () => clearInterval(progressRef.current);
  }, [next, count, current]);

  // Reset progress when manually changing
  useEffect(() => {
    setProgress(0);
  }, [current]);

  if (!slides.length) return null;

  const slide = slides[current];
  const nextIdx = (current + 1) % count;

  return (
    <section className="hero-slider" style={{
      position: 'relative',
      overflow: 'hidden',
      minHeight: '85vh',
      background: '#fafbff',
    }}>
      {/* Light gradient backdrop */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '40%',
        background: 'linear-gradient(90deg, rgba(0,180,216,0.06) 0%, rgba(99,102,241,0.05) 35%, rgba(236,72,153,0.04) 65%, rgba(251,191,36,0.05) 100%)',
        zIndex: 0,
      }} />
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '4px',
        background: 'linear-gradient(90deg, #00b4d8 0%, #6366f1 33%, #ec4899 66%, #fbbf24 100%)',
        opacity: 0.5, zIndex: 5,
      }} />

      {/* Slide Content */}
      <div className="container" style={{ position: 'relative', zIndex: 2, height: '100%', minHeight: '85vh', display: 'flex', alignItems: 'center' }}>
        <div className="hero-slider-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '3rem',
          alignItems: 'center',
          width: '100%',
          padding: '4rem 0 5rem',
        }}>
          {/* LEFT: Text content */}
          <div
            key={`text-${current}`}
            className="hero-slide-text-enter"
            style={{ maxWidth: 560 }}
          >
            <h1 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 4.5vw, 3.25rem)',
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: '-0.03em',
              color: 'var(--navy-900)',
              marginBottom: '1.5rem',
            }}>
              {slide.title}
            </h1>
            <p style={{
              fontSize: '1.0625rem',
              color: 'var(--ink-600)',
              lineHeight: 1.75,
              marginBottom: '2.5rem',
              maxWidth: 480,
            }}>
              {slide.subtitle}
            </p>
            <Link to={slide.cta_link || '/drone-labs'}>
              <button className="btn btn-accent btn-lg" style={{
                padding: '0.875rem 2.25rem',
                fontSize: '1rem',
                fontWeight: 700,
                borderRadius: '100px',
              }}>
                {slide.cta_text || 'Explore Solutions'}
              </button>
            </Link>
          </div>

          {/* RIGHT: Image with clockwise circle-reveal */}
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            {/* Next image underneath (revealed by wipe) */}
            {count > 1 && (
              <div style={{
                position: 'absolute', inset: 0, display: 'flex', justifyContent: 'center', alignItems: 'center',
              }}>
                <img
                  src={slides[nextIdx].image}
                  alt=""
                  style={{
                    maxHeight: '480px', maxWidth: '100%', objectFit: 'contain',
                    filter: 'blur(1px)', opacity: 0.4,
                  }}
                />
              </div>
            )}
            {/* Current image with clockwise reveal animation */}
            <div
              key={`img-${current}`}
              className="hero-img-clockwise-in"
              style={{ position: 'relative', zIndex: 1 }}
            >
              <img
                src={slide.image}
                alt={slide.title}
                style={{
                  maxHeight: '480px',
                  maxWidth: '100%',
                  objectFit: 'contain',
                  display: 'block',
                  filter: 'drop-shadow(0 20px 40px rgba(8,15,43,0.12))',
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Controls */}
      <div style={{
        position: 'absolute', bottom: '2rem', left: 0, right: 0, zIndex: 4,
        display: 'flex', justifyContent: 'center',
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: '1.5rem',
        }}>
          {/* Prev */}
          <button
            onClick={prev}
            aria-label="Previous slide"
            style={{
              width: 40, height: 40, borderRadius: '50%',
              border: '1.5px solid var(--ink-200)', background: 'white',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', transition: 'all 0.2s',
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--cyan-500)'; e.currentTarget.style.background = 'var(--cyan-50)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--ink-200)'; e.currentTarget.style.background = 'white'; }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--navy-700)" strokeWidth="2.5" strokeLinecap="round"><path d="M15 18l-6-6 6-6" /></svg>
          </button>

          {/* Dash progress indicators */}
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                style={{
                  width: 40, height: 4, borderRadius: 100, border: 'none',
                  background: 'var(--ink-200)', cursor: 'pointer',
                  position: 'relative', overflow: 'hidden', padding: 0,
                }}
              >
                <div style={{
                  position: 'absolute', top: 0, left: 0, bottom: 0,
                  borderRadius: 100,
                  background: i === current
                    ? 'linear-gradient(90deg, var(--cyan-500), var(--navy-600))'
                    : i < current ? 'var(--navy-600)' : 'transparent',
                  width: i === current ? `${progress * 100}%` : (i < current ? '100%' : '0%'),
                  transition: i === current ? 'none' : 'width 0.3s ease',
                }} />
              </button>
            ))}
          </div>

          {/* Next */}
          <button
            onClick={next}
            aria-label="Next slide"
            style={{
              width: 40, height: 40, borderRadius: '50%',
              border: '1.5px solid var(--ink-200)', background: 'white',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', transition: 'all 0.2s',
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--cyan-500)'; e.currentTarget.style.background = 'var(--cyan-50)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--ink-200)'; e.currentTarget.style.background = 'white'; }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--navy-700)" strokeWidth="2.5" strokeLinecap="round"><path d="M9 18l6-6-6-6" /></svg>
          </button>
        </div>
      </div>

      {/* Animation keyframes */}
      <style>{`
        /* Text slide-in from left */
        .hero-slide-text-enter {
          animation: heroTextIn 0.65s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @keyframes heroTextIn {
          from {
            opacity: 0;
            transform: translateX(-40px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        /* Image clockwise circle-reveal-in */
        .hero-img-clockwise-in {
          animation: heroClockwiseIn 0.8s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @keyframes heroClockwiseIn {
          0% {
            clip-path: polygon(50% 50%, 50% 0%, 50% 0%, 50% 0%, 50% 0%, 50% 0%, 50% 0%, 50% 0%, 50% 0%);
            opacity: 0.5;
          }
          100% {
            clip-path: polygon(50% 50%, 50% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 0%, 50% 0%, 50% 0%, 50% 0%);
            opacity: 1;
          }
        }

        /* Responsive */
        @media (max-width: 900px) {
          .hero-slider-grid {
            grid-template-columns: 1fr !important;
            text-align: center;
            padding: 2rem 0 4rem !important;
          }
          .hero-slider-grid img {
            max-height: 280px !important;
          }
        }
      `}</style>
    </section>
  );
}

function useVisible(threshold = 0.12) {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setV(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, v];
}

const STATS = [
  { value: '500', unit: '+', label: 'Students Trained' },
  { value: '50', unit: '+', label: 'Drone Labs Deployed' },
  { value: '100', unit: '%', label: 'Hands-On Training' },
  { value: '6', unit: '+', label: 'Years of Excellence' },
];

function SvcIcon({ d, size=32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {Array.isArray(d) ? d.map((p,i)=><path key={i} d={p}/>) : <path d={d}/>}
    </svg>
  );
}

const SERVICES = [
  {
    iconD: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
    title: 'Drone Lab Setup',
    desc: 'Complete drone laboratory ecosystems designed to enable hands-on learning, prototyping, and UAV innovation for educational institutions.',
    href: '/drone-labs',
    color: 'var(--cyan-500)',
  },
  {
    iconD: ['M12 2L2 7l10 5 10-5-10-5z','M2 17l10 5 10-5','M2 12l10 5 10-5'],
    title: 'Drone Platforms',
    desc: 'High-performance drones engineered for industrial, defence, and research applications — FPV, surveillance, and educational kits.',
    href: '/drones',
    color: 'var(--navy-700)',
  },
  {
    iconD: 'M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18',
    title: 'UAV Testing Solutions',
    desc: 'Precision-engineered testing equipment for validating UAV propulsion, avionics, and flight performance in labs.',
    href: '/uav-testing',
    color: 'var(--cyan-500)',
  },
  {
    iconD: 'M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z',
    title: 'UAV Training Programs',
    desc: 'Industry-oriented programs equipping students and professionals with practical expertise in drone technology.',
    href: '/training',
    color: 'var(--navy-700)',
  },
  {
    iconD: 'M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z',
    title: 'Additive Manufacturing',
    desc: 'FDM 3D printers and materials supporting rapid prototyping and engineering development for drone components.',
    href: '/drones#components',
    color: 'var(--cyan-500)',
  },
  {
    iconD: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065zM15 12a3 3 0 11-6 0 3 3 0 016 0z',
    title: 'Peripherals & Accessories',
    desc: 'Essential drone components, avionics, and accessories that enhance performance, integration, and operational capability.',
    href: '/drones#components',
    color: 'var(--navy-700)',
  },
];

const WHY = [
  { title: 'Aerospace-Grade Engineering', body: 'Every solution is built to aerospace standards ensuring reliability and performance in real-world UAV operations.' },
  { title: 'End-to-End Capabilities', body: 'From lab design to pilot training, we provide complete UAV ecosystem solutions under one roof.' },
  { title: 'Innovation-Driven Development', body: 'Continuously evolving our products with the latest advancements in UAV and propulsion technology.' },
  { title: 'Industry & Research Integration', body: 'Bridging academia and industry through collaborative R&D and practical training methodologies.' },
  { title: 'Future-Ready Technology', body: 'Our platforms are built to evolve with drone regulations, autonomy tech, and AI-integration trends.' },
  { title: 'Rapid Prototyping Capability', body: 'In-house additive manufacturing enables quick iteration for drone component design and validation.' },
];


function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: '1px solid var(--ink-100)' }}>
      <button onClick={() => setOpen(!open)} style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '1.375rem 0', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', gap: '1rem' }} aria-expanded={open}>
        <span style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--ink-900)', lineHeight: 1.5 }}>{q}</span>
        <span style={{ flexShrink: 0, width: 28, height: 28, borderRadius: '50%', border: `1.5px solid ${open ? 'var(--navy-700)' : 'var(--ink-200)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', color: open ? 'var(--navy-700)' : 'var(--ink-400)', transition: 'all 0.2s', transform: open ? 'rotate(45deg)' : 'none' }}>+</span>
      </button>
      {open && <p className="animate-fade-in" style={{ fontSize: '0.9375rem', color: 'var(--ink-500)', lineHeight: 1.75, paddingBottom: '1.375rem' }}>{a}</p>}
    </div>
  );
}

const FAQS = [
  { q: 'What drone training programs do you offer?', a: 'We offer 7-Day Foundation Certificate, 15-Day Professional Certificate, and a 6-Month Diploma in UAV Engineering — catering to beginners, professionals, and engineers.' },
  { q: 'Do you set up drone labs for educational institutions?', a: 'Yes! We design and deploy complete drone laboratories for schools, colleges, and research institutions including all equipment, training, and support.' },
  { q: 'What drone platforms do you provide?', a: 'We offer FPV drone systems, surveillance UAV platforms, educational drone kits, and all supporting components and avionics.' },
  { q: 'Is placement assistance available?', a: 'Yes, placement assistance is provided for our 15-Day and Diploma program graduates through our industry network in agri-tech, survey, and defence sectors.' },
];

function InteractiveEcosystem() {
  const tabs = [
    {
      label: 'Services',
      heading: 'Turnkey UAV Services & Infrastructure',
      desc: 'Empowering institutions and enterprises with comprehensive, end-to-end drone solutions.',
      bg: 'linear-gradient(135deg, #f0fdfa 0%, #ccfbf1 100%)',
      cards: [
        { title: 'Drone Lab Setup', desc: 'Complete laboratory setup with diagnostic test benches and workbench systems for educational institutions.', href: '/drone-labs', img: '/drone-shots/lab-interior.png' },
        { title: 'UAV Consulting & R&D', desc: 'Expert consultancy for establishing custom UAV test procedures, prototyping systems, and regulatory setups.', href: '/about', img: '/drone-shots/students-drone.png' },
        { title: 'Custom Integration', desc: 'Custom payload, avionics integration, and software flashing tailored to specific enterprise requirements.', href: '/drone-labs#integration', img: '/drone-shots/campus-training.png' },
        { title: 'Maintenance & Support', desc: 'Full lifecycle support, including propulsion calibration, hardware debugging, and routine UAV health audits.', href: '/contact', img: '/drone-shots/drone-flying-5.png' },
      ]
    },
    {
      label: 'Products',
      heading: 'Precision-Engineered UAV Products',
      desc: 'Cutting-edge drone platforms, test equipment, and components built to aerospace standards.',
      bg: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
      cards: [
        { title: 'FPV Drone Systems', desc: 'Aerodynamic carbon fiber FPV drones featuring digital link integration and high-efficiency BLDC motors.', href: '/shop?cat=fpv', img: '/drone-shots/fpv-racing.png' },
        { title: 'Surveillance UAVs', desc: 'Long-endurance quadcopters and hexacopters equipped with dual-axis 4K gimbal cameras and encrypted link.', href: '/shop?cat=surveillance', img: '/drone-shots/surveillance-shot.png' },
        { title: 'Testing Equipment', desc: 'Professional propulsion testing stands, vibration analyzers, and laser prop balancers for R&D labs.', href: '/shop?cat=propulsion-test', img: '/drone-shots/drone-flying-1.png' },
        { title: 'Drone Components', desc: 'Premium grade brushless motors, 4-in-1 ESCs, flight controllers, and carbon fiber propeller blades.', href: '/shop?cat=components', img: '/drone-shots/hero-drone.png' },
      ]
    },
    {
      label: 'Training Programs',
      heading: 'Industry-Ready Academy & Training',
      desc: 'Rigorous hands-on programs bridging the gap between theory and actual drone pilot/engineering careers.',
      bg: 'linear-gradient(135deg, #f5f3ff 0%, #e0e7ff 100%)',
      cards: [
        { title: 'Foundation Program', desc: '7-day introductory program covering basics of aerodynamics, simulator training, and safe pilot maneuvers.', href: '/training', img: '/drone-shots/drone-flying-2.png' },
        { title: 'Professional Program', desc: '15-day certified program featuring advanced commercial mission planning, mapping, and crop monitoring.', href: '/training', img: '/drone-shots/agriculture-shot.png' },
        { title: 'UAV Engineering Diploma', desc: 'Comprehensive 6-month curriculum covering drone assembly, soldering, calibration, testing, and debugging.', href: '/training', img: '/drone-shots/drone-flying-3.png' },
        { title: 'Corporate Workshops', desc: 'Tailored on-site or off-site training sessions for enterprises deploying drones for industrial inspections.', href: '/contact', img: '/drone-shots/drone-flying-4.png' },
      ]
    }
  ];

  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef(null);
  const DURATION = 8000;
  const count = tabs.length;

  const goTo = useCallback((idx) => {
    setCurrent(idx);
    setProgress(0);
  }, []);

  const next = useCallback(() => goTo((current + 1) % count), [current, count, goTo]);
  const prev = useCallback(() => goTo((current - 1 + count) % count), [current, count, goTo]);

  useEffect(() => {
    const step = 50;
    let elapsed = 0;
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      elapsed += step;
      setProgress(Math.min(elapsed / DURATION, 1));
      if (elapsed >= DURATION) {
        elapsed = 0;
        setProgress(0);
        setCurrent(prev => (prev + 1) % count);
      }
    }, step);
    return () => clearInterval(timerRef.current);
  }, [current, count]);

  const tab = tabs[current];

  return (
    <section style={{ background: 'var(--surface)', borderBottom: '1px solid var(--ink-100)' }}>
      <div className="container" style={{ paddingTop: '6rem', paddingBottom: '4rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <p className="eyebrow" style={{ color: 'var(--cyan-600)', marginBottom: '0.75rem' }}>Our Ecosystem</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,3.5vw,2.75rem)', fontWeight: 800, color: 'var(--navy-900)', letterSpacing: '-0.025em', marginBottom: '1.25rem' }}>
            Why Choose Prabhu Drone?
          </h2>
          <p style={{ color: 'var(--ink-500)', fontSize: '1.0625rem', maxWidth: 600, margin: '0 auto' }}>
            We provide specialized drone services, cutting-edge products, and industry-oriented academy programs.
          </p>
        </div>

        {/* Tab Buttons */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          {tabs.map((t, i) => (
            <button key={t.label} onClick={() => goTo(i)} style={{
              padding: '0.5rem 1.5rem', borderRadius: '100px', border: '1.5px solid',
              borderColor: i === current ? 'var(--navy-700)' : 'var(--ink-200)',
              background: i === current ? 'var(--navy-700)' : 'transparent',
              color: i === current ? 'white' : 'var(--ink-600)',
              fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.875rem',
              cursor: 'pointer', transition: 'all 0.25s ease',
            }}>
              {t.label}
            </button>
          ))}
        </div>

        {/* Progress Bar */}
        <div style={{ maxWidth: '400px', margin: '0 auto 2.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          {tabs.map((_, i) => (
            <div key={i} style={{ flex: 1, height: '4px', borderRadius: '100px', background: 'var(--ink-200)', position: 'relative', overflow: 'hidden', cursor: 'pointer' }} onClick={() => goTo(i)}>
              <div style={{
                position: 'absolute', top: 0, left: 0, bottom: 0, borderRadius: '100px',
                background: i === current ? 'linear-gradient(90deg, var(--cyan-500), var(--navy-600))' : i < current ? 'var(--navy-600)' : 'transparent',
                width: i === current ? `${progress * 100}%` : (i < current ? '100%' : '0%'),
                transition: i === current ? 'none' : 'width 0.3s ease',
              }} />
            </div>
          ))}
        </div>
      </div>

      {/* Slide Content */}
      <div style={{ maxWidth: '1280px', marginLeft: 'auto', marginRight: 'auto', paddingBottom: '4rem' }}>
        <div key={current} className="eco-slide-enter" style={{
          background: tab.bg, borderRadius: '24px', padding: '3rem',
          boxShadow: '0 12px 48px rgba(8,15,43,0.1)', border: '1px solid rgba(8,15,43,0.06)',
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ position: 'absolute', inset: 0, borderRadius: '24px', backgroundImage: 'radial-gradient(rgba(8,15,43,0.04) 1px, transparent 0)', backgroundSize: '24px 24px', opacity: 0.4, pointerEvents: 'none' }} />
          <div style={{ position: 'relative', zIndex: 2, marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div style={{ background: 'rgba(8,15,43,0.05)', border: '1px solid rgba(8,15,43,0.1)', display: 'inline-flex', borderRadius: '100px', padding: '0.25rem 0.875rem', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--navy-700)', fontWeight: 700, marginBottom: '1rem' }}>
                {current + 1} / {count}
              </div>
              <h3 style={{ color: 'var(--navy-900)', fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem,3vw,2.25rem)', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '0.5rem', lineHeight: 1.2 }}>{tab.heading}</h3>
              <p style={{ color: 'var(--ink-700)', fontSize: '1rem', maxWidth: '640px', lineHeight: 1.6 }}>{tab.desc}</p>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button onClick={prev} aria-label="Previous" style={{ width: 40, height: 40, borderRadius: '50%', border: '1.5px solid var(--ink-200)', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--navy-700)" strokeWidth="2.5" strokeLinecap="round"><path d="M15 18l-6-6 6-6" /></svg>
              </button>
              <button onClick={next} aria-label="Next" style={{ width: 40, height: 40, borderRadius: '50%', border: '1.5px solid var(--ink-200)', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--navy-700)" strokeWidth="2.5" strokeLinecap="round"><path d="M9 18l6-6-6-6" /></svg>
              </button>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', position: 'relative', zIndex: 2 }} className="ecosystem-grid">
            {tab.cards.map((card) => (
              <Link to={card.href} key={card.title} style={{ background: 'var(--white)', borderRadius: '18px', padding: '1.5rem', display: 'flex', flexDirection: 'column', textDecoration: 'none', transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)', boxShadow: '0 8px 24px rgba(8,15,43,0.04)', border: '1px solid rgba(8,15,43,0.06)', cursor: 'pointer' }} className="ecosystem-card">
                <div style={{ height: '130px', background: 'var(--surface)', borderRadius: '12px', marginBottom: '1.25rem', overflow: 'hidden', border: '1px solid var(--ink-100)' }}>
                  <img src={card.img} alt={card.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }} className="card-image" />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem', gap: '0.5rem' }}>
                  <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--navy-900)', fontFamily: 'var(--font-display)', margin: 0, lineHeight: 1.3 }}>{card.title}</h4>
                  <span className="arrow-circle" style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--navy-700)', fontWeight: 'bold', fontSize: '0.9rem', transition: 'all 0.25s ease' }}>→</span>
                </div>
                <p style={{ fontSize: '0.8125rem', color: 'var(--ink-500)', lineHeight: 1.6, margin: '0 0 1.25rem 0', flexGrow: 1 }}>{card.desc}</p>
                <span className="explore-link" style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--cyan-600)', display: 'flex', alignItems: 'center', gap: '4px', marginTop: 'auto', transition: 'all 0.2s' }}>Learn More</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .eco-slide-enter { animation: ecoSlideIn 0.5s cubic-bezier(0.22,1,0.36,1) both; }
        @keyframes ecoSlideIn {
          from { opacity: 0; transform: translateY(20px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .ecosystem-card:hover { transform: translateY(-6px) !important; box-shadow: 0 20px 40px rgba(8,15,43,0.12) !important; border-color: var(--cyan-300) !important; }
        .ecosystem-card:hover .card-image { transform: scale(1.06); }
        .ecosystem-card:hover .arrow-circle { background: var(--cyan-600) !important; color: white !important; transform: translateX(3px); }
        .ecosystem-card:hover .explore-link { color: var(--navy-700) !important; }
        @media (max-width: 768px) { .ecosystem-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

function SolutionsPortfolio() {
  return (
    <section style={{ padding: '7rem 0', background: 'var(--white)', overflow: 'hidden' }}>
      <div className="container">
        {/* Header */}
        <div className="section-header reveal-fade-up" style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <p className="eyebrow" style={{ color: 'var(--cyan-600)', marginBottom: '0.75rem' }}>Solutions Portfolio</p>
          <h2 className="display-lg" style={{ marginBottom: '1.25rem', fontFamily: 'var(--font-display)', fontWeight: 800 }}>
            Our Advanced UAV & Solutions Portfolio
          </h2>
          <p className="body-md" style={{ maxWidth: '640px', margin: '0 auto' }}>
            We engineer indigenously developed drone hardware and data suites for survey mapping, precision agriculture, and aerospace training.
          </p>
        </div>

        {/* Portfolio Rows */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8rem' }}>

          {/* Row 1: Mapping (Text Left, Image Right) */}
          <div className="portfolio-row" style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '4rem', alignItems: 'center' }}>
            <div className="reveal-slide-left">
              <h3 style={{ fontSize: '2.25rem', fontWeight: 700, color: 'var(--navy-900)', fontFamily: 'var(--font-display)', marginBottom: '1.5rem', lineHeight: 1.2 }}>
                UAV Mapping & GIS
              </h3>
              <p style={{ fontSize: '1.0625rem', color: 'var(--ink-700)', lineHeight: 1.75, marginBottom: '1.75rem' }}>
                Delivering high-resolution mapping solutions across 19,000+ unique locations nationwide. Our mapping platforms feature indigenously calibrated sensor integration, providing automated photogrammetry, 3D terrain reconstruction, centimeter-level RTK positioning, and instant GIS exports.
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {['Centimeter-level accuracy using RTK/PPK GNSS receivers', 'Automated orthomosaic & DTM elevation generation', 'Full compatibility with QGIS, ArcGIS, Pix4D, and AutoCAD'].map(pt => (
                  <li key={pt} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', fontSize: '0.9375rem', color: 'var(--ink-600)' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--cyan-600)" strokeWidth="2.5" style={{ flexShrink: 0, marginTop: '2px' }}>
                      <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {pt}
                  </li>
                ))}
              </ul>
              <Link to="/drone-labs"><button className="btn btn-primary">Explore Mapping Solutions</button></Link>
            </div>

            {/* Visual 1 (Right) */}
            <div className="portfolio-visual-container reveal-slide-right" style={{ position: 'relative', height: '340px', background: '#fafafa', border: '1px solid var(--ink-100)', borderRadius: '20px', overflow: 'hidden' }}>
              <div className="grid-bg" />
              {/* Central Card */}
              <div className="central-card" style={{
                position: 'absolute',
                top: '25%',
                right: '10%',
                width: '200px',
                background: '#ffffff',
                border: '1.5px solid var(--ink-100)',
                borderRadius: '12px',
                padding: '1.25rem',
                boxShadow: '0 12px 32px rgba(0,0,0,0.06)',
                zIndex: 2
              }}>
                <p style={{ fontSize: '0.6875rem', fontWeight: 700, color: 'var(--cyan-600)', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Data Resolution</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {[
                    { label: 'GSD Resolution', val: '1.2 cm/px' },
                    { label: 'RTK Accuracy', val: '± 2.0 cm' },
                    { label: 'Cloud Processing', val: 'Instant' }
                  ].map((x, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', justifyBetween: 'space-between', borderBottom: i < 2 ? '1px solid #f1f5f9' : 'none', paddingBottom: i < 2 ? '0.375rem' : 0 }}>
                      <span style={{ fontSize: '0.75rem', color: 'var(--ink-500)' }}>{x.label}</span>
                      <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--navy-900)' }}>{x.val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Browse integrations Card */}
              <div className="sub-card-left" style={{
                position: 'absolute',
                top: '30%',
                left: '28%',
                width: '150px',
                background: '#ffffff',
                border: '1px solid var(--ink-100)',
                borderRadius: '8px',
                padding: '0.75rem',
                boxShadow: '0 8px 24px rgba(0,0,0,0.04)',
                zIndex: 1
              }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 650, color: 'var(--navy-700)' }}>Compatible GIS</span>
                <div style={{ display: 'flex', gap: '4px', marginTop: '0.5rem' }}>
                  <span className="dot-active" />
                  <span style={{ fontSize: '0.65rem', color: 'var(--ink-400)' }}>Fully Configured</span>
                </div>
              </div>

              {/* Floating Badges */}
              {/* QGIS */}
              <div className="floating-badge badge-1" style={{ position: 'absolute', top: '12%', left: '15%', width: '48px', height: '48px', borderRadius: '50%', background: '#fff', boxShadow: '0 8px 24px rgba(0,0,0,0.06)', border: '1px solid var(--ink-100)', display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'float 5s ease-in-out infinite' }}>
                <span style={{ fontWeight: 800, color: '#3b82f6', fontSize: '0.875rem' }}>QGIS</span>
              </div>
              {/* ArcGIS */}
              <div className="floating-badge badge-2" style={{ position: 'absolute', bottom: '15%', left: '10%', width: '52px', height: '52px', borderRadius: '50%', background: '#fff', boxShadow: '0 8px 24px rgba(0,0,0,0.06)', border: '1px solid var(--ink-100)', display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'float 6s ease-in-out infinite 1s' }}>
                <span style={{ fontWeight: 800, color: '#0ea5e9', fontSize: '0.8125rem' }}>ArcGIS</span>
              </div>
              {/* Pix4D */}
              <div className="floating-badge badge-3" style={{ position: 'absolute', bottom: '10%', left: '48%', width: '48px', height: '48px', borderRadius: '50%', background: '#fff', boxShadow: '0 8px 24px rgba(0,0,0,0.06)', border: '1px solid var(--ink-100)', display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'float 5.5s ease-in-out infinite 2s' }}>
                <span style={{ fontWeight: 800, color: '#f43f5e', fontSize: '0.875rem' }}>Pix4D</span>
              </div>

              {/* Base Station Box Graphic */}
              <div style={{ position: 'absolute', bottom: '12%', right: '12%', width: '80px', height: '65px', background: 'var(--navy-900)', borderRadius: '8px', border: '1.5px solid var(--cyan-500)', display: 'flex', flexDirection: 'column', padding: '6px', justifyContent: 'space-between', boxShadow: '0 8px 20px rgba(0,0,0,0.15)' }}>
                <div style={{ height: '3px', width: '20px', background: 'var(--cyan-400)', borderRadius: '2px' }} />
                <span style={{ fontSize: '0.55rem', color: '#94a3b8', fontFamily: 'var(--font-mono)' }}>RTK BASE</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span className="dot-pulse" style={{ background: '#22c55e' }} />
                  <span style={{ fontSize: '0.5rem', color: '#22c55e', fontWeight: 'bold' }}>LOCKED</span>
                </div>
              </div>
            </div>
          </div>

          {/* Row 2: Agriculture (Image Left, Text Right) */}
          <div className="portfolio-row" style={{ display: 'grid', gridTemplateColumns: '0.9fr 1.1fr', gap: '4rem', alignItems: 'center' }}>
            {/* Visual 2 (Left) */}
            <div className="portfolio-visual-container reveal-slide-left" style={{ position: 'relative', height: '340px', background: '#fafafa', border: '1px solid var(--ink-100)', borderRadius: '20px', overflow: 'hidden' }}>
              <div className="grid-bg" />
              
              {/* Drone Agribot central box */}
              <div className="central-card border-green" style={{
                position: 'absolute',
                top: '15%',
                left: '10%',
                width: '210px',
                background: '#ffffff',
                border: '1.5px solid #22c55e',
                borderRadius: '12px',
                padding: '1.25rem',
                boxShadow: '0 12px 32px rgba(34,197,94,0.06)',
                zIndex: 2
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--navy-900)' }}>Prabhu Agribot v2</span>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#22c55e' }}>Active</span>
                </div>
                <div style={{ width: '40px', height: '2px', background: '#22c55e', marginBottom: '0.5rem' }} />
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {['Autonomous Spraying', 'Variable Flow Rate', 'Collision Avoidance'].map(pt => (
                    <div key={pt} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span className="dot-green" />
                      <span style={{ fontSize: '0.6875rem', color: 'var(--ink-500)' }}>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating badges */}
              <div className="floating-badge" style={{ position: 'absolute', bottom: '15%', left: '15%', width: '60px', height: '60px', borderRadius: '50%', background: '#fff', boxShadow: '0 8px 24px rgba(0,0,0,0.06)', border: '1px solid var(--ink-100)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', animation: 'float 5.5s ease-in-out infinite 0.5s' }}>
                <span style={{ fontSize: '0.5rem', color: 'var(--ink-400)', textTransform: 'uppercase' }}>NDVI</span>
                <span style={{ fontSize: '0.8125rem', fontWeight: 800, color: '#10b981' }}>0.84</span>
              </div>

              <div className="floating-badge" style={{ position: 'absolute', top: '15%', right: '15%', width: '56px', height: '56px', borderRadius: '50%', background: '#fff', boxShadow: '0 8px 24px rgba(0,0,0,0.06)', border: '1px solid var(--ink-100)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', animation: 'float 6.5s ease-in-out infinite 1.5s' }}>
                <span style={{ fontSize: '0.5rem', color: 'var(--ink-400)', textTransform: 'uppercase' }}>FLOW</span>
                <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--cyan-600)' }}>3.2 L/m</span>
              </div>

              {/* Agribot Drone Graphics inside SVG */}
              <div style={{ position: 'absolute', bottom: '10%', right: '10%', width: '220px', height: '170px', zIndex: 1 }}>
                <svg viewBox="0 0 200 150" style={{ width: '100%', height: '100%' }}>
                  {/* Agricultural Drone representation */}
                  <g style={{ animation: 'float 4s ease-in-out infinite' }}>
                    {/* Motors and rotors */}
                    <circle cx="40" cy="50" r="8" fill="#475569" />
                    <line x1="20" y1="50" x2="60" y2="50" stroke="#94a3b8" strokeWidth="3" />
                    <line x1="20" y1="47" x2="60" y2="47" stroke="#1e293b" strokeWidth="1" />

                    <circle cx="160" cy="50" r="8" fill="#475569" />
                    <line x1="140" y1="50" x2="180" y2="50" stroke="#94a3b8" strokeWidth="3" />
                    <line x1="140" y1="47" x2="180" y2="47" stroke="#1e293b" strokeWidth="1" />

                    {/* Arms */}
                    <line x1="40" y1="50" x2="100" y2="80" stroke="#475569" strokeWidth="5" />
                    <line x1="160" y1="50" x2="100" y2="80" stroke="#475569" strokeWidth="5" />

                    {/* Central Tank */}
                    <rect x="80" y="65" width="40" height="35" rx="10" fill="#0284c7" />
                    <rect x="85" y="70" width="30" height="20" rx="5" fill="#38bdf8" opacity="0.6" />

                    {/* Landing Gear */}
                    <line x1="75" y1="95" x2="65" y2="120" stroke="#475569" strokeWidth="4" />
                    <line x1="125" y1="95" x2="135" y2="120" stroke="#475569" strokeWidth="4" />
                    <line x1="55" y1="120" x2="145" y2="120" stroke="#334155" strokeWidth="4" strokeLinecap="round" />

                    {/* Sprayers emitting droplets */}
                    <path d="M60 120 L 55 140 M60 120 L 65 140" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3,3" style={{ animation: 'dash-flow 1.5s linear infinite' }} />
                    <path d="M140 120 L 135 140 M140 120 L 145 140" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3,3" style={{ animation: 'dash-flow 1.5s linear infinite' }} />
                  </g>
                </svg>
              </div>
            </div>

            <div className="reveal-slide-right">
              <h3 style={{ fontSize: '2.25rem', fontWeight: 700, color: 'var(--navy-900)', fontFamily: 'var(--font-display)', marginBottom: '1.5rem', lineHeight: 1.2 }}>
                Precision Agriculture
              </h3>
              <p style={{ fontSize: '1.0625rem', color: 'var(--ink-700)', lineHeight: 1.75, marginBottom: '1.75rem' }}>
                Empowering the future of smart agriculture with automated UAV systems. Our agricultural platforms specialize in crop stress mapping, hyper-localized liquid fertilizer spraying, and real-time vegetative indexing. Maximize yield efficiency and reduce chemical usage by applying resources precisely where needed.
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {['High-capacity 10L spraying payload systems', 'Real-time multi-spectral sensor analytics (NDVI)', 'Smart terrain-following sensors for variable slope safety'].map(pt => (
                  <li key={pt} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', fontSize: '0.9375rem', color: 'var(--ink-600)' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--cyan-600)" strokeWidth="2.5" style={{ flexShrink: 0, marginTop: '2px' }}>
                      <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {pt}
                  </li>
                ))}
              </ul>
              <Link to="/drones"><button className="btn btn-primary">View Agri Drones</button></Link>
            </div>
          </div>

          {/* Row 3: Custom Lab (Text Left, Image Right) */}
          <div className="portfolio-row" style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '4rem', alignItems: 'center' }}>
            <div className="reveal-slide-left">
              <h3 style={{ fontSize: '2.25rem', fontWeight: 700, color: 'var(--navy-900)', fontFamily: 'var(--font-display)', marginBottom: '1.5rem', lineHeight: 1.2 }}>
                Advanced Lab Propulsion Rigs
              </h3>
              <p style={{ fontSize: '1.0625rem', color: 'var(--ink-700)', lineHeight: 1.75, marginBottom: '1.75rem' }}>
                Building India’s UAV testing and customization standard. We set up complete drone laboratories complete with aerospace-grade propulsion benches, mechanical thrust testers, vibration diagnostic platforms, and telemetry calibration cells.
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {['Dynamic thrust calibration testing systems up to 25kg', 'Integrated oscilloscope and power analysis nodes', 'Composite materials repair and FDM printing bays'].map(pt => (
                  <li key={pt} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', fontSize: '0.9375rem', color: 'var(--ink-600)' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--cyan-600)" strokeWidth="2.5" style={{ flexShrink: 0, marginTop: '2px' }}>
                      <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {pt}
                  </li>
                ))}
              </ul>
              <Link to="/drone-labs"><button className="btn btn-primary">Browse Lab Infrastructure</button></Link>
            </div>

            {/* Visual 3 (Right) */}
            <div className="portfolio-visual-container reveal-slide-right" style={{ position: 'relative', height: '340px', background: '#fafafa', border: '1px solid var(--ink-100)', borderRadius: '20px', overflow: 'hidden' }}>
              <div className="grid-bg" />
              
              {/* Telemetry Calibration Card */}
              <div className="central-card" style={{
                position: 'absolute',
                top: '15%',
                right: '15%',
                width: '180px',
                background: '#ffffff',
                border: '1.5px solid var(--ink-100)',
                borderRadius: '12px',
                padding: '1rem',
                boxShadow: '0 12px 32px rgba(0,0,0,0.06)',
                zIndex: 2
              }}>
                <span style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--cyan-600)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Propulsion Stats</span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem', marginTop: '0.5rem' }}>
                  {[
                    { label: 'Thrust Output', val: '14.2 N', color: 'var(--navy-900)' },
                    { label: 'Motor RPM', val: '8,400', color: 'var(--cyan-600)' },
                    { label: 'Power Draw', val: '450 W', color: 'var(--navy-900)' }
                  ].map((x, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                      <span style={{ color: 'var(--ink-500)' }}>{x.label}</span>
                      <span style={{ fontWeight: 700, color: x.color }}>{x.val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating badges */}
              <div className="floating-badge" style={{ position: 'absolute', bottom: '15%', right: '55%', width: '52px', height: '52px', borderRadius: '50%', background: '#fff', boxShadow: '0 8px 24px rgba(0,0,0,0.06)', border: '1px solid var(--ink-100)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', animation: 'float 5.8s ease-in-out infinite 0.2s' }}>
                <span style={{ fontSize: '0.5rem', color: 'var(--ink-400)', textTransform: 'uppercase' }}>TEMP</span>
                <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#f43f5e' }}>42°C</span>
              </div>

              {/* SVG Test Stand Representation */}
              <div style={{ position: 'absolute', bottom: '10%', left: '10%', width: '180px', height: '180px', zIndex: 1 }}>
                <svg viewBox="0 0 150 150" style={{ width: '100%', height: '100%' }}>
                  {/* Test Stand Base */}
                  <rect x="20" y="110" width="110" height="15" fill="#334155" rx="3" />
                  <rect x="50" y="60" width="50" height="50" fill="#475569" />
                  
                  {/* Dynamic Calibration load cell */}
                  <circle cx="75" cy="85" r="10" fill="none" stroke="var(--cyan-500)" strokeWidth="2.5" />
                  <circle cx="75" cy="85" r="5" fill="var(--cyan-500)" className="dot-pulse-slow" />

                  {/* Arm extending up to motor */}
                  <rect x="68" y="25" width="14" height="35" fill="#64748b" />

                  {/* Motor */}
                  <rect x="60" y="15" width="30" height="15" fill="#1e293b" rx="2" />

                  {/* Spinner Propeller */}
                  <g style={{ transformOrigin: '75px 12px', animation: 'spin 0.4s linear infinite' }}>
                    <line x1="25" y1="12" x2="125" y2="12" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
                    <circle cx="75" cy="12" r="4" fill="#334155" />
                  </g>
                </svg>
              </div>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        .grid-bg {
          position: absolute;
          inset: 0;
          background-size: 20px 20px;
          background-image: linear-gradient(to right, rgba(148, 163, 184, 0.08) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(148, 163, 184, 0.08) 1px, transparent 1px);
        }
        .dot-active {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #22c55e;
          display: inline-block;
          align-self: center;
          box-shadow: 0 0 8px #22c55e;
        }
        .dot-pulse {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          display: inline-block;
          box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.7);
          animation: pulse 1.6s infinite;
        }
        .dot-pulse-slow {
          animation: pulse 2.5s infinite;
        }
        .dot-green {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #22c55e;
          display: inline-block;
        }
        .border-green {
          border-color: #22c55e !important;
        }

        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
          100% { transform: translateY(0px); }
        }
        @keyframes pulse {
          0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.7); }
          70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(34, 197, 94, 0); }
          100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(34, 197, 94, 0); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes dash-flow {
          to {
            stroke-dashoffset: -20;
          }
        }

        @media (max-width: 900px) {
          .portfolio-row {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
          .portfolio-row > :nth-child(even) {
            order: -1;
          }
        }
      `}</style>
    </section>
  );
}

export default function HomePage() {
  const [blogs, setBlogs] = useState([]);
  useEffect(() => {
    setBlogs(getStoredBlogs().slice(0, 3));
  }, []);

  const navH = 72;

  return (
    <main style={{ paddingTop: navH }}>

      {/* ===== HERO SLIDER (full-width) ===== */}
      <HeroSlider />

      {/* ===== STATS ===== */}
      <section style={{ background: 'var(--white)', borderBottom: '1px solid var(--ink-100)', padding: '3.5rem 0' }}>
        <div className="container">
          <div className="stats-grid">
            {STATS.map((s, i) => (
              <div key={s.label} className={`reveal-fade-up reveal-delay-${(i + 1) * 100}`} style={{ textAlign: 'center' }}>
                <p className="stat-number">{s.value}<span className="accent">{s.unit}</span></p>
                <p style={{ fontSize: '0.875rem', color: 'var(--ink-400)', marginTop: '0.375rem', fontWeight: 500 }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== INTERACTIVE ECOSYSTEM ===== */}
      <InteractiveEcosystem />

      {/* ===== ABOUT STRIP ===== */}
      <section style={{ background: 'var(--surface)', padding: '5rem 0' }}>
        <div className="container">
          <div className="two-col">
            <div className="reveal-slide-left">
              <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>Powering UAV R&D</p>
              <h2 className="display-lg" style={{ marginBottom: '1.25rem' }}>Powering UAV Research & Development</h2>
              <p className="body-lg" style={{ marginBottom: '1rem' }}>
                We power UAV research and development by delivering complete drone laboratories, UAV manufacturing training, and specialized testing infrastructure. Each lab integrates indigenously developed testing systems enabling accurate evaluation of propulsion systems and drone performance.
              </p>
              <Link to="/about"><button className="btn btn-primary" style={{ marginTop: '1rem' }}>About Us</button></Link>
            </div>
            {/* Drone lab photo */}
            <div className="reveal-slide-right" style={{ borderRadius: 20, overflow: 'hidden', boxShadow: '0 16px 48 rgba(0,0,0,0.12)', position: 'relative' }}>
              <img src="/drone-shots/lab-interior.png" alt="Prabhu Drone lab interior" style={{ width: '100%', height: '100%', minHeight: 320, objectFit: 'cover', display: 'block' }} />
              <div style={{ position: 'absolute', top: 16, left: 16, background: 'var(--navy-700)', color: 'white', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0.375rem 0.875rem', borderRadius: 100 }}>Our Lab</div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SERVICES GRID ===== */}
      <section style={{ padding: '6rem 0', background: 'var(--white)' }}>
        <div className="container">
          <div className="section-header reveal-fade-up">
            <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>What We Offer</p>
            <h2 className="display-lg" style={{ marginBottom: '1rem' }}>End-to-End UAV Solutions</h2>
            <p className="body-md">From drone lab infrastructure to training programs — everything you need to build, test, and fly.</p>
          </div>
          <div className="service-grid">
            {SERVICES.map((s, i) => (
              <Link to={s.href} key={s.title} className={`card reveal-fade-up reveal-delay-${(i + 1) * 100}`} style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', textDecoration: 'none' }}>
                <div style={{ color: s.color }}><SvcIcon d={s.iconD} /></div>
                <div style={{ width: 36, height: 3, background: s.color, borderRadius: 2 }} />
                <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--navy-700)', fontFamily: 'var(--font-display)' }}>{s.title}</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--ink-500)', lineHeight: 1.7, flexGrow: 1 }}>{s.desc}</p>
                <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--cyan-600)', display: 'flex', alignItems: 'center', gap: 4 }}>Explore More →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY US ===== */}
      <section style={{ padding: '6rem 0', background: 'var(--navy-950)' }}>
        <div className="container">
          <div className="reveal-fade-up" style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <p className="eyebrow" style={{ color: 'var(--cyan-400)', marginBottom: '0.75rem' }}>Why Choose Us</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem,3.5vw,2.75rem)', fontWeight: 700, color: 'white', letterSpacing: '-0.025em' }}>Built for the Future of Drones</h2>
          </div>
          <div className="feature-grid">
            {WHY.map((w, i) => (
              <div key={w.title} className={`card-dark reveal-fade-up reveal-delay-${(i + 1) * 100}`} style={{ padding: '1.75rem' }}>
                <div className="dot-accent" style={{ marginBottom: '1rem' }} />
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'white', marginBottom: '0.5rem', fontFamily: 'var(--font-display)' }}>{w.title}</h3>
                <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.7 }}>{w.body}</p>
              </div>
            ))}
          </div>
          <div className="reveal-fade-up reveal-delay-250" style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/about"><button className="btn btn-outline-white">Learn More About Us</button></Link>
          </div>
        </div>
      </section>

      {/* ===== SOLUTIONS PORTFOLIO ===== */}
      <SolutionsPortfolio />

      {/* ===== BLOGS ===== */}
      <section style={{ padding: '6rem 0', background: 'var(--surface)' }}>
        <div className="container">
          <div className="reveal-fade-up" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>Latest Blogs</p>
              <h2 className="display-lg">Insights & Updates</h2>
            </div>
            <Link to="/blog"><button className="btn btn-outline">View All Posts</button></Link>
          </div>
          <div className="three-col">
            {blogs.map((b, i) => {
              const mainPhoto = b.images && b.images[0] ? b.images[0] : null;
              return (
                <article key={b.id || b.title} className={`card reveal-fade-up reveal-delay-${(i + 1) * 100}`} style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1rem', overflow: 'hidden' }}>
                  <div style={{ height: 160, background: 'linear-gradient(135deg, var(--navy-50) 0%, var(--cyan-50) 100%)', borderRadius: 10, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {mainPhoto ? (
                      <img src={mainPhoto} alt={b.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--navy-700)" strokeWidth="0.8" style={{ opacity: 0.15 }}><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>
                    )}
                  </div>
                  <span className="badge badge-navy">{b.category}</span>
                  <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--navy-700)', fontFamily: 'var(--font-display)', lineHeight: 1.4, minHeight: '2.8rem' }}>{b.title}</h3>
                  <p style={{ fontSize: '0.8125rem', color: 'var(--ink-400)' }}>{b.date}</p>
                  <Link to={`/blog/${b.slug}`} style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--cyan-600)' }}>Read More →</Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section style={{ padding: '6rem 0', background: 'var(--white)' }}>
        <div className="container" style={{ maxWidth: 780, margin: '0 auto' }}>
          <div className="section-header reveal-fade-up">
            <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>FAQ</p>
            <h2 className="display-lg">Frequently Asked Questions</h2>
          </div>
          <div className="reveal-scale-up">
            {FAQS.map(f => <FAQItem key={f.q} q={f.q} a={f.a} />)}
          </div>
          <p className="reveal-fade-up reveal-delay-200" style={{ textAlign: 'center', marginTop: '2.5rem', fontSize: '0.9375rem', color: 'var(--ink-400)' }}>
            Have more questions?{' '}
            <Link to="/contact" style={{ color: 'var(--navy-700)', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: 3 }}>Contact us</Link>
            {' '}or{' '}
            <Link to="/faq" style={{ color: 'var(--navy-700)', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: 3 }}>Visit full FAQ</Link>.
          </p>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section className="reveal-fade-up" style={{ background: 'linear-gradient(135deg, var(--navy-900), var(--cyan-700))', padding: '5rem 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <p className="eyebrow" style={{ color: 'var(--cyan-300)', marginBottom: '1rem' }}>Get Started Today</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 800, color: 'white', marginBottom: '1.25rem', letterSpacing: '-0.03em' }}>
            Ready to Build Your UAV Future?
          </h2>
          <p style={{ fontSize: '1.0625rem', color: 'rgba(255,255,255,0.75)', marginBottom: '2.5rem', maxWidth: 480, margin: '0 auto 2.5rem' }}>
            Whether you need a drone lab, training program, or UAV testing solution — our team is ready to help.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact"><button className="btn btn-accent btn-lg">Contact Us →</button></Link>
            <Link to="/drone-labs"><button className="btn btn-outline-white btn-lg">Explore Solutions</button></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
