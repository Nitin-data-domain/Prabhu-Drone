import React from 'react';

const SECTIONS = [
  { title: '1. Return Eligibility', content: 'Products may be returned within 7 days of delivery if they are unused, in original packaging, and with all accessories included. Custom-built drones and opened electronic components are non-returnable.' },
  { title: '2. Refund Process', content: 'Upon receiving and inspecting the returned item, refunds will be processed within 7-10 business days to the original payment method. Shipping charges are non-refundable unless the return is due to our error.' },
  { title: '3. Damaged or Defective Items', content: 'If you receive a damaged or defective product, contact us within 48 hours of delivery with photos. We will arrange a free pickup and replacement or full refund.' },
  { title: '4. Exchange Policy', content: 'Exchanges are available for the same product in a different variant/configuration, subject to availability. Price differences will be charged or refunded accordingly.' },
  { title: '5. Non-Returnable Items', content: 'The following items cannot be returned: opened filaments, used batteries, items with removed serial numbers, software/digital products, and items marked as "Final Sale".' },
  { title: '6. How to Initiate a Return', content: 'Email returns@prabhudronerandd.in with your order ID, reason for return, and photos of the product. Our team will respond within 24 hours with return instructions and a shipping label.' },
];

export default function ReturnPolicyPage() {
  return (
    <div style={{ paddingTop: 'calc(var(--nav-h) + 2rem)', minHeight: '100vh' }}>
      <div style={{ background: 'var(--navy-950)', padding: '3rem 0', marginBottom: '2rem' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>Legal</p>
          <h1 className="display-xl" style={{ color: 'white' }}>Return & Refund Policy</h1>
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
          <p className="body-sm">Contact our returns team at <a href="mailto:returns@prabhudronerandd.in" style={{ color: 'var(--cyan-600)' }}>returns@prabhudronerandd.in</a></p>
        </div>
      </div>
    </div>
  );
}
