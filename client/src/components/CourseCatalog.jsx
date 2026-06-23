import React, { useEffect, useState, useRef } from 'react';

const FALLBACK_PROGRAMS = [
  {
    id: 1,
    title: '7-Day Certificate Program',
    duration: '7 Days',
    duration_hours: '56 Hours',
    level: 'Foundation',
    base_price: '8,500',
    description:
      'An intensive immersion for beginners. Gain foundational UAV mechanics, safety protocols, regulatory frameworks, and controlled flight operations.',
    highlights: [
      'Drone anatomy and component systems',
      'Indian drone regulations and airspace safety laws',
      'Hands-on flight simulation and field practice',
      'Pre-flight inspection and maintenance procedures',
    ],
    badge: 'Starter Track',
    badge_color: '#00b4d8',
  },
  {
    id: 2,
    title: '15-Day Certificate Program',
    duration: '15 Days',
    duration_hours: '120 Hours',
    level: 'Intermediate',
    base_price: '18,000',
    description:
      'Professional development covering advanced flight, drone mapping, aerial photography, and operational deployment for UAV industry careers.',
    highlights: [
      'Advanced navigation and autonomous flight',
      'Photogrammetry and aerial survey operations',
      'Ground control station (GCS) proficiency',
      'Mission planning and payload management',
      'Professional certification examination prep',
    ],
    badge: 'Professional Track',
    badge_color: '#1a7fbf',
    featured: true,
  },
  {
    id: 3,
    title: 'Diploma in UAV Engineering',
    duration: '6 Months',
    duration_hours: '600+ Hours',
    level: 'Advanced',
    base_price: '65,000',
    description:
      'A rigorous diploma covering UAV hardware design, avionics, software integration, R&D methodologies, and industry deployment.',
    highlights: [
      'UAV hardware design and custom fabrication',
      'Flight controller architecture and tuning',
      'Embedded systems and onboard computing',
      'Computer vision and AI-assisted navigation',
      'Capstone project with industry mentorship',
    ],
    badge: 'Advanced Track',
    badge_color: '#0d5ba6',
  },
];

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="flex-shrink-0 mt-0.5">
      <circle cx="7" cy="7" r="7" fill="rgba(0,180,216,0.15)" />
      <path d="M4 7l2 2 4-4" stroke="#00b4d8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CourseCard({ program, index }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={ref}
      className={`relative card-glass rounded-2xl overflow-hidden transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${program.featured ? 'border border-[#00b4d8]/40 glow-cyan-sm' : 'border border-[#1e3a5f]/60'} hover:border-[#00b4d8]/50 group`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      {program.featured && (
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00b4d8] to-transparent" />
      )}
      <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${program.badge_color}, transparent)` }} />
      <div className="p-8 space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span
              className="inline-block text-[10px] font-mono tracking-[0.2em] uppercase px-3 py-1 rounded-full border"
              style={{ color: program.badge_color, borderColor: `${program.badge_color}40`, background: `${program.badge_color}15` }}
            >
              {program.badge}
            </span>
            <h3 className="text-xl font-bold text-[#f0f4ff] mt-3">{program.title}</h3>
          </div>
          {program.featured && (
            <span className="flex-shrink-0 text-[10px] font-mono tracking-[0.1em] uppercase text-[#00b4d8] bg-[#00b4d8]/10 border border-[#00b4d8]/30 rounded-md px-2.5 py-1">
              Most Popular
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-3">
          {[{ icon: 'calendar', label: program.duration }, { icon: 'clock', label: program.duration_hours }, { icon: 'education', label: program.level }].map((m) => (
            <span key={m.label} className="text-xs text-[#94a3b8] font-mono flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#00b4d8]/40 inline-block" />
              {m.label}
            </span>
          ))}
        </div>

        <p className="text-sm text-[#94a3b8] leading-relaxed">{program.description}</p>

        <div className="space-y-2.5">
          <p className="text-[11px] font-mono tracking-[0.15em] uppercase text-[#64748b]">Curriculum Highlights</p>
          <ul className="space-y-2">
            {program.highlights.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-[#94a3b8]">
                <CheckIcon />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-4 border-t border-[#1e3a5f]/60 flex items-center justify-between">
          <div>
            <p className="text-[11px] text-[#64748b] font-mono uppercase tracking-wider">Starting From</p>
            <p className="text-2xl font-bold text-[#f0f4ff] font-display">
              <span className="text-sm text-[#64748b] font-normal mr-1">INR</span>
              {program.base_price}
            </p>
          </div>
          <a href="#contact">
            <button className="btn-primary text-xs px-5 py-3" aria-label={`Inquire about ${program.title}`}>
              <span>Inquire Now</span>
            </button>
          </a>
        </div>
      </div>
    </article>
  );
}

export default function CourseCatalog() {
  const [programs, setPrograms] = useState(FALLBACK_PROGRAMS);
  const sectionRef = useRef(null);
  const [sectionVisible, setSectionVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setSectionVisible(true); },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const fetchPrograms = async () => {
      try {
        const res = await fetch('/api/programs/');
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) setPrograms(data);
        }
      } catch { /* Use fallback silently */ }
    };
    fetchPrograms();
  }, []);

  return (
    <section id="programs" ref={sectionRef} className="relative py-28 overflow-hidden" aria-labelledby="programs-heading">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1e] via-[#0f1628] to-[#0a0f1e]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#1e3a5f] to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className={`text-center space-y-5 mb-20 transition-all duration-700 ${sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="section-label justify-center max-w-xs mx-auto">Training Programs</div>
          <h2 id="programs-heading" className="text-4xl lg:text-5xl font-bold">
            <span className="text-[#f0f4ff]">Academic </span>
            <span className="gradient-text-cyan">Pathways</span>
          </h2>
          <p className="text-[#94a3b8] max-w-2xl mx-auto text-lg leading-relaxed">
            Structured learning tracks for every stage of a UAV professional career — from first flight to full engineering mastery.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, i) => (
            <CourseCard key={program.id} program={program} index={i} />
          ))}
        </div>

        <div className={`mt-16 text-center transition-all duration-700 delay-500 ${sectionVisible ? 'opacity-100' : 'opacity-0'}`}>
          <p className="text-sm text-[#64748b] font-mono">
            All programs include industry-aligned materials, field equipment access, and certification support.
          </p>
        </div>
      </div>
    </section>
  );
}
