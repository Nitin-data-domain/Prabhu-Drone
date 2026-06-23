import React, { useState } from 'react';
import SellerAdminLayout from '../../components/SellerAdminLayout';

const ORDERS = [
  { id: 'PD-A1B2C3', customer: 'Rahul Sharma', email: 'rahul@email.com', items: 2, total: 33998, status: 'Processing', date: '20 Jun 2026', payment: 'UPI' },
  { id: 'PD-D4E5F6', customer: 'Priya Menon', email: 'priya@email.com', items: 1, total: 8999, status: 'Shipped', date: '19 Jun 2026', payment: 'Card' },
  { id: 'PD-G7H8I9', customer: 'Amit Verma', email: 'amit@email.com', items: 3, total: 5597, status: 'Delivered', date: '18 Jun 2026', payment: 'COD' },
  { id: 'PD-J0K1L2', customer: 'Sunita Reddy', email: 'sunita@email.com', items: 1, total: 189999, status: 'Processing', date: '18 Jun 2026', payment: 'Net Banking' },
  { id: 'PD-M3N4O5', customer: 'Kiran Patel', email: 'kiran@email.com', items: 2, total: 2098, status: 'Delivered', date: '17 Jun 2026', payment: 'UPI' },
];
const SC = { Processing: '#2563eb', Shipped: '#d97706', Delivered: '#059669', Cancelled: '#dc2626' };

export default function SellerOrders() {
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? ORDERS : ORDERS.filter(o => o.status === filter);

  return (
    <SellerAdminLayout title="Order Management">
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        {['All', 'Processing', 'Shipped', 'Delivered'].map(s => (
          <button key={s} className={`btn btn-sm ${filter === s ? 'btn-primary' : 'btn-outline'}`} onClick={() => setFilter(s)}>{s}</button>
        ))}
        <button className="btn btn-outline btn-sm" style={{ marginLeft: 'auto' }}>Export</button>
      </div>
      <div className="admin-card">
        <table className="admin-table">
          <thead><tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Payment</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {filtered.map(o => (
              <tr key={o.id}>
                <td style={{ fontWeight: 600, fontFamily: 'var(--font-mono)', fontSize: '0.8125rem' }}>{o.id}</td>
                <td><p style={{ fontWeight: 600 }}>{o.customer}</p><p style={{ fontSize: '0.75rem', color: 'var(--ink-400)' }}>{o.email}</p></td>
                <td>{o.items}</td>
                <td style={{ fontWeight: 600 }}>₹{o.total.toLocaleString('en-IN')}</td>
                <td>{o.payment}</td>
                <td><span style={{ background: SC[o.status]+'18', color: SC[o.status], padding: '0.2rem 0.75rem', borderRadius: 100, fontSize: '0.75rem', fontWeight: 600 }}>{o.status}</span></td>
                <td><button className="btn btn-ghost btn-sm">View</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SellerAdminLayout>
  );
}
