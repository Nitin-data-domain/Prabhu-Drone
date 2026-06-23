import React from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/products';

export default function WishlistPage() {
  const { items, removeItem } = useWishlist();
  const { addItem } = useCart();

  if (items.length === 0) {
    return (
      <div style={{ paddingTop: 'calc(var(--nav-h) + 4rem)', minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--ink-300)" strokeWidth="1.5"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
          </div>
          <h1 className="heading-xl" style={{ marginBottom: '0.75rem' }}>Your wishlist is empty</h1>
          <p className="body-md" style={{ marginBottom: '1.5rem' }}>Save items you love for later!</p>
          <Link to="/shop"><button className="btn btn-primary">Browse Products</button></Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: 'calc(var(--nav-h) + 2rem)', minHeight: '100vh' }}>
      <div className="container" style={{ paddingBottom: '4rem' }}>
        <h1 className="display-lg" style={{ marginBottom: '0.5rem' }}>My Wishlist</h1>
        <p className="body-md" style={{ marginBottom: '2rem' }}>{items.length} saved items</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {items.map(item => {
            const product = PRODUCTS.find(p => p.id === item.id) || item;
            return (
              <div key={item.id} className="card" style={{ overflow: 'hidden' }}>
                <div style={{ height: 180, background: 'var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                  {(product.images && product.images.length > 0) ? (
                    <img src={product.images[0]} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : product.image ? (
                    <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--ink-300)" strokeWidth="0.8" style={{ opacity: 0.2 }}><circle cx="12" cy="12" r="2"/></svg>
                  )}
                </div>
                <div style={{ padding: '1.25rem' }}>
                  <Link to={`/shop/${item.slug}`} style={{ fontWeight: 650, fontSize: '0.9375rem', color: 'var(--navy-700)', lineHeight: 1.3, display: 'block', marginBottom: '0.5rem' }}>{item.name}</Link>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginBottom: '1rem' }}>
                    <span style={{ fontSize: '1.125rem', fontWeight: 800, color: 'var(--navy-900)', fontFamily: 'var(--font-display)' }}>₹{item.price.toLocaleString('en-IN')}</span>
                    {item.originalPrice && <span style={{ fontSize: '0.8125rem', color: 'var(--ink-300)', textDecoration: 'line-through' }}>₹{item.originalPrice.toLocaleString('en-IN')}</span>}
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn btn-primary btn-sm" style={{ flex: 1 }} onClick={() => addItem(product)}>Add to Cart</button>
                    <button className="btn btn-ghost btn-sm" style={{ color: '#ef4444' }} onClick={() => removeItem(item.id)}>Remove</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
