import React, { useState } from 'react';
import AdminLayout from '../../components/AdminLayout';

const INIT = [
  { id: 1, institution: 'Aharada Institute of Technology', location: 'Bengaluru, Karnataka', type: 'Advanced Research Lab', status: 'Completed', date: 'March 2026', size: '1200 sq ft' },
  { id: 2, institution: 'St. Xavier College of Engineering', location: 'Mumbai, Maharashtra', type: 'STEM Drone Lab', status: 'In Progress', date: 'July 2026', size: '800 sq ft' },
  { id: 3, institution: 'Vellore Tech University', location: 'Vellore, Tamil Nadu', type: 'Aerodynamics & Testing Lab', status: 'Completed', date: 'January 2026', size: '1500 sq ft' },
];

const EMPTY = { institution: '', location: '', type: 'STEM Drone Lab', status: 'Completed', date: '', size: '' };

export default function AdminLabs() {
  const [labs, setLabs] = useState(INIT);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(EMPTY);

  const openAdd = () => { setForm(EMPTY); setModal('add'); };
  const openEdit = (l) => { setForm({ ...l }); setModal(l); };

  const save = () => {
    if (modal === 'add') {
      setLabs(prev => [...prev, { ...form, id: Date.now() }]);
    } else {
      setLabs(prev => prev.map(l => l.id === modal.id ? { ...form, id: modal.id } : l));
    }
    setModal(null);
  };

  const del = (id) => setLabs(prev => prev.filter(l => l.id !== id));
  const f = (k) => (e) => setForm(prev => ({ ...prev, [k]: e.target.value }));

  return (
    <AdminLayout title="Drone Labs Setup">
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.5rem' }}>
        <button className="btn btn-primary" onClick={openAdd}>+ Add Drone Lab</button>
      </div>

      <div className="admin-card" style={{ padding: 0, overflow: 'hidden' }}>
        <table className="admin-table">
          <thead>
            <tr><th>Institution</th><th>Location</th><th>Lab Type</th><th>Lab Size</th><th>Launch Date</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {labs.map(l => (
              <tr key={l.id}>
                <td style={{ fontWeight: 600 }}>{l.institution}</td>
                <td style={{ fontSize: '0.8125rem' }}>{l.location}</td>
                <td><span className="badge badge-navy">{l.type}</span></td>
                <td style={{ fontSize: '0.8125rem', color: 'var(--ink-500)' }}>{l.size}</td>
                <td style={{ fontSize: '0.8125rem' }}>{l.date}</td>
                <td>
                  <span className={`badge ${l.status === 'Completed' ? 'badge-green' : 'badge-amber'}`}>
                    {l.status}
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn btn-outline btn-sm" onClick={() => openEdit(l)}>Edit</button>
                    <button className="btn btn-sm" style={{ background: '#fee2e2', color: '#dc2626', border: '1px solid #fecaca' }} onClick={() => del(l.id)}>Del</button>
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
              <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--navy-700)' }}>{modal === 'add' ? 'Add Drone Lab' : 'Edit Drone Lab'}</h2>
              <button onClick={() => setModal(null)} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--ink-400)' }}>×</button>
            </div>
            <div style={{ display: 'grid', gap: '1rem' }}>
              {[
                { l: 'Institution Name', k: 'institution', ph: 'e.g. Aharada Institute' },
                { l: 'Location', k: 'location', ph: 'e.g. Bengaluru, Karnataka' },
                { l: 'Lab Size', k: 'size', ph: 'e.g. 1000 sq ft' },
                { l: 'Launch Date', k: 'date', ph: 'e.g. July 2026' },
              ].map(({ l, k, ph }) => (
                <div key={k}>
                  <label className="label">{l}</label>
                  <input className="input" type="text" placeholder={ph} value={form[k]} onChange={f(k)} />
                </div>
              ))}
              <div>
                <label className="label">Lab Type</label>
                <select className="input" value={form.type} onChange={f('type')}>
                  {['STEM Drone Lab', 'Advanced Research Lab', 'Aerodynamics & Testing Lab'].map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Status</label>
                <select className="input" value={form.status} onChange={f('status')}>
                  {['Completed', 'In Progress', 'Planning'].map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
              <button className="btn btn-primary" style={{ flex: 1 }} onClick={save}>Save Drone Lab</button>
              <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => setModal(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
