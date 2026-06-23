import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal, savings, itemCount, clearCart } = useCart();
  const shipping = subtotal > 5000 ? 0 : 199;
  const tax = Math.round(subtotal * 0.18);
  const total = subtotal + shipping + tax;

  if (items.length === 0) {
    return (
      <div style={{ paddingTop: 'calc(var(--nav-h) + 4rem)', minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', maxWidth: 420 }}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--ink-300)" strokeWidth="1.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/></svg>
          </div>
          <h1 className="heading-xl" style={{ marginBottom: '0.75rem' }}>Your cart is empty</h1>
          <p className="body-md" style={{ marginBottom: '1.5rem' }}>Browse our collection and add some items!</p>
          <Link to="/shop"><button className="btn btn-primary">Continue Shopping</button></Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: 'calc(var(--nav-h) + 2rem)', minHeight: '100vh' }}>
      <div className="container" style={{ paddingBottom: '4rem' }}>
        <div className="breadcrumb" style={{ marginBottom: '1.5rem' }}>
          <Link to="/">Home</Link><span className="sep">/</span>
          <span style={{ color: 'var(--ink-700)' }}>Cart ({itemCount})</span>
        </div>

        <h1 className="display-lg" style={{ marginBottom: '2rem' }}>Shopping Cart</h1>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '2rem', alignItems: 'start' }} className="two-col">
          {/* Items */}
          <div>
            {items.map(item => (
              <div key={item.key} style={{ display: 'flex', gap: '1.25rem', padding: '1.25rem 0', borderBottom: '1px solid var(--ink-100)', alignItems: 'center' }}>
                <div style={{ width: 96, height: 96, borderRadius: 12, background: 'var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, overflow: 'hidden' }}>
                  {(item.images && item.images.length > 0) ? (
                    <img src={item.images[0]} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : item.image ? (
                    <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--ink-300)" strokeWidth="1" style={{ opacity: 0.3 }}><circle cx="12" cy="12" r="2"/></svg>
                  )}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <Link to={`/shop/${item.slug}`} style={{ fontWeight: 650, fontSize: '0.9375rem', color: 'var(--navy-700)' }}>{item.name}</Link>
                  {item.variant && <p style={{ fontSize: '0.8125rem', color: 'var(--ink-400)' }}>{item.variant.name}</p>}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.625rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', border: '1.5px solid var(--ink-200)', borderRadius: 6 }}>
                      <button onClick={() => updateQuantity(item.key, item.quantity - 1)} style={{ width: 30, height: 30, border: 'none', background: 'none', cursor: 'pointer', fontWeight: 700, color: 'var(--ink-400)' }}>−</button>
                      <span style={{ width: 32, textAlign: 'center', fontWeight: 600, fontSize: '0.8125rem' }}>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.key, item.quantity + 1)} style={{ width: 30, height: 30, border: 'none', background: 'none', cursor: 'pointer', fontWeight: 700, color: 'var(--ink-400)' }}>+</button>
                    </div>
                    <button onClick={() => removeItem(item.key)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: '0.8125rem', fontWeight: 500 }}>Remove</button>
                  </div>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <p style={{ fontWeight: 800, fontSize: '1.0625rem', color: 'var(--navy-900)', fontFamily: 'var(--font-display)' }}>₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                  {item.originalPrice && item.originalPrice !== item.price && (
                    <p style={{ fontSize: '0.8125rem', color: 'var(--ink-300)', textDecoration: 'line-through' }}>₹{(item.originalPrice * item.quantity).toLocaleString('en-IN')}</p>
                  )}
                </div>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
              <Link to="/shop"><button className="btn btn-ghost">← Continue Shopping</button></Link>
              <button className="btn btn-ghost" style={{ color: '#ef4444' }} onClick={clearCart}>Clear Cart</button>
            </div>
          </div>

          {/* Summary */}
          <div className="admin-card" style={{ position: 'sticky', top: 'calc(var(--nav-h) + 1rem)' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--navy-700)', marginBottom: '1.25rem' }}>Order Summary</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingBottom: '1rem', borderBottom: '1px solid var(--ink-100)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9375rem' }}>
                <span style={{ color: 'var(--ink-500)' }}>Subtotal ({itemCount} items)</span>
                <span style={{ fontWeight: 600 }}>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              {savings > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9375rem' }}>
                  <span style={{ color: '#15803d' }}>Discount</span>
                  <span style={{ color: '#15803d', fontWeight: 600 }}>−₹{savings.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9375rem' }}>
                <span style={{ color: 'var(--ink-500)' }}>Shipping</span>
                <span style={{ fontWeight: 600, color: shipping === 0 ? '#15803d' : undefined }}>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9375rem' }}>
                <span style={{ color: 'var(--ink-500)' }}>GST (18%)</span>
                <span style={{ fontWeight: 600 }}>₹{tax.toLocaleString('en-IN')}</span>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0', fontSize: '1.125rem' }}>
              <span style={{ fontWeight: 700, color: 'var(--navy-700)' }}>Total</span>
              <span style={{ fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--navy-900)' }}>₹{total.toLocaleString('en-IN')}</span>
            </div>
            {shipping > 0 && <p style={{ fontSize: '0.75rem', color: 'var(--cyan-600)', marginBottom: '1rem' }}>Add ₹{(5000 - subtotal).toLocaleString('en-IN')} more for free shipping</p>}
            <Link to="/checkout"><button className="btn btn-primary btn-lg" style={{ width: '100%' }}>Proceed to Checkout</button></Link>
            <p style={{ fontSize: '0.75rem', color: 'var(--ink-400)', textAlign: 'center', marginTop: '0.75rem' }}>🔒 Secure checkout with SSL encryption</p>
          </div>
        </div>
      </div>
    </div>
  );
}
