import React from 'react';
import SellerAdminLayout from '../../components/SellerAdminLayout';
import { PRODUCTS } from '../../data/products';

const INVENTORY = PRODUCTS.map(p => ({
  ...p,
  stock: Math.floor(Math.random() * 50) + 5,
  lowStock: Math.random() > 0.7,
}));

export default function SellerInventory() {
  const lowStockCount = INVENTORY.filter(i => i.lowStock).length;
  return (
    <SellerAdminLayout title="Inventory Management">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.25rem', marginBottom: '2rem' }}>
        <div className="admin-card"><p style={{ fontSize: '0.75rem', color: 'var(--ink-400)' }}>Total SKUs</p><p style={{ fontSize: '1.75rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--navy-700)' }}>{INVENTORY.length}</p></div>
        <div className="admin-card"><p style={{ fontSize: '0.75rem', color: 'var(--ink-400)' }}>Low Stock Alerts</p><p style={{ fontSize: '1.75rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: '#dc2626' }}>{lowStockCount}</p></div>
        <div className="admin-card"><p style={{ fontSize: '0.75rem', color: 'var(--ink-400)' }}>Total Units</p><p style={{ fontSize: '1.75rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--navy-700)' }}>{INVENTORY.reduce((s,i) => s+i.stock, 0)}</p></div>
      </div>
      <div className="admin-card">
        <table className="admin-table">
          <thead><tr><th>Product</th><th>SKU</th><th>Stock</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {INVENTORY.map(i => (
              <tr key={i.id}>
                <td style={{ fontWeight: 600 }}>{i.name}</td>
                <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', color: 'var(--ink-400)' }}>SKU-{String(i.id).padStart(4, '0')}</td>
                <td style={{ fontWeight: 600 }}>{i.stock}</td>
                <td><span className={`badge ${i.lowStock ? 'badge-amber' : 'badge-green'}`}>{i.lowStock ? 'Low Stock' : 'Normal'}</span></td>
                <td><button className="btn btn-ghost btn-sm">Update</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SellerAdminLayout>
  );
}
