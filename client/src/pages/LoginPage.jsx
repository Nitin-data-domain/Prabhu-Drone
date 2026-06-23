import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const res = await login(email, password);
    setLoading(false);
    if (res.success) navigate('/account');
    else setError(res.error);
  };

  return (
    <div style={{ paddingTop: 'var(--nav-h)', minHeight: '100vh', background: 'var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: '100%', maxWidth: 440, padding: '2rem' }}>
        <div className="admin-card" style={{ padding: '2.5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{ width: 56, height: 56, borderRadius: 14, background: 'var(--navy-700)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8"><circle cx="12" cy="12" r="2"/><path d="M12 10V7M12 17v-3M10 12H7M17 12h-3"/><circle cx="7" cy="7" r="1.5"/><circle cx="17" cy="7" r="1.5"/></svg>
            </div>
            <h1 className="heading-xl">Welcome Back</h1>
            <p className="body-md" style={{ marginTop: '0.375rem' }}>Sign in to your Prabhu Drone account</p>
          </div>

          {error && <div style={{ padding: '0.75rem 1rem', borderRadius: 8, background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', fontSize: '0.875rem', marginBottom: '1rem' }}>{error}</div>}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '1rem' }}>
              <label className="label">Email</label>
              <input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required />
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <label className="label">Password</label>
              <input className="input" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required minLength={4} />
            </div>
            <button className="btn btn-primary btn-lg" style={{ width: '100%' }} type="submit" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div style={{ margin: '1.5rem 0', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ flex: 1, height: '1px', background: 'var(--ink-100)' }} />
            <span style={{ fontSize: '0.75rem', color: 'var(--ink-300)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Or continue with</span>
            <div style={{ flex: 1, height: '1px', background: 'var(--ink-100)' }} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <button 
              className="btn btn-outline btn-sm" 
              type="button"
              onClick={async () => {
                setLoading(true);
                const res = await login('demo@prabhu.in', 'demo123'); // OAuth Mock
                setLoading(false);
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
                setLoading(true);
                const res = await login('demo@prabhu.in', 'demo123'); // OAuth Mock
                setLoading(false);
                if (res.success) navigate('/account');
              }}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24"><path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              Facebook
            </button>
          </div>

          <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem', color: 'var(--ink-400)' }}>
            Don't have an account? <Link to="/register" style={{ color: 'var(--cyan-600)', fontWeight: 600 }}>Create one</Link>
          </p>
          <p style={{ textAlign: 'center', marginTop: '0.5rem', fontSize: '0.75rem', color: 'var(--ink-300)' }}>
            Demo: demo@prabhu.in / any 4+ char password
          </p>
        </div>
      </div>
    </div>
  );
}
