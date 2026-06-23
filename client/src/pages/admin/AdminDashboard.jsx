import React from 'react';
import AdminLayout from '../../components/AdminLayout';

function StatIcon({ type }) {
  const icons = {
    leads: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2',
    programs: 'M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z',
    placements: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z',
    products: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4',
  };
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d={icons[type]} />
    </svg>
  );
}

const STATS = [
  { type: 'leads', label: 'Total Enquiries', value: '142', change: '+12 this week', color: 'var(--cyan-500)' },
  { type: 'programs', label: 'Active Programs', value: '3', change: 'All running', color: 'var(--navy-700)' },
  { type: 'placements', label: 'Placements', value: '89', change: '+5 this month', color: '#059669' },
  { type: 'products', label: 'Products Listed', value: '24', change: '6 categories', color: '#7c3aed' },
];

const RECENT_LEADS = [
  { name: 'Rahul Sharma', email: 'rahul@email.com', phone: '9876543210', program: '15-Day Certificate', date: '18 Jun 2026', status: 'New' },
  { name: 'Priya Nair', email: 'priya@email.com', phone: '9123456789', program: 'Drone Lab Setup', date: '17 Jun 2026', status: 'Contacted' },
  { name: 'Amit Kumar', email: 'amit@email.com', phone: '9988776655', program: 'Diploma UAV Eng.', date: '17 Jun 2026', status: 'New' },
  { name: 'Sunita Reddy', email: 'sunita@email.com', phone: '9871234560', program: '7-Day Certificate', date: '16 Jun 2026', status: 'Converted' },
  { name: 'Vijay Patel', email: 'vijay@email.com', phone: '9654321087', program: 'Corporate Training', date: '15 Jun 2026', status: 'New' },
];

const STATUS_COLOR = { New: '#2563eb', Contacted: '#d97706', Converted: '#059669', Closed: '#6b7280' };

const QUICK = [
  { iconD: 'M12 4v16m8-8H4', label: 'Add New Program', href: '/admin/programs' },
  { iconD: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4', label: 'Manage Products', href: '/admin/products' },
  { iconD: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2', label: 'View All Leads', href: '/admin/leads' },
];

export default function AdminDashboard() {
  return (
    <AdminLayout title="Dashboard">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1.25rem', marginBottom: '2rem' }} className="stats-grid">
        {STATS.map(s => (
          <div key={s.label} className="admin-stat-card">
            <div style={{ width: 44, height: 44, borderRadius: 12, background: s.color + '18', display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color, flexShrink: 0 }}>
              <StatIcon type={s.type} />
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
          <a href="/admin/leads" style={{ fontSize: '0.8125rem', color: 'var(--cyan-600)', fontWeight: 600 }}>View All</a>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="admin-table">
            <thead><tr><th>Name</th><th>Contact</th><th>Program / Service</th><th>Date</th><th>Status</th></tr></thead>
            <tbody>
              {RECENT_LEADS.map(l => (
                <tr key={l.email}>
                  <td style={{ fontWeight: 600 }}>{l.name}</td>
                  <td><p>{l.email}</p><p style={{ color: 'var(--ink-400)', fontSize: '0.8rem' }}>{l.phone}</p></td>
                  <td>{l.program}</td>
                  <td>{l.date}</td>
                  <td>
                    <span style={{ background: STATUS_COLOR[l.status] + '18', color: STATUS_COLOR[l.status], border: `1px solid ${STATUS_COLOR[l.status]}30`, borderRadius: 100, padding: '0.2rem 0.75rem', fontSize: '0.75rem', fontWeight: 600 }}>
                      {l.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1rem', marginTop: '1.5rem' }} className="quick-grid">
        {QUICK.map(q => (
          <a key={q.label} href={q.href} style={{ background: 'var(--white)', border: '1px solid var(--ink-100)', borderRadius: 12, padding: '1.25rem', display: 'flex', gap: '0.75rem', alignItems: 'center', transition: 'all 0.15s', textDecoration: 'none' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--navy-700)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(30,53,128,0.1)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--ink-100)'; e.currentTarget.style.boxShadow = 'none'; }}>
            <div style={{ color: 'var(--navy-700)', flexShrink: 0 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={q.iconD} /></svg>
            </div>
            <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--navy-700)' }}>{q.label}</span>
          </a>
        ))}
      </div>
      <style>{`@media(max-width:900px){.quick-grid{grid-template-columns:1fr!important;}}`}</style>
    </AdminLayout>
  );
}
