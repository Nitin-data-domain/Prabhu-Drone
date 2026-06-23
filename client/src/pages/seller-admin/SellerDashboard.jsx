import React from 'react';
import SellerAdminLayout from '../../components/SellerAdminLayout';

const STATS = [
  { label: 'Revenue (This Month)', value: '₹4,82,450', change: '+18% vs last month', color: '#059669' },
  { label: 'Orders Today', value: '12', change: '3 pending fulfillment', color: '#2563eb' },
  { label: 'Top Product', value: 'EduSTEM Kit', change: '67 units sold', color: '#7c3aed' },
  { label: 'Active Products', value: '24', change: '6 categories', color: '#d97706' },
];

const ORDERS = [
  { id: 'PD-A1B2C3', customer: 'Rahul S.', items: 2, total: '₹33,998', status: 'Processing', date: '20 Jun' },
  { id: 'PD-D4E5F6', customer: 'Priya M.', items: 1, total: '₹8,999', status: 'Shipped', date: '19 Jun' },
  { id: 'PD-G7H8I9', customer: 'Amit V.', items: 3, total: '₹5,597', status: 'Delivered', date: '18 Jun' },
  { id: 'PD-J0K1L2', customer: 'Sunita R.', items: 1, total: '₹1,89,999', status: 'Processing', date: '18 Jun' },
];

const SC = { Processing: '#2563eb', Shipped: '#d97706', Delivered: '#059669', Cancelled: '#dc2626' };

export default function SellerDashboard() {
  return (
    <SellerAdminLayout title="Seller Dashboard">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1.25rem', marginBottom: '2rem' }}>
        {STATS.map(s => (
          <div key={s.label} className="admin-stat-card">
            <div>
              <p style={{ fontSize: '0.75rem', color: 'var(--ink-400)', fontWeight: 500, marginBottom: '0.25rem' }}>{s.label}</p>
              <p style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--navy-700)', lineHeight: 1 }}>{s.value}</p>
              <p style={{ fontSize: '0.75rem', color: s.color, marginTop: '0.25rem', fontWeight: 500 }}>{s.change}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="admin-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--navy-700)', fontFamily: 'var(--font-display)' }}>Recent Orders</h2>
          <a href="/seller-admin/orders" style={{ fontSize: '0.8125rem', color: 'var(--cyan-600)', fontWeight: 600 }}>View All</a>
        </div>
        <table className="admin-table">
          <thead><tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th><th>Date</th></tr></thead>
          <tbody>
            {ORDERS.map(o => (
              <tr key={o.id}>
                <td style={{ fontWeight: 600, fontFamily: 'var(--font-mono)', fontSize: '0.8125rem' }}>{o.id}</td>
                <td>{o.customer}</td>
                <td>{o.items}</td>
                <td style={{ fontWeight: 600 }}>{o.total}</td>
                <td><span style={{ background: (SC[o.status])+'18', color: SC[o.status], padding: '0.2rem 0.75rem', borderRadius: 100, fontSize: '0.75rem', fontWeight: 600 }}>{o.status}</span></td>
                <td>{o.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SellerAdminLayout>
  );
}
