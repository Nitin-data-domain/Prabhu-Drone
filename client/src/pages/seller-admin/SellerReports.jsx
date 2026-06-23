import React from 'react';
import SellerAdminLayout from '../../components/SellerAdminLayout';

const REPORTS = [
  { label: 'Total Revenue', value: '₹12,45,680', change: '+24% vs last month' },
  { label: 'Total Orders', value: '186', change: '+32 vs last month' },
  { label: 'Avg. Order Value', value: '₹6,697', change: '+8% improvement' },
  { label: 'GST Collected', value: '₹2,24,222', change: 'Q2 2026' },
];

const TOP_PRODUCTS = [
  { name: 'EduSTEM Kit V3', sold: 67, revenue: '₹6,02,933' },
  { name: 'PLA+ Filament', sold: 156, revenue: '₹1,24,644' },
  { name: 'Falcon X5 FPV', sold: 42, revenue: '₹10,49,958' },
  { name: 'Thrust Stand Pro', sold: 23, revenue: '₹8,04,977' },
];

export default function SellerReports() {
  return (
    <SellerAdminLayout title="Sales Reports">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1.25rem', marginBottom: '2rem' }}>
        {REPORTS.map(r => (
          <div key={r.label} className="admin-card">
            <p style={{ fontSize: '0.75rem', color: 'var(--ink-400)', fontWeight: 500, marginBottom: '0.5rem' }}>{r.label}</p>
            <p style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--navy-700)', lineHeight: 1 }}>{r.value}</p>
            <p style={{ fontSize: '0.75rem', color: '#059669', marginTop: '0.375rem', fontWeight: 500 }}>{r.change}</p>
          </div>
        ))}
      </div>
      <div className="admin-card">
        <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--navy-700)', fontFamily: 'var(--font-display)', marginBottom: '1rem' }}>Top Products by Revenue</h3>
        <table className="admin-table">
          <thead><tr><th>Product</th><th>Units Sold</th><th>Revenue</th></tr></thead>
          <tbody>
            {TOP_PRODUCTS.map(p => (
              <tr key={p.name}>
                <td style={{ fontWeight: 600 }}>{p.name}</td>
                <td>{p.sold}</td>
                <td style={{ fontWeight: 600 }}>{p.revenue}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SellerAdminLayout>
  );
}
