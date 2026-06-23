import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';

/* ─── SVG Icon helper ─── */
function Icon({ d, size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {Array.isArray(d) ? d.map((p, i) => <path key={i} d={p} />) : <path d={d} />}
    </svg>
  );
}

/* ─── Chevron Down ─── */
function ChevronDown({ open, size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      style={{ transition: 'transform 0.25s ease', transform: open ? 'rotate(180deg)' : 'rotate(0)' }}>
      <polyline points="4 6 8 10 12 6" />
    </svg>
  );
}

/* ─── External Link Icon ─── */
function ExtLinkIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.4, flexShrink: 0 }}>
      <path d="M5 3h8v8" />
      <path d="M13 3L5 11" />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════
   NAVIGATION DATA — matches the user's sitemap diagram
   ═══════════════════════════════════════════════════════════════ */

const NAV_ITEMS = [
  {
    label: 'Training Program',
    type: 'dropdown',
    panel: {
      columns: [
        {
          items: [
            { label: 'School Training', desc: 'Drone education for schools & institutions', href: '/training#school' },
            { label: 'Certification Program', desc: 'Professional UAV certification courses', href: '/training#certification' },
          ],
        },
      ],
    },
  },
  {
    label: 'Drone Labs',
    type: 'dropdown',
    panel: {
      columns: [
        {
          items: [
            { label: 'Drone Lab Setup', desc: 'Complete lab infrastructure design', href: '/drone-labs' },
            { label: 'Educational Drone Lab Packages', desc: 'Turnkey lab solutions for institutions', href: '/drone-labs#packages' },
            { label: 'Case Studies', desc: 'Real-world implementation stories', href: '/drone-labs#case-studies' },
          ],
        },
      ],
    },
  },
  {
    label: 'Products',
    align: 'right',
    type: 'mega',
    panel: {
      columns: [
        {
          heading: 'Drone',
          items: [
            { label: 'FPV Drone System', href: '/shop?cat=fpv' },
            { label: 'Surveillance UAV Platform', href: '/shop?cat=surveillance' },
            { label: 'Educational Drone Kits', href: '/shop?cat=educational' },
            { label: 'Drone Components', href: '/shop?cat=components' },
          ],
        },
        {
          heading: 'UAV Testing Solutions',
          items: [
            { label: 'Propulsion Testing', href: '/shop?cat=propulsion-test' },
            { label: 'UAV Performance Test Rigs', href: '/shop?cat=performance-test' },
            { label: 'UAV Testing & Accessories', href: '/shop?cat=test-accessories' },
          ],
        },
        {
          heading: 'AM Solutions',
          items: [
            { label: 'FDM 3D Printers', href: '/shop?cat=3d-printers' },
            { label: '3D Printing Materials', href: '/shop?cat=3d-materials' },
            { label: '3D Printing Accessories', href: '/shop?cat=3d-accessories' },
          ],
        },
      ],
    },
  },
  {
    label: 'Request Demo',
    type: 'link',
    href: '/contact',
  },
  {
    label: 'Login',
    align: 'right',
    type: 'dropdown',
    panel: {
      columns: [
        {
          items: [
            {
              label: 'New Customer (Sign Up)',
              desc: 'Create your account',
              href: '/register',
              iconD: 'M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4-4v2m7-7a4 4 0 110 8 4 4 0 010-8zm5 0h4m-2-2v4',
            },
            {
              label: 'My Profile',
              desc: 'Account settings & details',
              href: '/account',
              iconD: 'M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4-4v2m8-10a4 4 0 110 8 4 4 0 010-8z',
            },
            {
              label: 'Orders & History',
              desc: 'Track and manage your orders',
              href: '/account/orders',
              iconD: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2',
            },
            {
              label: 'Wishlist',
              desc: 'Your saved items',
              href: '/wishlist',
              iconD: 'M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z',
            },
            {
              label: 'Admin Portal',
              desc: 'Management and systems panel',
              href: 'https://admin_prabu_admin.website.com',
              iconD: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z',
            },
          ],
        },
      ],
    },
  },
];

/* ═══════════════════════════════════════════════════════════════
   DROPDOWN PANEL — Renders below each nav item
   ═══════════════════════════════════════════════════════════════ */
function DropdownPanel({ item, onNavigate }) {
  if (!item.panel) return null;
  const isMega = item.type === 'mega';
  const colCount = item.panel.columns.length;
  const alignClass = item.align === 'right' ? 'hdr-dropdown--right' : '';

  return (
    <div className={`hdr-dropdown ${isMega ? 'hdr-dropdown--mega' : ''} ${alignClass}`}
      style={{ '--col-count': colCount }}>
      <div className="hdr-dropdown__inner">
        {item.panel.columns.map((col, ci) => (
          <div key={ci} className="hdr-dropdown__col">
            {col.heading && (
              <p className="hdr-dropdown__heading">{col.heading}</p>
            )}
            {col.items.map((link) => {
              const isExt = link.href.startsWith('http');
              const Component = isExt ? 'a' : Link;
              const props = isExt 
                ? { href: link.href, target: '_blank', rel: 'noopener noreferrer' } 
                : { to: link.href };

              return (
                <Component key={link.href + link.label} className="hdr-dropdown__item" onClick={onNavigate} {...props}>
                  {link.iconD && (
                    <span className="hdr-dropdown__icon">
                      <Icon d={link.iconD} size={20} />
                    </span>
                  )}
                  <span className="hdr-dropdown__text">
                    <span className="hdr-dropdown__label" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      {link.label}
                      {isExt && <ExtLinkIcon />}
                    </span>
                    {link.desc && <span className="hdr-dropdown__desc">{link.desc}</span>}
                  </span>
                </Component>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   MOBILE MENU
   ═══════════════════════════════════════════════════════════════ */
function MobileMenu({ open, onClose }) {
  const [expanded, setExpanded] = useState(null);
  const location = useLocation();

  useEffect(() => { onClose(); }, [location]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  if (!open) return null;

  return (
    <div className="mobile-menu animate-fade-in">
      <nav className="mobile-menu__nav">
        {/* Home link */}
        <Link to="/" className="mobile-menu__link" onClick={onClose}>Home</Link>

        {NAV_ITEMS.map((item) => {
          if (item.type === 'link') {
            return (
              <Link key={item.label} to={item.href} className="mobile-menu__link" onClick={onClose}>
                {item.label}
              </Link>
            );
          }

          const isOpen = expanded === item.label;
          return (
            <div key={item.label}>
              <button
                className={`mobile-menu__link mobile-menu__toggle ${isOpen ? 'is-open' : ''}`}
                onClick={() => setExpanded(isOpen ? null : item.label)}
              >
                <span>{item.label}</span>
                <ChevronDown open={isOpen} />
              </button>
              {isOpen && item.panel && (
                <div className="mobile-menu__sub animate-fade-in">
                  {item.panel.columns.map((col, ci) => (
                    <div key={ci}>
                      {col.heading && <p className="mobile-menu__subheading">{col.heading}</p>}
                      {col.items.map((link) => {
                        const isExt = link.href.startsWith('http');
                        const Component = isExt ? 'a' : Link;
                        const props = isExt 
                          ? { href: link.href, target: '_blank', rel: 'noopener noreferrer' } 
                          : { to: link.href };

                        return (
                          <Component key={link.href + link.label} className="mobile-menu__sublink" onClick={onClose} {...props}>
                            {link.label} {isExt && ' ↗'}
                          </Component>
                        );
                      })}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        <div className="mobile-menu__divider" />
        <Link to="/contact" onClick={onClose}><button className="btn btn-primary" style={{ width: '100%' }}>Contact Us</button></Link>
      </nav>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   MAIN HEADER COMPONENT
   ═══════════════════════════════════════════════════════════════ */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const closeTimer = useRef(null);
  const headerRef = useRef(null);
  const location = useLocation();

  // Close everything on route change
  useEffect(() => {
    setActiveDropdown(null);
    setMobileOpen(false);
  }, [location]);

  // Scroll detection
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handler = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Hover handlers with delay
  const handleEnter = useCallback((label) => {
    clearTimeout(closeTimer.current);
    setActiveDropdown(label);
  }, []);

  const handleLeave = useCallback(() => {
    closeTimer.current = setTimeout(() => setActiveDropdown(null), 180);
  }, []);

  const handleNavigate = useCallback(() => {
    setActiveDropdown(null);
  }, []);

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`} ref={headerRef} style={{ top: 0 }}>
        <div className="hdr-bar">
          <div className="container hdr-inner">
            {/* ── Logo ── */}
            <Link to="/" aria-label="Prabhu Drone R&D — Home" className="hdr-logo">
              <div className="hdr-logo__wrap">
                <img
                  src="/logo.jpeg"
                  alt="Prabhu Drone R&D"
                  className="hdr-logo__img"
                  onError={(e) => { e.target.src = '/logo_ai.png'; }}
                />
              </div>
            </Link>

            {/* ── Desktop Nav ── */}
            <nav aria-label="Main navigation" className="hdr-nav desktop-nav">
              {/* Home - always first, no dropdown */}
              <Link to="/" className={`hdr-nav__link ${location.pathname === '/' ? 'is-active' : ''}`}>
                Home
              </Link>

              {NAV_ITEMS.map((item) => {
                if (item.type === 'link') {
                  return (
                    <Link key={item.label} to={item.href} className="hdr-nav__link">
                      {item.label}
                    </Link>
                  );
                }

                const isOpen = activeDropdown === item.label;
                return (
                  <div
                    key={item.label}
                    className="hdr-nav__group"
                    onMouseEnter={() => handleEnter(item.label)}
                    onMouseLeave={handleLeave}
                  >
                    <button
                      className={`hdr-nav__link hdr-nav__trigger ${isOpen ? 'is-open' : ''}`}
                      onClick={() => setActiveDropdown(isOpen ? null : item.label)}
                      aria-expanded={isOpen}
                    >
                      <span>{item.label}</span>
                      <ChevronDown open={isOpen} />
                    </button>

                    {isOpen && <DropdownPanel item={item} onNavigate={handleNavigate} />}
                  </div>
                );
              })}
            </nav>

            {/* ── Mobile Hamburger ── */}
            <button
              className="hdr-hamburger mobile-hamburger"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              <div className="hdr-hamburger__lines">
                <span className={mobileOpen ? 'is-open' : ''} />
                <span className={mobileOpen ? 'is-open' : ''} />
                <span className={mobileOpen ? 'is-open' : ''} />
              </div>
            </button>
          </div>
        </div>

        {/* ── Mobile Menu ── */}
        <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
      </header>
    </>
  );
}
