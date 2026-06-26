import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/AdminLayout';

const API_BASE = '/api/programs/admin/';

const EMPTY = { title: '', program_type: 'certificate', level: 'foundation', duration: '', duration_hours: '', base_price: '', seats: 15, enrolled: 0, status: 'Active', next_batch: '', description: '', highlights: [], badge: '', badge_color: '#00b4d8', is_featured: false, is_active: true };

export default function AdminPrograms() {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null); // null | 'add' | program obj
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [filterType, setFilterType] = useState('all');

  // Fetch programs from API
  const fetchPrograms = async () => {
    setLoading(true);
    try {
      const url = filterType === 'all' ? API_BASE : `${API_BASE}?type=${filterType}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        setPrograms(data);
      } else {
        setError('Failed to load programs');
      }
    } catch (err) {
      setError('Could not connect to server. Please ensure the backend is running.');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchPrograms();
  }, [filterType]);

  const openAdd = () => { setForm(EMPTY); setError(''); setModal('add'); };
  const openEdit = (p) => {
    setForm({
      ...p,
      highlights: Array.isArray(p.highlights) ? p.highlights : [],
    });
    setError('');
    setModal(p);
  };

  const save = async () => {
    setSaving(true);
    setError('');
    try {
      const payload = {
        ...form,
        base_price: parseFloat(form.base_price) || 0,
        seats: parseInt(form.seats) || 15,
        enrolled: parseInt(form.enrolled) || 0,
      };

      let res;
      if (modal === 'add') {
        res = await fetch(API_BASE, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      } else {
        res = await fetch(`${API_BASE}${modal.id}/`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      }

      if (res.ok) {
        setModal(null);
        fetchPrograms();
      } else {
        const errData = await res.json().catch(() => ({}));
        setError(JSON.stringify(errData) || 'Failed to save program');
      }
    } catch (err) {
      setError('Network error. Please check the backend server.');
    }
    setSaving(false);
  };

  const del = async (id) => {
    if (!confirm('Are you sure you want to delete this program?')) return;
    try {
      const res = await fetch(`${API_BASE}${id}/`, { method: 'DELETE' });
      if (res.ok || res.status === 204) {
        fetchPrograms();
      } else {
        setError('Failed to delete program');
      }
    } catch (err) {
      setError('Network error');
    }
  };

  const f = (k) => (e) => setForm(prev => ({ ...prev, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const [highlightInput, setHighlightInput] = useState('');
  const addHighlight = () => {
    if (!highlightInput.trim()) return;
    setForm(prev => ({ ...prev, highlights: [...(prev.highlights || []), highlightInput.trim()] }));
    setHighlightInput('');
  };
  const removeHighlight = (idx) => {
    setForm(prev => ({ ...prev, highlights: prev.highlights.filter((_, i) => i !== idx) }));
  };

  return (
    <AdminLayout title="Training Programs">
      {/* Filter + Add Button Row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {[
            { label: 'All', value: 'all' },
            { label: 'Certificate', value: 'certificate' },
            { label: 'School', value: 'school' },
          ].map(tab => (
            <button
              key={tab.value}
              className={`btn btn-sm ${filterType === tab.value ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setFilterType(tab.value)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <button className="btn btn-primary" onClick={openAdd}>+ Add Program</button>
      </div>

      {error && (
        <div style={{ background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', padding: '0.75rem 1rem', borderRadius: '8px', marginBottom: '1rem', fontSize: '0.875rem' }}>
          {error}
        </div>
      )}

      <div className="admin-card" style={{ padding: 0, overflow: 'hidden' }}>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Program</th>
              <th>Type</th>
              <th>Level</th>
              <th>Duration</th>
              <th>Price (₹)</th>
              <th>Seats</th>
              <th>Next Batch</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={9} style={{ textAlign: 'center', padding: '2rem', color: 'var(--ink-400)' }}>Loading programs...</td></tr>
            ) : programs.length === 0 ? (
              <tr><td colSpan={9} style={{ textAlign: 'center', padding: '2rem', color: 'var(--ink-400)' }}>No programs found. Click "+ Add Program" to create one.</td></tr>
            ) : programs.map(p => (
              <tr key={p.id}>
                <td style={{ fontWeight: 600 }}>{p.title}</td>
                <td><span className={`badge ${p.program_type === 'school' ? 'badge-cyan' : 'badge-navy'}`}>{p.program_type === 'school' ? 'School' : 'Certificate'}</span></td>
                <td><span className="badge badge-navy">{p.level}</span></td>
                <td style={{ fontSize: '0.8rem', color: 'var(--ink-400)' }}>{p.duration}{p.duration_hours ? ` / ${p.duration_hours}` : ''}</td>
                <td>₹{typeof p.base_price === 'string' ? p.base_price : Number(p.base_price).toLocaleString()}</td>
                <td>{p.enrolled || 0}/{p.seats || 0}</td>
                <td style={{ whiteSpace: 'nowrap', fontSize: '0.8rem' }}>{p.next_batch || '—'}</td>
                <td><span className={`badge ${p.is_active ? 'badge-green' : 'badge-navy'}`}>{p.is_active ? 'Active' : 'Inactive'}</span></td>
                <td>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn btn-outline btn-sm" onClick={() => openEdit(p)}>Edit</button>
                    <button className="btn btn-sm" style={{ background: '#fee2e2', color: '#dc2626', border: '1px solid #fecaca' }} onClick={() => del(p.id)}>Del</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()} style={{ maxWidth: '600px', maxHeight: '85vh', overflow: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--navy-700)' }}>{modal === 'add' ? 'Add Program' : 'Edit Program'}</h2>
              <button onClick={() => setModal(null)} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--ink-400)' }}>×</button>
            </div>

            {error && (
              <div style={{ background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', padding: '0.5rem 0.75rem', borderRadius: '6px', marginBottom: '1rem', fontSize: '0.8rem' }}>
                {error}
              </div>
            )}

            <div style={{ display: 'grid', gap: '1rem' }}>
              {[
                { l: 'Program Title', k: 'title', ph: 'e.g. 7-Day Certificate' },
                { l: 'Duration', k: 'duration', ph: 'e.g. 7 Days' },
                { l: 'Contact Hours', k: 'duration_hours', ph: 'e.g. 56 Hours' },
                { l: 'Price (₹)', k: 'base_price', ph: 'e.g. 8500', type: 'number' },
                { l: 'Total Seats', k: 'seats', ph: 'e.g. 15', type: 'number' },
                { l: 'Enrolled', k: 'enrolled', ph: '0', type: 'number' },
                { l: 'Next Batch Date', k: 'next_batch', ph: 'e.g. July 5, 2026' },
                { l: 'Badge Label', k: 'badge', ph: 'e.g. Foundation' },
                { l: 'Badge Color (Hex)', k: 'badge_color', ph: '#00b4d8' },
              ].map(({ l, k, ph, type }) => (
                <div key={k}>
                  <label className="label">{l}</label>
                  <input className="input" type={type || 'text'} placeholder={ph} value={form[k] || ''} onChange={f(k)} />
                </div>
              ))}

              <div>
                <label className="label">Program Type</label>
                <select className="input" value={form.program_type} onChange={f('program_type')}>
                  <option value="certificate">Certificate Program</option>
                  <option value="school">School Training</option>
                </select>
              </div>

              <div>
                <label className="label">Level</label>
                <select className="input" value={form.level} onChange={f('level')}>
                  {['foundation', 'intermediate', 'advanced'].map(l => <option key={l} value={l}>{l.charAt(0).toUpperCase() + l.slice(1)}</option>)}
                </select>
              </div>

              <div>
                <label className="label">Description</label>
                <textarea className="input" rows={3} placeholder="Program description..." value={form.description || ''} onChange={f('description')} style={{ resize: 'vertical' }} />
              </div>

              <div>
                <label className="label">Curriculum Highlights</label>
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <input className="input" placeholder="Add a highlight..." value={highlightInput} onChange={e => setHighlightInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addHighlight())} style={{ flex: 1 }} />
                  <button className="btn btn-outline btn-sm" type="button" onClick={addHighlight}>Add</button>
                </div>
                {form.highlights && form.highlights.length > 0 && (
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: '4px', listStyle: 'none', padding: 0 }}>
                    {form.highlights.map((h, i) => (
                      <li key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8125rem', color: 'var(--ink-600)', background: 'var(--surface)', padding: '0.375rem 0.625rem', borderRadius: '6px' }}>
                        <span>• {h}</span>
                        <button onClick={() => removeHighlight(i)} style={{ background: 'none', border: 'none', color: '#dc2626', cursor: 'pointer', fontSize: '1rem' }}>×</button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--ink-600)' }}>
                  <input type="checkbox" checked={form.is_featured || false} onChange={f('is_featured')} />
                  Featured Program
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--ink-600)' }}>
                  <input type="checkbox" checked={form.is_active !== false} onChange={f('is_active')} />
                  Published
                </label>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
              <button className="btn btn-primary" style={{ flex: 1 }} onClick={save} disabled={saving}>
                {saving ? 'Saving...' : 'Save Program'}
              </button>
              <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => setModal(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
