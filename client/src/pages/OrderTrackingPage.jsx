import React from 'react';
import { useParams, Link } from 'react-router-dom';

const STEPS = [
  { label: 'Order Placed', date: '18 Jun 2026, 10:30 AM', done: true },
  { label: 'Processing', date: '18 Jun 2026, 11:15 AM', done: true },
  { label: 'Shipped', date: '19 Jun 2026, 02:00 PM', done: true },
  { label: 'Out for Delivery', date: '20 Jun 2026, 09:30 AM', done: false },
  { label: 'Delivered', date: 'Expected: 21 Jun 2026', done: false },
];

export default function OrderTrackingPage() {
  const { id } = useParams();
  const lastDone = STEPS.filter(s => s.done).length - 1;

  return (
    <div style={{ paddingTop: 'calc(var(--nav-h) + 2rem)', minHeight: '100vh', background: 'var(--surface)' }}>
      <div className="container" style={{ maxWidth: 720, paddingBottom: '4rem' }}>
        <div className="breadcrumb" style={{ marginBottom: '1.5rem' }}>
          <Link to="/">Home</Link><span className="sep">/</span>
          <Link to="/account">Account</Link><span className="sep">/</span>
          <span style={{ color: 'var(--ink-700)' }}>Track Order</span>
        </div>
        <h1 className="display-lg" style={{ marginBottom: '0.5rem' }}>Order #{id}</h1>
        <p className="body-md" style={{ marginBottom: '2.5rem' }}>Tracking your shipment</p>

        <div className="admin-card" style={{ padding: '2rem' }}>
          {STEPS.map((step, i) => (
            <div key={step.label} style={{ display: 'flex', gap: '1.25rem', position: 'relative' }}>
              {/* Line */}
              {i < STEPS.length - 1 && (
                <div style={{ position: 'absolute', left: 15, top: 32, width: 2, height: 'calc(100% - 16px)', background: i <= lastDone ? 'var(--navy-700)' : 'var(--ink-200)' }} />
              )}
              {/* Dot */}
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: step.done ? 'var(--navy-700)' : 'var(--surface)', border: step.done ? 'none' : '2px solid var(--ink-200)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, zIndex: 1 }}>
                {step.done && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><path d="M20 6L9 17l-5-5"/></svg>}
              </div>
              <div style={{ paddingBottom: '2rem' }}>
                <p style={{ fontWeight: 650, fontSize: '0.9375rem', color: step.done ? 'var(--navy-700)' : 'var(--ink-400)' }}>{step.label}</p>
                <p style={{ fontSize: '0.8125rem', color: 'var(--ink-400)' }}>{step.date}</p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
          <Link to="/account"><button className="btn btn-outline">← Back to Account</button></Link>
          <Link to="/contact"><button className="btn btn-ghost">Need Help?</button></Link>
        </div>
      </div>
    </div>
  );
}
