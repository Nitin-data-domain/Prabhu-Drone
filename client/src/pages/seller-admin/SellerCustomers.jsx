import React from 'react';
import SellerAdminLayout from '../../components/SellerAdminLayout';

const CUSTOMERS = [
  { id: 1, name: 'Rahul Sharma', email: 'rahul@email.com', orders: 5, spent: '₹82,450', lastOrder: '20 Jun 2026' },
  { id: 2, name: 'Priya Menon', email: 'priya@email.com', orders: 3, spent: '₹45,997', lastOrder: '19 Jun 2026' },
  { id: 3, name: 'Amit Verma', email: 'amit@email.com', orders: 8, spent: '₹1,24,320', lastOrder: '18 Jun 2026' },
  { id: 4, name: 'Sunita Reddy', email: 'sunita@email.com', orders: 2, spent: '₹1,98,998', lastOrder: '18 Jun 2026' },
];

export default function SellerCustomers() {
  return (
    <SellerAdminLayout title="Customer Management">
      <p className="body-md" style={{ marginBottom: '1.5rem' }}>{CUSTOMERS.length} registered customers</p>
      <div className="admin-card">
        <table className="admin-table">
          <thead><tr><th>Customer</th><th>Orders</th><th>Total Spent</th><th>Last Order</th><th>Actions</th></tr></thead>
          <tbody>
            {CUSTOMERS.map(c => (
              <tr key={c.id}>
                <td><p style={{ fontWeight: 600 }}>{c.name}</p><p style={{ fontSize: '0.75rem', color: 'var(--ink-400)' }}>{c.email}</p></td>
                <td>{c.orders}</td>
                <td style={{ fontWeight: 600 }}>{c.spent}</td>
                <td>{c.lastOrder}</td>
                <td><button className="btn btn-ghost btn-sm">View</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SellerAdminLayout>
  );
}
