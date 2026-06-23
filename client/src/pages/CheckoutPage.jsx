import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const STEPS = ['Shipping', 'Payment', 'Confirmation'];

export default function CheckoutPage() {
  const { items, subtotal, savings, clearCart, itemCount } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', phone: user?.phone || '', address: '', city: '', state: 'Uttar Pradesh', pincode: '', paymentMethod: 'cod' });
  const [orderPlaced, setOrderPlaced] = useState(false);

  const shipping = subtotal > 5000 ? 0 : 199;
  const tax = Math.round(subtotal * 0.18);
  const total = subtotal + shipping + tax;

  const update = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handlePlaceOrder = () => {
    const orderId = 'PD-' + Date.now().toString(36).toUpperCase();
    setOrderPlaced(true);
    clearCart();
    setTimeout(() => navigate('/'), 5000);
  };

  if (items.length === 0 && !orderPlaced) {
    return (
      <div style={{ paddingTop: 'calc(var(--nav-h) + 4rem)', minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <h1 className="heading-xl" style={{ marginBottom: '1rem' }}>Nothing to checkout</h1>
          <Link to="/shop"><button className="btn btn-primary">Browse Products</button></Link>
        </div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div style={{ paddingTop: 'calc(var(--nav-h) + 4rem)', minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', maxWidth: 480 }}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#f0fdf4', border: '2px solid #22c55e', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5"><path d="M20 6L9 17l-5-5"/></svg>
          </div>
          <h1 className="display-lg" style={{ marginBottom: '0.75rem', color: '#15803d' }}>Order Placed!</h1>
          <p className="body-lg" style={{ marginBottom: '2rem' }}>Thank you for your order. You'll receive a confirmation email shortly.</p>
          <Link to="/shop"><button className="btn btn-primary">Continue Shopping</button></Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: 'calc(var(--nav-h) + 2rem)', minHeight: '100vh', background: 'var(--surface)' }}>
      <div className="container" style={{ maxWidth: 960, paddingBottom: '4rem' }}>
        {/* Progress */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '2.5rem' }}>
          {STEPS.map((s, i) => (
            <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: step >= i ? 'var(--navy-700)' : 'var(--ink-200)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.8125rem', transition: 'all 0.3s' }}>{i + 1}</div>
              <span style={{ fontWeight: 600, fontSize: '0.875rem', color: step >= i ? 'var(--navy-700)' : 'var(--ink-400)' }}>{s}</span>
              {i < STEPS.length - 1 && <div style={{ width: 40, height: 2, background: step > i ? 'var(--navy-700)' : 'var(--ink-200)', marginLeft: '0.5rem' }} />}
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '2rem', alignItems: 'start' }} className="two-col">
          <div className="admin-card">
            {step === 0 && (
              <>
                <h2 className="heading-lg" style={{ marginBottom: '1.5rem' }}>Shipping Information</h2>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div><label className="label">Full Name</label><input className="input" value={form.name} onChange={e => update('name', e.target.value)} /></div>
                  <div><label className="label">Email</label><input className="input" type="email" value={form.email} onChange={e => update('email', e.target.value)} /></div>
                  <div><label className="label">Phone</label><input className="input" value={form.phone} onChange={e => update('phone', e.target.value)} /></div>
                  <div><label className="label">Pincode</label><input className="input" value={form.pincode} onChange={e => update('pincode', e.target.value)} /></div>
                  <div style={{ gridColumn: '1 / -1' }}><label className="label">Address</label><textarea className="input" rows={3} value={form.address} onChange={e => update('address', e.target.value)} /></div>
                  <div><label className="label">City</label><input className="input" value={form.city} onChange={e => update('city', e.target.value)} /></div>
                  <div><label className="label">State</label><input className="input" value={form.state} onChange={e => update('state', e.target.value)} /></div>
                </div>
                <button className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: '1.5rem' }} onClick={() => setStep(1)}>Continue to Payment</button>
              </>
            )}
            {step === 1 && (
              <>
                <h2 className="heading-lg" style={{ marginBottom: '1.5rem' }}>Payment Method</h2>
                {[
                  { id: 'cod', label: 'Cash on Delivery', desc: 'Pay when you receive your order' },
                  { id: 'upi', label: 'UPI', desc: 'Google Pay, PhonePe, Paytm' },
                  { id: 'card', label: 'Credit/Debit Card', desc: 'Visa, Mastercard, RuPay' },
                  { id: 'netbanking', label: 'Net Banking', desc: 'All major banks supported' },
                ].map(m => (
                  <label key={m.id} style={{ display: 'flex', gap: '1rem', padding: '1rem', borderRadius: 12, border: `1.5px solid ${form.paymentMethod === m.id ? 'var(--navy-700)' : 'var(--ink-100)'}`, marginBottom: '0.75rem', cursor: 'pointer', background: form.paymentMethod === m.id ? 'var(--navy-50)' : 'transparent', transition: 'all 0.2s' }}>
                    <input type="radio" name="payment" checked={form.paymentMethod === m.id} onChange={() => update('paymentMethod', m.id)} style={{ accentColor: 'var(--navy-700)' }} />
                    <div><p style={{ fontWeight: 650, fontSize: '0.9375rem', color: 'var(--navy-700)' }}>{m.label}</p><p style={{ fontSize: '0.8125rem', color: 'var(--ink-400)' }}>{m.desc}</p></div>
                  </label>
                ))}
                <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                  <button className="btn btn-outline" onClick={() => setStep(0)}>Back</button>
                  <button className="btn btn-primary btn-lg" style={{ flex: 1 }} onClick={handlePlaceOrder}>Place Order — ₹{total.toLocaleString('en-IN')}</button>
                </div>
              </>
            )}
          </div>

          {/* Order Summary */}
          <div className="admin-card">
            <h3 style={{ fontSize: '0.9375rem', fontWeight: 700, marginBottom: '1rem', fontFamily: 'var(--font-display)', color: 'var(--navy-700)' }}>Order ({itemCount} items)</h3>
            {items.slice(0, 3).map(item => (
              <div key={item.key} style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.75rem', alignItems: 'center' }}>
                <div style={{ width: 48, height: 48, borderRadius: 8, background: 'var(--surface)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', border: '1px solid var(--ink-100)' }}>
                  {(item.images && item.images.length > 0) ? (
                    <img src={item.images[0]} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : item.image ? (
                    <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--ink-300)" strokeWidth="1" style={{ opacity: 0.3 }}><circle cx="12" cy="12" r="2"/></svg>
                  )}
                  <span style={{ position: 'absolute', top: 0, right: 0, background: 'rgba(8,15,43,0.7)', color: 'white', fontSize: '0.65rem', fontWeight: 600, padding: '2px 5px', borderBottomLeftRadius: 6 }}>{item.quantity}×</span>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--navy-700)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.name}</p>
                  <p style={{ fontSize: '0.8125rem', color: 'var(--ink-400)' }}>₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                </div>
              </div>
            ))}
            {items.length > 3 && <p style={{ fontSize: '0.8125rem', color: 'var(--ink-400)', marginBottom: '1rem' }}>+{items.length - 3} more items</p>}
            <div style={{ borderTop: '1px solid var(--ink-100)', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}><span style={{ color: 'var(--ink-400)' }}>Subtotal</span><span>₹{subtotal.toLocaleString('en-IN')}</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}><span style={{ color: 'var(--ink-400)' }}>Shipping</span><span style={{ color: shipping === 0 ? '#15803d' : undefined }}>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}><span style={{ color: 'var(--ink-400)' }}>GST</span><span>₹{tax.toLocaleString('en-IN')}</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1rem', paddingTop: '0.5rem', borderTop: '1px solid var(--ink-100)' }}><span>Total</span><span style={{ fontFamily: 'var(--font-display)' }}>₹{total.toLocaleString('en-IN')}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
