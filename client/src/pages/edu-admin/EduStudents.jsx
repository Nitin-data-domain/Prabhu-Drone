import React from 'react';
import EduAdminLayout from '../../components/EduAdminLayout';

const STUDENTS = [
  { id: 1, name: 'Amit Verma', batch: 'Batch 12 - June 2026', program: '15-Day Certificate', status: 'Active', enrolled: '01 Jun 2026' },
  { id: 2, name: 'Priya Menon', batch: 'Batch 11 - May 2026', program: 'Diploma in UAV', status: 'Active', enrolled: '15 May 2026' },
  { id: 3, name: 'Sunita Reddy', batch: 'Batch 10 - Apr 2026', program: '7-Day Certificate', status: 'Completed', enrolled: '01 Apr 2026' },
  { id: 4, name: 'Vijay Kumar', batch: 'Batch 10 - Apr 2026', program: '15-Day Certificate', status: 'Completed', enrolled: '01 Apr 2026' },
];
const SC = { Active: '#059669', Completed: '#2563eb', Dropped: '#dc2626' };

export default function EduStudents() {
  return (
    <EduAdminLayout title="Student Management">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <p className="body-md">{STUDENTS.length} students enrolled</p>
        <button className="btn btn-outline btn-sm">Export</button>
      </div>
      <div className="admin-card">
        <table className="admin-table">
          <thead><tr><th>Student</th><th>Batch</th><th>Program</th><th>Enrolled</th><th>Status</th></tr></thead>
          <tbody>
            {STUDENTS.map(s => (
              <tr key={s.id}>
                <td style={{ fontWeight: 600 }}>{s.name}</td>
                <td>{s.batch}</td>
                <td>{s.program}</td>
                <td>{s.enrolled}</td>
                <td><span style={{ background: (SC[s.status]||'#6b7280')+'18', color: SC[s.status], padding: '0.2rem 0.75rem', borderRadius: 100, fontSize: '0.75rem', fontWeight: 600 }}>{s.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </EduAdminLayout>
  );
}
