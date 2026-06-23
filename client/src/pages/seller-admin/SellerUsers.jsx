import React from 'react';
import SellerAdminLayout from '../../components/SellerAdminLayout';

const USERS = [
  { id: 1, name: 'Admin User', email: 'admin@prabhu.in', role: 'Super Admin', lastLogin: '20 Jun 2026', status: 'Active' },
  { id: 2, name: 'Warehouse Manager', email: 'warehouse@prabhu.in', role: 'Inventory', lastLogin: '19 Jun 2026', status: 'Active' },
  { id: 3, name: 'Support Agent', email: 'support@prabhu.in', role: 'Support', lastLogin: '18 Jun 2026', status: 'Active' },
  { id: 4, name: 'Marketing Staff', email: 'marketing@prabhu.in', role: 'Marketing', lastLogin: '15 Jun 2026', status: 'Inactive' },
];

const ROLES = ['Super Admin', 'Inventory', 'Support', 'Marketing', 'Finance'];

export default function SellerUsers() {
  return (
    <SellerAdminLayout title="User & Role Management">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <div>
          <p className="body-md">{USERS.length} staff accounts</p>
          <p className="body-sm">Roles: {ROLES.join(', ')}</p>
        </div>
        <button className="btn btn-primary btn-sm">+ Add User</button>
      </div>
      <div className="admin-card">
        <table className="admin-table">
          <thead><tr><th>User</th><th>Role</th><th>Last Login</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {USERS.map(u => (
              <tr key={u.id}>
                <td><p style={{ fontWeight: 600 }}>{u.name}</p><p style={{ fontSize: '0.75rem', color: 'var(--ink-400)' }}>{u.email}</p></td>
                <td><span className="badge badge-navy">{u.role}</span></td>
                <td>{u.lastLogin}</td>
                <td><span className={`badge ${u.status === 'Active' ? 'badge-green' : 'badge-amber'}`}>{u.status}</span></td>
                <td><button className="btn btn-ghost btn-sm">Edit</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SellerAdminLayout>
  );
}
