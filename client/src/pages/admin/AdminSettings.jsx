import React, { useState } from 'react';
import AdminLayout from '../../components/AdminLayout';

export default function AdminSettings() {
  const [settings, setSettings] = useState({
    siteName: 'Prabhu Drone',
    siteTagline: 'India\'s Premier UAV Innovation Hub',
    adminEmail: 'admin@prabhudrone.com',
    supportPhone: '+91 89791 36222',
    maintenanceMode: false,
    enableShop: true,
    currencySymbol: '₹',
  });

  const [saved, setSaved] = useState(false);

  const save = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const update = (key, val) => {
    setSettings(prev => ({ ...prev, [key]: val }));
  };

  return (
    <AdminLayout title="System Settings">
      <div style={{ maxWidth: 680 }}>
        {saved && (
          <div style={{ background: '#d1fae5', color: '#065f46', border: '1px solid #a7f3d0', padding: '1rem', borderRadius: 8, marginBottom: '1.5rem', fontSize: '0.875rem', fontWeight: 600 }}>
            ✓ System settings saved successfully.
          </div>
        )}

        <form className="admin-card" style={{ padding: '2rem' }} onSubmit={save}>
          <h2 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--navy-700)', marginBottom: '1.5rem', fontFamily: 'var(--font-display)' }}>General Configuration</h2>
          
          <div style={{ display: 'grid', gap: '1.25rem' }}>
            <div>
              <label className="label">Site Name</label>
              <input className="input" type="text" value={settings.siteName} onChange={e => update('siteName', e.target.value)} />
            </div>

            <div>
              <label className="label">Site Tagline</label>
              <input className="input" type="text" value={settings.siteTagline} onChange={e => update('siteTagline', e.target.value)} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
              <div>
                <label className="label">Admin Email address</label>
                <input className="input" type="email" value={settings.adminEmail} onChange={e => update('adminEmail', e.target.value)} />
              </div>
              <div>
                <label className="label">Support Contact Number</label>
                <input className="input" type="text" value={settings.supportPhone} onChange={e => update('supportPhone', e.target.value)} />
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--ink-100)', paddingTop: '1.5rem', marginTop: '0.5rem' }}>
              <h3 style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--navy-700)', marginBottom: '1rem' }}>Feature Flags & Toggles</h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
                  <input type="checkbox" checked={settings.enableShop} onChange={e => update('enableShop', e.target.checked)} style={{ width: 18, height: 18, accentColor: 'var(--cyan-500)' }} />
                  <div>
                    <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--ink-700)', margin: 0 }}>Enable E-Commerce Store</p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--ink-400)', margin: 0 }}>Allow customers to browse products, add to cart, and checkout.</p>
                  </div>
                </label>

                <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
                  <input type="checkbox" checked={settings.maintenanceMode} onChange={e => update('maintenanceMode', e.target.checked)} style={{ width: 18, height: 18, accentColor: 'var(--cyan-500)' }} />
                  <div>
                    <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--ink-700)', margin: 0 }}>Site Maintenance Mode</p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--ink-400)', margin: 0 }}>Render a landing page notifying users that the site is offline for maintenance.</p>
                  </div>
                </label>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem' }}>
            <button className="btn btn-primary" type="submit">Save Settings</button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}
