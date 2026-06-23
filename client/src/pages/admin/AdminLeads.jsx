import React, { useState } from 'react';
import AdminLayout from '../../components/AdminLayout';

const INIT_LEADS = [
  { id: 1, name: 'Rahul Sharma', email: 'rahul@email.com', phone: '9876543210', program: '15-Day Certificate', date: '2026-06-18', status: 'New', message: 'Interested in professional training.' },
  { id: 2, name: 'Priya Nair', email: 'priya@email.com', phone: '9123456789', program: 'Drone Lab Setup', date: '2026-06-17', status: 'Contacted', message: 'Need lab for college.' },
  { id: 3, name: 'Amit Kumar', email: 'amit@email.com', phone: '9988776655', program: 'Diploma UAV Eng.', date: '2026-06-17', status: 'New', message: 'Engineering background, want full diploma.' },
  { id: 4, name: 'Sunita Reddy', email: 'sunita@email.com', phone: '9871234560', program: '7-Day Certificate', date: '2026-06-16', status: 'Converted', message: 'Beginner, wants basic training.' },
  { id: 5, name: 'Vijay Patel', email: 'vijay@email.com', phone: '9654321087', program: 'Corporate Training', date: '2026-06-15', status: 'New', message: 'Team of 10, need corporate program.' },
];

const STATUSES = ['New', 'Contacted', 'Converted', 'Closed'];
const STATUS_COLOR = { New: '#2563eb', Contacted: '#d97706', Converted: '#059669', Closed: '#6b7280' };

export default function AdminLeads() {
  const [leads, setLeads] = useState(INIT_LEADS);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);

  const filtered = leads.filter(l =>
    (filter === 'All' || l.status === filter) &&
    (l.name.toLowerCase().includes(search.toLowerCase()) || l.email.toLowerCase().includes(search.toLowerCase()))
  );

  const updateStatus = (id, status) => {
    setLeads(prev => prev.map(l => l.id === id ? { ...l, status } : l));
    if (selected?.id === id) setSelected(prev => ({ ...prev, status }));
  };

  const deleteLead = (id) => {
    setLeads(prev => prev.filter(l => l.id !== id));
    setSelected(null);
  };

  return (
    <AdminLayout title="Enquiries & Leads">
      {/* Toolbar */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <input className="input" style={{ maxWidth: 280 }} placeholder="Search by name or email..." value={search} onChange={e => setSearch(e.target.value)} />
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {['All', ...STATUSES].map(s => (
            <button key={s} className={`btn btn-sm ${filter === s ? 'btn-primary' : 'btn-outline'}`} onClick={() => setFilter(s)}>{s}</button>
          ))}
        </div>
        <span style={{ fontSize: '0.875rem', color: 'var(--ink-400)', marginLeft: 'auto' }}>{filtered.length} records</span>
      </div>

      <div className="admin-card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table className="admin-table">
            <thead>
              <tr><th>Name</th><th>Contact</th><th>Program/Service</th><th>Date</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filtered.map(l => (
                <tr key={l.id}>
                  <td><span style={{ fontWeight: 600, cursor: 'pointer', color: 'var(--navy-700)' }} onClick={() => setSelected(l)}>{l.name}</span></td>
                  <td>
                    <p style={{ fontSize: '0.875rem' }}>{l.email}</p>
                    <p style={{ fontSize: '0.8rem', color: 'var(--ink-400)' }}>{l.phone}</p>
                  </td>
                  <td>{l.program}</td>
                  <td style={{ whiteSpace: 'nowrap' }}>{l.date}</td>
                  <td>
                    <select
                      value={l.status}
                      onChange={e => updateStatus(l.id, e.target.value)}
                      style={{ fontSize: '0.8rem', fontWeight: 600, color: STATUS_COLOR[l.status], background: STATUS_COLOR[l.status] + '15', border: `1px solid ${STATUS_COLOR[l.status]}30`, borderRadius: 100, padding: '0.2rem 0.75rem', cursor: 'pointer' }}
                    >
                      {STATUSES.map(s => <option key={s}>{s}</option>)}
                    </select>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="btn btn-outline btn-sm" onClick={() => setSelected(l)}>View</button>
                      <button className="btn btn-sm" style={{ background: '#fee2e2', color: '#dc2626', border: '1px solid #fecaca' }} onClick={() => deleteLead(l.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--navy-700)', fontSize: '1.25rem' }}>Lead Details</h2>
              <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--ink-400)' }}>×</button>
            </div>
            {[
              { l: 'Name', v: selected.name },
              { l: 'Email', v: selected.email },
              { l: 'Phone', v: selected.phone },
              { l: 'Program/Service', v: selected.program },
              { l: 'Date', v: selected.date },
              { l: 'Message', v: selected.message },
            ].map(f => (
              <div key={f.l} style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--ink-100)' }}>
                <p style={{ width: 140, fontWeight: 600, fontSize: '0.875rem', color: 'var(--ink-400)', flexShrink: 0 }}>{f.l}</p>
                <p style={{ fontSize: '0.9375rem', color: 'var(--ink-700)' }}>{f.v}</p>
              </div>
            ))}
            <div style={{ marginBottom: '1.5rem' }}>
              <label className="label">Update Status</label>
              <select className="input" value={selected.status} onChange={e => updateStatus(selected.id, e.target.value)}>
                {STATUSES.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href={`mailto:${selected.email}`} className="btn btn-primary" style={{ flex: 1, textAlign: 'center' }}>Send Email</a>
              <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => setSelected(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
