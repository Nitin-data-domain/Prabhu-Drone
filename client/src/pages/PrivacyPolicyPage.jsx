import React from 'react';

const SECTIONS = [
  { title: '1. Information We Collect', content: 'We collect personal information that you provide to us when registering, making a purchase, requesting a demo, or communicating with us. This includes your name, email address, phone number, organization, billing and shipping addresses, and payment details.' },
  { title: '2. How We Use Your Information', content: 'We use your information to process and fulfill your orders, provide customer support, schedule product demonstrations, send order confirmations and updates, improve our services, and communicate promotional offers if you have opted in.' },
  { title: '3. Data Protection & Security', content: 'We implement industry-standard technical and organizational security measures to protect your personal data against unauthorized access, loss, alteration, or disclosure. All transaction information is encrypted using SSL/TLS technology.' },
  { title: '4. Cookies & Tracking Technologies', content: 'We use cookies and similar tracking technologies to enhance your browsing experience, analyze website traffic, and understand user behavior. You can control cookie preferences through your browser settings.' },
  { title: '5. Information Sharing & Disclosure', content: 'We do not sell, trade, or rent your personal information to third parties. We may share information with trusted third-party service providers (like payment processors and shipping partners) solely to perform services on our behalf.' },
  { title: '6. Your Rights', content: 'You have the right to access, correct, or request the deletion of your personal information. You can manage your account details online or contact us at privacy@prabhudronerandd.in to exercise these rights.' },
  { title: '7. Updates to this Policy', content: 'We may update this Privacy Policy from time to time. The latest version will always be posted on this page with the updated revision date.' },
];

export default function PrivacyPolicyPage() {
  return (
    <div style={{ paddingTop: 'calc(var(--nav-h) + 2rem)', minHeight: '100vh' }}>
      <div style={{ background: 'var(--navy-950)', padding: '3rem 0', marginBottom: '2rem' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>Legal</p>
          <h1 className="display-xl" style={{ color: 'white' }}>Privacy Policy</h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', marginTop: '0.5rem', fontSize: '0.875rem' }}>Last updated: June 2026</p>
        </div>
      </div>
      <div className="container" style={{ maxWidth: 780, paddingBottom: '4rem' }}>
        {SECTIONS.map(s => (
          <div key={s.title} style={{ marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--navy-700)', marginBottom: '0.75rem', fontFamily: 'var(--font-display)' }}>{s.title}</h2>
            <p className="body-lg">{s.content}</p>
          </div>
        ))}
        <div style={{ borderTop: '1px solid var(--ink-100)', paddingTop: '2rem', marginTop: '2rem' }}>
          <p className="body-sm">For questions regarding your privacy or data, contact us at <a href="mailto:privacy@prabhudronerandd.in" style={{ color: 'var(--cyan-600)' }}>privacy@prabhudronerandd.in</a></p>
        </div>
      </div>
    </div>
  );
}
