import React, { useRef, useEffect, useState } from 'react';

const WHY_ITEMS = [
  {
    title: 'Industry-Expert Faculty',
    description: 'Instruction led by certified pilots and UAV engineers with active field experience.',
  },
  {
    title: 'Hands-On Equipment Access',
    description: 'Every student trains on professional-grade multi-rotor and fixed-wing UAV platforms.',
  },
  {
    title: 'Regulatory-Compliant Training',
    description: 'Curriculum follows applicable Indian aviation regulations for safe and lawful UAV operation.',
  },
  {
    title: 'Capstone Project Mentorship',
    description: 'Advanced learners execute real-world UAV projects with dedicated R&D mentorship.',
  },
  {
    title: 'Placement Assistance',
    description: 'Dedicated industry connect program linking graduates with UAV startups and enterprises.',
  },
  {
    title: 'Flexible Learning Formats',
    description: 'Weekend, weekday, and intensive batch options designed for working professionals.',
  },
];

function FeatureCard({ item, index, visible }) {
  return (
    <div
      className={`card-glass border border-[#1e3a5f]/60 rounded-xl p-6 hover:border-[#00b4d8]/40 hover:glow-cyan-sm transition-all duration-500 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-[#00b4d8]/10 border border-[#00b4d8]/30 flex items-center justify-center">
          <span className="text-[11px] font-mono text-[#00b4d8] font-bold">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
        <div className="space-y-1.5">
          <h3 className="text-base font-semibold text-[#f0f4ff]">{item.title}</h3>
          <p className="text-sm text-[#94a3b8] leading-relaxed">{item.description}</p>
        </div>
      </div>
    </div>
  );
}

export default function WhyUs() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className="relative py-28 overflow-hidden"
      aria-labelledby="why-heading"
    >
      <div className="absolute inset-0 bg-[#0f1628]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#1e3a5f] to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className={`text-center space-y-5 mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="section-label justify-center max-w-xs mx-auto">Our Advantage</div>
          <h2 id="why-heading" className="text-4xl lg:text-5xl font-bold">
            <span className="text-[#f0f4ff]">Why Choose </span>
            <span className="gradient-text-cyan">Prabhu Drone</span>
          </h2>
          <p className="text-[#94a3b8] max-w-2xl mx-auto text-lg leading-relaxed">
            We combine technical rigor with real-world application, producing UAV professionals
            who are field-ready from day one.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_ITEMS.map((item, i) => (
            <FeatureCard key={item.title} item={item} index={i} visible={visible} />
          ))}
        </div>
      </div>
    </section>
  );
}
