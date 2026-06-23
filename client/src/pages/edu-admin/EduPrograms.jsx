import React from 'react';
import EduAdminLayout from '../../components/EduAdminLayout';

const PROGRAMS = [
  { id: 1, title: '7-Day Certificate Program', duration: '7 Days', students: 45, price: '₹15,000', active: true },
  { id: 2, title: '15-Day Certificate Program', duration: '15 Days', students: 78, price: '₹25,000', active: true },
  { id: 3, title: 'Diploma in UAV Engineering', duration: '6 Months', students: 33, price: '₹75,000', active: true },
  { id: 4, title: 'Corporate Workshop', duration: '3 Days', students: 12, price: 'Custom', active: true },
  { id: 5, title: 'School Drone Program', duration: '5 Days', students: 120, price: '₹8,000', active: true },
];

export default function EduPrograms() {
  return (
    <EduAdminLayout title="Program Management">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <p className="body-md">{PROGRAMS.length} training programs</p>
        <button className="btn btn-primary btn-sm">+ Add Program</button>
      </div>
      <div className="admin-card">
        <table className="admin-table">
          <thead><tr><th>Program</th><th>Duration</th><th>Students</th><th>Price</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {PROGRAMS.map(p => (
              <tr key={p.id}>
                <td style={{ fontWeight: 600 }}>{p.title}</td>
                <td>{p.duration}</td>
                <td>{p.students}</td>
                <td>{p.price}</td>
                <td><span className={`badge ${p.active ? 'badge-green' : 'badge-amber'}`}>{p.active ? 'Active' : 'Inactive'}</span></td>
                <td><button className="btn btn-ghost btn-sm">Edit</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </EduAdminLayout>
  );
}
