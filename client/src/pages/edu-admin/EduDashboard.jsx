import React from 'react';
import EduAdminLayout from '../../components/EduAdminLayout';

const STATS = [
  { label: 'Total Enquiries', value: '284', change: '+18 this week', color: '#7c3aed' },
  { label: 'Active Students', value: '156', change: '+12 this month', color: '#2563eb' },
  { label: 'Certificates Issued', value: '89', change: '3 pending', color: '#059669' },
  { label: 'Partner Schools', value: '12', change: '2 new proposals', color: '#d97706' },
];

const RECENT = [
  { name: 'Rahul Sharma', program: '15-Day Certificate', status: 'New', date: '20 Jun' },
  { name: 'Priya Menon', program: 'School Training - Batch 4', status: 'Enrolled', date: '19 Jun' },
  { name: 'Amit Verma', program: 'Diploma in UAV', status: 'Contacted', date: '18 Jun' },
  { name: 'Sunita Reddy', program: '7-Day Certificate', status: 'Enrolled', date: '17 Jun' },
  { name: 'Kiran Patel', program: 'Corporate Workshop', status: 'New', date: '16 Jun' },
];

const SC = { New: '#2563eb', Enrolled: '#059669', Contacted: '#d97706' };

export default function EduDashboard() {
  return (
    <EduAdminLayout title="Education Dashboard">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1.25rem', marginBottom: '2rem' }}>
        {STATS.map(s => (
          <div key={s.label} className="admin-stat-card">
            <div style={{ width: 44, height: 44, borderRadius: 12, background: s.color + '18', display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color, flexShrink: 0, fontWeight: 800, fontSize: '1.25rem', fontFamily: 'var(--font-display)' }}>
              {s.value.charAt(0)}
            </div>
            <div>
              <p style={{ fontSize: '0.75rem', color: 'var(--ink-400)', fontWeight: 500, marginBottom: '0.25rem' }}>{s.label}</p>
              <p style={{ fontSize: '1.75rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--navy-700)', lineHeight: 1 }}>{s.value}</p>
              <p style={{ fontSize: '0.75rem', color: s.color, marginTop: '0.25rem', fontWeight: 500 }}>{s.change}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="admin-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--navy-700)', fontFamily: 'var(--font-display)' }}>Recent Enquiries</h2>
        </div>
        <table className="admin-table">
          <thead><tr><th>Name</th><th>Program</th><th>Date</th><th>Status</th></tr></thead>
          <tbody>
            {RECENT.map(r => (
              <tr key={r.name}>
                <td style={{ fontWeight: 600 }}>{r.name}</td>
                <td>{r.program}</td>
                <td>{r.date}</td>
                <td><span style={{ background: (SC[r.status]||'#6b7280')+'18', color: SC[r.status]||'#6b7280', padding: '0.2rem 0.75rem', borderRadius: 100, fontSize: '0.75rem', fontWeight: 600 }}>{r.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </EduAdminLayout>
  );
}
