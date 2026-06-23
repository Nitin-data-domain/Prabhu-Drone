import React from 'react';
import SellerAdminLayout from '../../components/SellerAdminLayout';
import { PRODUCTS, CATEGORIES } from '../../data/products';

export default function SellerProducts() {
  return (
    <SellerAdminLayout title="Product Management">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <p className="body-md">{PRODUCTS.length} products</p>
        <button className="btn btn-primary btn-sm">+ Add Product</button>
      </div>
      <div className="admin-card">
        <table className="admin-table">
          <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Rating</th><th>Actions</th></tr></thead>
          <tbody>
            {PRODUCTS.map(p => (
              <tr key={p.id}>
                <td style={{ fontWeight: 600 }}>{p.name}</td>
                <td>{CATEGORIES.find(c => c.id === p.category)?.name}</td>
                <td style={{ fontWeight: 600 }}>₹{p.price.toLocaleString('en-IN')}</td>
                <td><span className={`badge ${p.inStock ? 'badge-green' : 'badge-amber'}`}>{p.inStock ? 'In Stock' : 'Out'}</span></td>
                <td>⭐ {p.rating}</td>
                <td><button className="btn btn-ghost btn-sm">Edit</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SellerAdminLayout>
  );
}
