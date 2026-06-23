import React, { useState } from 'react';
import EduAdminLayout from '../../components/EduAdminLayout';

const DATA = [
  { id: 1, name: 'Rahul Sharma', email: 'rahul@email.com', phone: '9876543210', program: '15-Day Certificate', status: 'New', date: '20 Jun 2026' },
  { id: 2, name: 'Priya Menon', email: 'priya@email.com', phone: '9123456789', program: 'Diploma in UAV', status: 'Contacted', date: '19 Jun 2026' },
  { id: 3, name: 'Amit Verma', email: 'amit@email.com', phone: '9988776655', program: 'School Training', status: 'Enrolled', date: '18 Jun 2026' },
  { id: 4, name: 'Sunita Reddy', email: 'sunita@email.com', phone: '9871234560', program: '7-Day Certificate', status: 'New', date: '17 Jun 2026' },
  { id: 5, name: 'Kiran Patel', email: 'kiran@email.com', phone: '9654321087', program: 'Corporate Workshop', status: 'Follow-Up', date: '16 Jun 2026' },
];
const SC = { New: '#2563eb', Contacted: '#d97706', Enrolled: '#059669', 'Follow-Up': '#7c3aed', 'Not Interested': '#6b7280' };

export default function EduEnquiries() {
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? DATA : DATA.filter(d => d.status === filter);

  return (
    <EduAdminLayout title="Enquiry Management">
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        {['All', 'New', 'Contacted', 'Enrolled', 'Follow-Up'].map(s => (
          <button key={s} className={`btn btn-sm ${filter === s ? 'btn-primary' : 'btn-outline'}`} onClick={() => setFilter(s)}>{s}</button>
        ))}
        <button className="btn btn-outline btn-sm" style={{ marginLeft: 'auto' }}>Export CSV</button>
      </div>
      <div className="admin-card">
        <table className="admin-table">
          <thead><tr><th>Name</th><th>Contact</th><th>Program</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {filtered.map(r => (
              <tr key={r.id}>
                <td style={{ fontWeight: 600 }}>{r.name}</td>
                <td><p>{r.email}</p><p style={{ color: 'var(--ink-400)', fontSize: '0.8rem' }}>{r.phone}</p></td>
                <td>{r.program}</td>
                <td>{r.date}</td>
                <td><span style={{ background: (SC[r.status]||'#6b7280')+'18', color: SC[r.status]||'#6b7280', padding: '0.2rem 0.75rem', borderRadius: 100, fontSize: '0.75rem', fontWeight: 600 }}>{r.status}</span></td>
                <td><button className="btn btn-ghost btn-sm">View</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </EduAdminLayout>
  );
}
