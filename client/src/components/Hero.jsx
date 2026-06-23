import React, { useEffect, useRef } from 'react';

function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let particles = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.3,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        alpha: Math.random() * 0.5 + 0.1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 180, 216, ${p.alpha})`;
        ctx.fill();
      });

      // Draw connecting lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0, 180, 216, ${0.08 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}

const STATS = [
  { value: '500+', label: 'Students Trained' },
  { value: '3', label: 'Certification Programs' },
  { value: '100%', label: 'Hands-On Training' },
  { value: 'Certified', label: 'Instructors' },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden grid-bg"
      aria-label="Hero section"
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0f1e] via-[#0d1b3e]/80 to-[#0a0f1e]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#00b4d8]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[300px] bg-[#1a2e5a]/40 rounded-full blur-[80px] pointer-events-none" />

      <ParticleCanvas />

      {/* Radial grid accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(0,180,216,0.06) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text content */}
          <div className="space-y-8 animate-fade-in-up">
            {/* Label */}
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#00b4d8]" />
              <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-[#00b4d8]">
                EdTech — Aerospace Training
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-2">
              <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight">
                <span className="gradient-text">Engineer</span>
                <br />
                <span className="text-[#f0f4ff]">the Future</span>
                <br />
                <span className="text-[#f0f4ff]">of Flight</span>
              </h1>
            </div>

            {/* Subheadline */}
            <p className="text-lg text-[#94a3b8] max-w-xl leading-relaxed">
              Prabhu Drone Research and Development delivers industry-grade drone
              education — from foundations to full-spectrum UAV engineering. Build
              real competencies, earn recognized certifications.
            </p>

            {/* CTA Row */}
            <div className="flex flex-wrap gap-4 pt-2">
              <a href="#programs">
                <button className="btn-primary px-8 py-4 text-xs">
                  <span>Explore Programs</span>
                </button>
              </a>
              <a href="#contact">
                <button className="btn-outline px-8 py-4 text-xs">
                  Request a Brochure
                </button>
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-4">
              {STATS.map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <p className="text-2xl font-bold gradient-text-cyan font-display">
                    {stat.value}
                  </p>
                  <p className="text-xs text-[#64748b] tracking-wide uppercase font-medium">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual element */}
          <div className="hidden lg:flex items-center justify-center relative">
            {/* Outer rotating ring */}
            <div
              className="absolute w-[420px] h-[420px] rounded-full border border-[#00b4d8]/10 animate-spin-slow"
              aria-hidden="true"
            />
            <div
              className="absolute w-[340px] h-[340px] rounded-full border border-dashed border-[#00b4d8]/15"
              style={{ animation: 'spin-slow 30s linear infinite reverse' }}
              aria-hidden="true"
            />

            {/* Center glow */}
            <div className="absolute w-48 h-48 bg-[#00b4d8]/10 rounded-full blur-3xl" aria-hidden="true" />

            {/* Logo display */}
            <div className="relative card-glass rounded-3xl p-10 glow-cyan border-glow animate-float">
              <img
                src="/logo.jpeg"
                alt="Prabhu Drone Research and Development"
                className="w-72 h-auto object-contain drop-shadow-[0_0_30px_rgba(0,180,216,0.3)]"
              />
            </div>

            {/* Floating data chips */}
            <div className="absolute top-8 right-4 card-glass border-glow rounded-xl px-4 py-3 text-xs font-mono text-[#00b4d8] animate-pulse-glow">
              <span className="text-[#64748b]">STATUS</span> ACTIVE
            </div>
            <div className="absolute bottom-12 left-0 card-glass border-glow rounded-xl px-4 py-3 text-xs font-mono text-[#48cae4]">
              <span className="text-[#64748b]">CERT</span> INDUSTRY ALIGNED
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-[10px] font-mono tracking-[0.2em] text-[#64748b] uppercase">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-[#00b4d8]/60 to-transparent" />
        </div>
      </div>
    </section>
  );
}
