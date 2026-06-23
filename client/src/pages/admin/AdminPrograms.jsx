import React, { useState } from 'react';
import AdminLayout from '../../components/AdminLayout';

const INIT = [
  { id: 1, title: '7-Day Certificate', level: 'Foundation', duration: '7 Days / 56 Hours', price: 8500, seats: 15, enrolled: 8, status: 'Active', nextBatch: 'July 5, 2026' },
  { id: 2, title: '15-Day Certificate', level: 'Professional', duration: '15 Days / 120 Hours', price: 18000, seats: 12, enrolled: 10, status: 'Active', nextBatch: 'July 10, 2026' },
  { id: 3, title: 'Diploma in UAV Engineering', level: 'Advanced', duration: '6 Months / 600+ Hrs', price: 65000, seats: 8, enrolled: 5, status: 'Active', nextBatch: 'August 1, 2026' },
];

const EMPTY = { title: '', level: 'Foundation', duration: '', price: '', seats: '', enrolled: 0, status: 'Active', nextBatch: '' };

export default function AdminPrograms() {
  const [programs, setPrograms] = useState(INIT);
  const [modal, setModal] = useState(null); // null | 'add' | program obj
  const [form, setForm] = useState(EMPTY);

  const openAdd = () => { setForm(EMPTY); setModal('add'); };
  const openEdit = (p) => { setForm({ ...p }); setModal(p); };

  const save = () => {
    if (modal === 'add') {
      setPrograms(prev => [...prev, { ...form, id: Date.now(), price: +form.price, seats: +form.seats }]);
    } else {
      setPrograms(prev => prev.map(p => p.id === modal.id ? { ...form, id: modal.id, price: +form.price, seats: +form.seats } : p));
    }
    setModal(null);
  };

  const del = (id) => setPrograms(prev => prev.filter(p => p.id !== id));

  const f = (k) => (e) => setForm(prev => ({ ...prev, [k]: e.target.value }));

  return (
    <AdminLayout title="Training Programs">
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.5rem' }}>
        <button className="btn btn-primary" onClick={openAdd}>+ Add Program</button>
      </div>

      <div className="admin-card" style={{ padding: 0, overflow: 'hidden' }}>
        <table className="admin-table">
          <thead>
            <tr><th>Program</th><th>Level</th><th>Duration</th><th>Price (₹)</th><th>Seats</th><th>Next Batch</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {programs.map(p => (
              <tr key={p.id}>
                <td style={{ fontWeight: 600 }}>{p.title}</td>
                <td><span className="badge badge-navy">{p.level}</span></td>
                <td style={{ fontSize: '0.8rem', color: 'var(--ink-400)' }}>{p.duration}</td>
                <td>₹{Number(p.price).toLocaleString()}</td>
                <td>{p.enrolled}/{p.seats}</td>
                <td style={{ whiteSpace: 'nowrap', fontSize: '0.8rem' }}>{p.nextBatch}</td>
                <td><span className="badge badge-green">{p.status}</span></td>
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
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--navy-700)' }}>{modal === 'add' ? 'Add Program' : 'Edit Program'}</h2>
              <button onClick={() => setModal(null)} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--ink-400)' }}>×</button>
            </div>
            <div style={{ display: 'grid', gap: '1rem' }}>
              {[
                { l: 'Program Title', k: 'title', ph: 'e.g. 7-Day Certificate' },
                { l: 'Duration', k: 'duration', ph: 'e.g. 7 Days / 56 Hours' },
                { l: 'Price (₹)', k: 'price', ph: 'e.g. 8500', type: 'number' },
                { l: 'Total Seats', k: 'seats', ph: 'e.g. 15', type: 'number' },
                { l: 'Next Batch Date', k: 'nextBatch', ph: 'e.g. July 5, 2026' },
              ].map(({ l, k, ph, type }) => (
                <div key={k}>
                  <label className="label">{l}</label>
                  <input className="input" type={type || 'text'} placeholder={ph} value={form[k]} onChange={f(k)} />
                </div>
              ))}
              <div>
                <label className="label">Level</label>
                <select className="input" value={form.level} onChange={f('level')}>
                  {['Foundation', 'Professional', 'Advanced'].map(l => <option key={l}>{l}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Status</label>
                <select className="input" value={form.status} onChange={f('status')}>
                  {['Active', 'Paused', 'Upcoming'].map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
              <button className="btn btn-primary" style={{ flex: 1 }} onClick={save}>Save Program</button>
              <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => setModal(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
