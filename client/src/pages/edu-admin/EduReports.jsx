import React from 'react';
import EduAdminLayout from '../../components/EduAdminLayout';

const REPORTS = [
  { label: 'Total Revenue (Training)', value: '₹18,45,000', change: '+22% vs last quarter' },
  { label: 'Students Enrolled (Q2)', value: '67', change: '+15 vs Q1' },
  { label: 'Avg. Batch Size', value: '12', change: 'Optimal' },
  { label: 'Certificate Pass Rate', value: '94%', change: '+2% vs Q1' },
];

export default function EduReports() {
  return (
    <EduAdminLayout title="Reports & Analytics">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '1.25rem', marginBottom: '2rem' }}>
        {REPORTS.map(r => (
          <div key={r.label} className="admin-card">
            <p style={{ fontSize: '0.75rem', color: 'var(--ink-400)', fontWeight: 500, marginBottom: '0.5rem' }}>{r.label}</p>
            <p style={{ fontSize: '1.75rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--navy-700)', lineHeight: 1 }}>{r.value}</p>
            <p style={{ fontSize: '0.75rem', color: '#059669', marginTop: '0.375rem', fontWeight: 500 }}>{r.change}</p>
          </div>
        ))}
      </div>
      <div className="admin-card" style={{ padding: '3rem', textAlign: 'center' }}>
        <p style={{ color: 'var(--ink-400)', fontSize: '0.9375rem' }}>📊 Detailed charts and exportable reports will be available once connected to the backend.</p>
      </div>
    </EduAdminLayout>
  );
}
