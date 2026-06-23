import React from 'react';
import { Link } from 'react-router-dom';

const SECTIONS = [
  { title: '1. Acceptance of Terms', content: 'By accessing and using the Prabhu Drone Research and Development website and services, you agree to be bound by these Terms & Conditions. If you do not agree with any part of these terms, please do not use our services.' },
  { title: '2. Products & Services', content: 'We offer drones, UAV components, 3D printing equipment, educational kits, and training programs. All product descriptions, pricing, and availability are subject to change without notice. We reserve the right to discontinue any product at any time.' },
  { title: '3. Pricing & Payment', content: 'All prices are listed in Indian Rupees (INR) and are inclusive of applicable taxes unless stated otherwise. GST will be calculated at checkout. We accept UPI, credit/debit cards, net banking, and cash on delivery for eligible orders.' },
  { title: '4. Order & Shipping', content: 'Orders are confirmed upon successful payment processing. Standard delivery takes 5-7 business days. Express delivery options are available at additional cost. Free shipping is available on orders above ₹5,000.' },
  { title: '5. Intellectual Property', content: 'All content on this website, including logos, designs, text, images, and software, is the property of Prabhu Drone R&D Pvt. Ltd. and is protected by Indian and international copyright laws.' },
  { title: '6. Limitation of Liability', content: 'Prabhu Drone R&D shall not be liable for any indirect, incidental, or consequential damages arising from the use of our products or services. Our total liability shall not exceed the amount paid for the specific product or service.' },
  { title: '7. Warranty', content: 'All products come with a manufacturer warranty as specified on individual product pages. Warranty does not cover damage from misuse, unauthorized modifications, or normal wear and tear.' },
  { title: '8. Governing Law', content: 'These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of courts in Hapur, Uttar Pradesh.' },
];

export default function TermsPage() {
  return (
    <div style={{ paddingTop: 'calc(var(--nav-h) + 2rem)', minHeight: '100vh' }}>
      <div style={{ background: 'var(--navy-950)', padding: '3rem 0', marginBottom: '2rem' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>Legal</p>
          <h1 className="display-xl" style={{ color: 'white' }}>Terms & Conditions</h1>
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
          <p className="body-sm">For questions about these terms, contact us at <a href="mailto:legal@prabhudronerandd.in" style={{ color: 'var(--cyan-600)' }}>legal@prabhudronerandd.in</a></p>
        </div>
      </div>
    </div>
  );
}
