import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const MOCK_ORDERS = [
  { id: 'PD-1A2B3C', date: '2026-06-18', status: 'Delivered', total: 26898, items: 2 },
  { id: 'PD-4D5E6F', date: '2026-06-10', status: 'Processing', total: 8999, items: 1 },
  { id: 'PD-7G8H9I', date: '2026-05-28', status: 'Shipped', total: 36298, items: 3 },
];

const STATUS_COLORS = { Delivered: '#059669', Processing: '#2563eb', Shipped: '#d97706', Cancelled: '#dc2626' };
const TABS = ['orders', 'profile', 'addresses'];

export default function AccountPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('orders');

  if (!user) {
    return (
      <div style={{ paddingTop: 'calc(var(--nav-h) + 4rem)', minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <h1 className="heading-xl" style={{ marginBottom: '1rem' }}>Please sign in</h1>
          <Link to="/login"><button className="btn btn-primary">Sign In</button></Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: 'calc(var(--nav-h) + 2rem)', minHeight: '100vh', background: 'var(--surface)' }}>
      <div className="container" style={{ maxWidth: 960, paddingBottom: '4rem' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h1 className="display-lg">My Account</h1>
            <p className="body-md">Welcome back, {user.name}</p>
          </div>
          <button className="btn btn-outline" onClick={() => { logout(); navigate('/'); }} style={{ color: '#ef4444', borderColor: '#fecaca' }}>Logout</button>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '0', borderBottom: '1px solid var(--ink-100)', marginBottom: '2rem' }}>
          {TABS.map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ padding: '0.875rem 1.5rem', border: 'none', background: 'none', cursor: 'pointer', fontWeight: 600, fontSize: '0.9375rem', color: tab === t ? 'var(--navy-700)' : 'var(--ink-400)', borderBottom: tab === t ? '2px solid var(--navy-700)' : '2px solid transparent', fontFamily: 'var(--font-sans)', textTransform: 'capitalize' }}>
              {t}
            </button>
          ))}
        </div>

        {tab === 'orders' && (
          <div>
            {MOCK_ORDERS.map(o => (
              <div key={o.id} className="admin-card" style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <p style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--navy-700)', fontFamily: 'var(--font-display)' }}>Order #{o.id}</p>
                  <p style={{ fontSize: '0.8125rem', color: 'var(--ink-400)' }}>{o.date} · {o.items} items</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: STATUS_COLORS[o.status], background: STATUS_COLORS[o.status] + '15', padding: '0.3rem 0.75rem', borderRadius: 100, border: `1px solid ${STATUS_COLORS[o.status]}30` }}>{o.status}</span>
                  <span style={{ fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--navy-900)' }}>₹{o.total.toLocaleString('en-IN')}</span>
                  <Link to={`/orders/${o.id}/track`}><button className="btn btn-outline btn-sm">Track</button></Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'profile' && (
          <div className="admin-card" style={{ maxWidth: 560 }}>
            <h2 className="heading-lg" style={{ marginBottom: '1.5rem' }}>Profile Details</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div><label className="label">Name</label><input className="input" defaultValue={user.name} /></div>
              <div><label className="label">Email</label><input className="input" type="email" defaultValue={user.email} /></div>
              <div><label className="label">Phone</label><input className="input" defaultValue={user.phone} /></div>
              <button className="btn btn-primary" style={{ alignSelf: 'flex-start', marginTop: '0.5rem' }}>Save Changes</button>
            </div>
          </div>
        )}

        {tab === 'addresses' && (
          <div>
            <div className="admin-card" style={{ maxWidth: 560, marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ fontWeight: 650, color: 'var(--navy-700)' }}>Home Address</p>
                  <p className="body-sm">123, Tech Park Road, Atrara, Hapur-Meerut, 245206</p>
                </div>
                <span className="badge badge-navy">Default</span>
              </div>
            </div>
            <button className="btn btn-outline" style={{ marginTop: '0.5rem' }}>+ Add New Address</button>
          </div>
        )}
      </div>
    </div>
  );
}
