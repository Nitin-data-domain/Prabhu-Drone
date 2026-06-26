import React from 'react';
import { Link } from 'react-router-dom';

const FOOTER_LINKS = [
  {
    heading: 'Drone Labs',
    links: [
      { label: 'Drone Lab Setup', href: '/drone-labs' },
      { label: 'Lab Packages', href: '/drone-labs#packages' },
      { label: 'Case Studies', href: '/drone-labs#case-studies' },
    ],
  },
  {
    heading: 'Drones',
    links: [
      { label: 'FPV Drone Systems', href: '/drones#fpv' },
      { label: 'Surveillance UAVs', href: '/drones#surveillance' },
      { label: 'Educational Kits', href: '/drones#educational' },
      { label: 'Drone Components', href: '/drones#components' },
    ],
  },
  {
    heading: 'UAV Testing',
    links: [
      { label: 'Propulsion Testing', href: '/uav-testing#propulsion' },
      { label: 'Performance Test Rigs', href: '/uav-testing#performance' },
      { label: 'Testing Accessories', href: '/uav-testing#accessories' },
    ],
  },
  {
    heading: 'Training',
    links: [
      { label: 'School Programs', href: '/training#school' },
      { label: 'Institution Programs', href: '/training#institution' },
      { label: 'Corporate Programs', href: '/training#corporate' },
      { label: '7-Day Certificate', href: '/training#7day' },
      { label: 'Diploma in UAV Eng.', href: '/training#diploma' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Contact Us', href: '/contact' },
      { label: 'Placements', href: '/placements' },
      { label: 'Careers', href: '/careers' },
      { label: 'FAQ', href: '/faq' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="footer-dark">
      {/* Top bar */}
      <div style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', padding: '3.5rem 0 2.5rem' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr 1fr', gap: '2rem' }} className="footer-grid">
            {FOOTER_LINKS.map((col) => (
              <div key={col.heading}>
                <p style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '1rem', fontFamily: 'var(--font-mono)' }}>
                  {col.heading}
                </p>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                  {col.links.map((link) => (
                    <li key={link.href + link.label}>
                      <Link
                        to={link.href}
                        style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.65)', transition: 'color 0.15s' }}
                        onMouseEnter={(e) => (e.target.style.color = 'white')}
                        onMouseLeave={(e) => (e.target.style.color = 'rgba(255,255,255,0.65)')}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact + Social */}
      <div style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', padding: '2rem 0' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap' }}>
            <div>
              <p style={{ fontSize: '0.68rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', fontFamily: 'var(--font-mono)', marginBottom: '0.375rem' }}>INDIA</p>
              <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>Atrara, Hapur-Meerut, 245206</p>
            </div>
            <div>
              <p style={{ fontSize: '0.68rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', fontFamily: 'var(--font-mono)', marginBottom: '0.375rem' }}>PHONE</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <a href="tel:+918979136222" style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)', transition: 'color 0.15s', textDecoration: 'none' }}
                  onMouseEnter={(e) => (e.target.style.color = 'white')}
                  onMouseLeave={(e) => (e.target.style.color = 'rgba(255,255,255,0.7)')}>
                  +91 89791 36222
                </a>
                <a href="tel:01212992399" style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)', transition: 'color 0.15s', textDecoration: 'none' }}
                  onMouseEnter={(e) => (e.target.style.color = 'white')}
                  onMouseLeave={(e) => (e.target.style.color = 'rgba(255,255,255,0.7)')}>
                  0121-2992399 (Landline)
                </a>
              </div>
            </div>
            <div>
              <p style={{ fontSize: '0.68rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', fontFamily: 'var(--font-mono)', marginBottom: '0.375rem' }}>EMAIL</p>
              <a href="mailto:info@prabhudronerandd.in" style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)', transition: 'color 0.15s' }}
                onMouseEnter={(e) => (e.target.style.color = 'white')}
                onMouseLeave={(e) => (e.target.style.color = 'rgba(255,255,255,0.7)')}>
                info@prabhudronerandd.in
              </a>
            </div>
          </div>

          {/* Social Icons */}
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <p style={{ fontSize: '0.68rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', fontFamily: 'var(--font-mono)' }}>FOLLOW US</p>
            {[
              { href: '#', label: 'LinkedIn', path: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z' },
              { href: '#', label: 'YouTube', path: 'M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z' },
              { href: '#', label: 'Instagram', path: 'M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z M17.5 6.5h.01 M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4A5.8 5.8 0 0 1 16.2 22H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2z' },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                style={{
                  width: 36, height: 36, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'rgba(255,255,255,0.6)', transition: 'all 0.15s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'white'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.6)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d={s.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ padding: '1.5rem 0' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ fontSize: '0.8125rem', color: 'rgba(255,255,255,0.35)' }}>
            © {new Date().getFullYear()} Prabhu Drone Research and Development Pvt. Ltd. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            {[
              { label: 'Terms & Conditions', href: '/terms' },
              { label: 'Privacy Policy', href: '/privacy' },
              { label: 'Return Policy', href: '/returns' },
            ].map((l) => (
              <Link key={l.href} to={l.href} style={{ fontSize: '0.8125rem', color: 'rgba(255,255,255,0.35)', transition: 'color 0.15s' }}
                onMouseEnter={(e) => (e.target.style.color = 'rgba(255,255,255,0.7)')}
                onMouseLeave={(e) => (e.target.style.color = 'rgba(255,255,255,0.35)')}>
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) { .footer-grid { grid-template-columns: repeat(3,1fr) !important; } }
        @media (max-width: 640px) { .footer-grid { grid-template-columns: repeat(2,1fr) !important; } }
      `}</style>
    </footer>
  );
}
