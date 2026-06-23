import React, { useState } from 'react';
import AdminLayout from '../../components/AdminLayout';

const INIT = [
  { id: 1, studentName: 'Rohan Deshmukh', program: 'Diploma in UAV Engineering', company: 'Javiat Aerospace', role: 'UAV Autopilot Engineer', CTC: '8.4 LPA', status: 'Placed' },
  { id: 2, studentName: 'Aditi Verma', program: '15-Day Certificate', company: 'Aarav Unmanned Systems', role: 'Drone Pilot & Surveyor', CTC: '6.2 LPA', status: 'Placed' },
  { id: 3, studentName: 'Karan Malhotra', program: 'Diploma in UAV Engineering', company: 'Skye Air Mobility', role: 'UAV Hardware Designer', CTC: '9.0 LPA', status: 'Placed' },
  { id: 4, studentName: 'Sneha Patel', program: '15-Day Certificate', company: 'IdeaForge', role: 'Drone Test Engineer', CTC: '7.5 LPA', status: 'Selected' },
];

const EMPTY = { studentName: '', program: 'Diploma in UAV Engineering', company: '', role: '', CTC: '', status: 'Placed' };

export default function AdminPlacements() {
  const [placements, setPlacements] = useState(INIT);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(EMPTY);

  const openAdd = () => { setForm(EMPTY); setModal('add'); };
  const openEdit = (p) => { setForm({ ...p }); setModal(p); };

  const save = () => {
    if (modal === 'add') {
      setPlacements(prev => [...prev, { ...form, id: Date.now() }]);
    } else {
      setPlacements(prev => prev.map(p => p.id === modal.id ? { ...form, id: modal.id } : p));
    }
    setModal(null);
  };

  const del = (id) => setPlacements(prev => prev.filter(p => p.id !== id));
  const f = (k) => (e) => setForm(prev => ({ ...prev, [k]: e.target.value }));

  return (
    <AdminLayout title="Student Placements">
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.5rem' }}>
        <button className="btn btn-primary" onClick={openAdd}>+ Add Placement Record</button>
      </div>

      <div className="admin-card" style={{ padding: 0, overflow: 'hidden' }}>
        <table className="admin-table">
          <thead>
            <tr><th>Student Name</th><th>Training Program</th><th>Hiring Company</th><th>Role Offered</th><th>CTC Offered</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {placements.map(p => (
              <tr key={p.id}>
                <td style={{ fontWeight: 600 }}>{p.studentName}</td>
                <td style={{ fontSize: '0.8125rem' }}>{p.program}</td>
                <td style={{ fontWeight: 550, color: 'var(--navy-700)' }}>{p.company}</td>
                <td style={{ fontSize: '0.8125rem', color: 'var(--ink-500)' }}>{p.role}</td>
                <td style={{ fontWeight: 600 }}>{p.CTC}</td>
                <td>
                  <span className={`badge ${p.status === 'Placed' ? 'badge-green' : 'badge-cyan'}`}>
                    {p.status}
                  </span>
                </td>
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
              <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--navy-700)' }}>{modal === 'add' ? 'Add Placement' : 'Edit Placement'}</h2>
              <button onClick={() => setModal(null)} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--ink-400)' }}>×</button>
            </div>
            <div style={{ display: 'grid', gap: '1rem' }}>
              {[
                { l: 'Student Name', k: 'studentName', ph: 'e.g. Rohan Deshmukh' },
                { l: 'Hiring Company', k: 'company', ph: 'e.g. Javiat Aerospace' },
                { l: 'Role Offered', k: 'role', ph: 'e.g. UAV Flight Control Engineer' },
                { l: 'CTC Offered', k: 'CTC', ph: 'e.g. 8.4 LPA' },
              ].map(({ l, k, ph }) => (
                <div key={k}>
                  <label className="label">{l}</label>
                  <input className="input" type="text" placeholder={ph} value={form[k]} onChange={f(k)} />
                </div>
              ))}
              <div>
                <label className="label">Training Program</label>
                <select className="input" value={form.program} onChange={f('program')}>
                  {['7-Day Certificate', '15-Day Certificate', 'Diploma in UAV Engineering', 'Custom Corporate Training'].map(p => <option key={p}>{p}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Status</label>
                <select className="input" value={form.status} onChange={f('status')}>
                  {['Placed', 'Selected', 'Offered'].map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
              <button className="btn btn-primary" style={{ flex: 1 }} onClick={save}>Save Record</button>
              <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => setModal(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
