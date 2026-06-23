import React from 'react';
import EduAdminLayout from '../../components/EduAdminLayout';

const PARTNERS = [
  { id: 1, name: 'Delhi Public School, Meerut', students: 45, contract: 'Annual', status: 'Active', since: 'Jan 2026' },
  { id: 2, name: 'Oakridge International', students: 30, contract: 'Semester', status: 'Active', since: 'Mar 2026' },
  { id: 3, name: 'GITAM University', students: 60, contract: 'Annual', status: 'Active', since: 'Sep 2025' },
  { id: 4, name: 'Jubilee Hills Public School', students: 0, contract: 'Proposal', status: 'Pending', since: 'Jun 2026' },
];

export default function EduPartners() {
  return (
    <EduAdminLayout title="School Partnerships">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <p className="body-md">{PARTNERS.length} partner institutions</p>
        <button className="btn btn-primary btn-sm">+ Add Partner</button>
      </div>
      <div className="admin-card">
        <table className="admin-table">
          <thead><tr><th>Institution</th><th>Students</th><th>Contract</th><th>Since</th><th>Status</th></tr></thead>
          <tbody>
            {PARTNERS.map(p => (
              <tr key={p.id}>
                <td style={{ fontWeight: 600 }}>{p.name}</td>
                <td>{p.students}</td>
                <td>{p.contract}</td>
                <td>{p.since}</td>
                <td><span className={`badge ${p.status === 'Active' ? 'badge-green' : 'badge-amber'}`}>{p.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </EduAdminLayout>
  );
}
