import React from 'react';
import SellerAdminLayout from '../../components/SellerAdminLayout';

const COUPONS = [
  { id: 1, code: 'DRONE20', discount: '20%', type: 'Percentage', minOrder: '₹5,000', used: 34, limit: 100, expires: '31 Jul 2026', active: true },
  { id: 2, code: 'FLAT500', discount: '₹500', type: 'Fixed', minOrder: '₹3,000', used: 67, limit: 200, expires: '30 Jun 2026', active: true },
  { id: 3, code: 'NEWUSER', discount: '15%', type: 'Percentage', minOrder: '₹1,000', used: 120, limit: 500, expires: '31 Dec 2026', active: true },
  { id: 4, code: 'SUMMER10', discount: '10%', type: 'Percentage', minOrder: '₹2,000', used: 45, limit: 50, expires: '15 Jun 2026', active: false },
];

export default function SellerCoupons() {
  return (
    <SellerAdminLayout title="Coupon Management">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <p className="body-md">{COUPONS.length} discount codes</p>
        <button className="btn btn-primary btn-sm">+ Create Coupon</button>
      </div>
      <div className="admin-card">
        <table className="admin-table">
          <thead><tr><th>Code</th><th>Discount</th><th>Min Order</th><th>Used</th><th>Expires</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {COUPONS.map(c => (
              <tr key={c.id}>
                <td style={{ fontWeight: 700, fontFamily: 'var(--font-mono)', fontSize: '0.875rem', color: 'var(--navy-700)' }}>{c.code}</td>
                <td>{c.discount} ({c.type})</td>
                <td>{c.minOrder}</td>
                <td>{c.used}/{c.limit}</td>
                <td>{c.expires}</td>
                <td><span className={`badge ${c.active ? 'badge-green' : 'badge-amber'}`}>{c.active ? 'Active' : 'Expired'}</span></td>
                <td><button className="btn btn-ghost btn-sm">Edit</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SellerAdminLayout>
  );
}
