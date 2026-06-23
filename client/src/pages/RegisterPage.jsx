import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [error, setError] = useState('');

  const update = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) return setError('Passwords do not match');
    if (form.password.length < 6) return setError('Password must be at least 6 characters');
    setError('');
    const res = await register(form);
    if (res.success) navigate('/account');
    else setError(res.error);
  };

  return (
    <div style={{ paddingTop: 'var(--nav-h)', minHeight: '100vh', background: 'var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: '100%', maxWidth: 440, padding: '2rem' }}>
        <div className="admin-card" style={{ padding: '2.5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{ width: 56, height: 56, borderRadius: 14, background: 'var(--cyan-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8"><path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4-4v2m7-7a4 4 0 110 8 4 4 0 010-8z"/><path d="M19 8v6m3-3h-6"/></svg>
            </div>
            <h1 className="heading-xl">Create Account</h1>
            <p className="body-md" style={{ marginTop: '0.375rem' }}>Join the Prabhu Drone community</p>
          </div>

          {error && <div style={{ padding: '0.75rem 1rem', borderRadius: 8, background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', fontSize: '0.875rem', marginBottom: '1rem' }}>{error}</div>}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '1rem' }}><label className="label">Full Name</label><input className="input" value={form.name} onChange={e => update('name', e.target.value)} required /></div>
            <div style={{ marginBottom: '1rem' }}><label className="label">Email</label><input className="input" type="email" value={form.email} onChange={e => update('email', e.target.value)} required /></div>
            <div style={{ marginBottom: '1rem' }}><label className="label">Phone</label><input className="input" value={form.phone} onChange={e => update('phone', e.target.value)} placeholder="+91 98765 43210" /></div>
            <div style={{ marginBottom: '1rem' }}><label className="label">Password</label><input className="input" type="password" value={form.password} onChange={e => update('password', e.target.value)} required minLength={6} /></div>
            <div style={{ marginBottom: '1.5rem' }}><label className="label">Confirm Password</label><input className="input" type="password" value={form.confirm} onChange={e => update('confirm', e.target.value)} required /></div>
            <button className="btn btn-primary btn-lg" style={{ width: '100%' }} type="submit">Create Account</button>
          </form>

          <div style={{ margin: '1.5rem 0', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ flex: 1, height: '1px', background: 'var(--ink-100)' }} />
            <span style={{ fontSize: '0.75rem', color: 'var(--ink-300)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Or register with</span>
            <div style={{ flex: 1, height: '1px', background: 'var(--ink-100)' }} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <button 
              className="btn btn-outline btn-sm" 
              type="button"
              onClick={async () => {
                const res = await register({ name: 'Google User', email: 'google@user.com', phone: '', password: 'socialuser' });
                if (res.success) navigate('/account');
              }}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24"><path fill="#EA4335" d="M12.24 10.285V14.4h6.887c-.648 2.428-2.519 4.114-5.136 4.114-3.478 0-6.3-2.822-6.3-6.3s2.822-6.3 6.3-6.3c1.63 0 3.11.63 4.23 1.644l3.14-3.14C19.16 2.43 15.93 1.2 12.24 1.2c-5.96 0-10.8 4.84-10.8 10.8s4.84 10.8 10.8 10.8c5.67 0 10.45-3.87 10.45-10.8 0-.6-.05-1.2-.15-1.715H12.24z"/></svg>
              Google
            </button>
            <button 
              className="btn btn-outline btn-sm" 
              type="button"
              onClick={async () => {
                const res = await register({ name: 'Facebook User', email: 'facebook@user.com', phone: '', password: 'socialuser' });
                if (res.success) navigate('/account');
              }}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24"><path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              Facebook
            </button>
          </div>
          <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem', color: 'var(--ink-400)' }}>
            Already have an account? <Link to="/login" style={{ color: 'var(--cyan-600)', fontWeight: 600 }}>Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
