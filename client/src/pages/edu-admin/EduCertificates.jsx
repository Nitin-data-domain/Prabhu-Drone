import React from 'react';
import EduAdminLayout from '../../components/EduAdminLayout';

const CERTS = [
  { id: 'CERT-001', student: 'Sunita Reddy', program: '7-Day Certificate', issued: '15 Apr 2026', status: 'Issued' },
  { id: 'CERT-002', student: 'Vijay Kumar', program: '15-Day Certificate', issued: '20 Apr 2026', status: 'Issued' },
  { id: 'CERT-003', student: 'Priya Menon', program: 'Diploma in UAV', issued: 'Pending', status: 'Pending' },
];

export default function EduCertificates() {
  return (
    <EduAdminLayout title="Certificate Management">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <p className="body-md">{CERTS.length} certificates</p>
        <button className="btn btn-primary btn-sm">+ Issue Certificate</button>
      </div>
      <div className="admin-card">
        <table className="admin-table">
          <thead><tr><th>Cert ID</th><th>Student</th><th>Program</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {CERTS.map(c => (
              <tr key={c.id}>
                <td style={{ fontWeight: 600, fontFamily: 'var(--font-mono)', fontSize: '0.8125rem' }}>{c.id}</td>
                <td>{c.student}</td>
                <td>{c.program}</td>
                <td>{c.issued}</td>
                <td><span className={`badge ${c.status === 'Issued' ? 'badge-green' : 'badge-amber'}`}>{c.status}</span></td>
                <td><button className="btn btn-ghost btn-sm">{c.status === 'Pending' ? 'Issue' : 'Download'}</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </EduAdminLayout>
  );
}
