import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const [products, setProducts] = useState([]);
  const { addItem } = useCart();
  const { isInWishlist, toggleItem } = useWishlist();
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState('specs');
  const [activeImage, setActiveImage] = useState(0);

  // Load products from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('prabhu_products');
    if (stored) {
      try {
        setProducts(JSON.parse(stored));
        return;
      } catch { /* ignore */ }
    }
    localStorage.setItem('prabhu_products', JSON.stringify(PRODUCTS));
    setProducts(PRODUCTS);
  }, []);

  const product = useMemo(() => {
    return products.find(p => p.slug === slug);
  }, [products, slug]);

  useEffect(() => {
    if (product) {
      const stored = localStorage.getItem('prabhu_recently_viewed');
      let list = [];
      if (stored) {
        try { list = JSON.parse(stored); } catch { list = []; }
      }
      list = list.filter(id => id !== product.id);
      list.unshift(product.id);
      list = list.slice(0, 6); // keep 6
      localStorage.setItem('prabhu_recently_viewed', JSON.stringify(list));
    }
  }, [product]);

  const recentlyViewed = useMemo(() => {
    const stored = localStorage.getItem('prabhu_recently_viewed');
    if (!stored || !product) return [];
    try {
      const ids = JSON.parse(stored);
      return ids.filter(id => id !== product.id).map(id => products.find(p => p.id === id)).filter(Boolean).slice(0, 4);
    } catch {
      return [];
    }
  }, [product, products]);

  if (products.length > 0 && !product) return (
    <div style={{ paddingTop: 'calc(var(--nav-h) + 4rem)', textAlign: 'center', minHeight: '70vh' }}>
      <h1 className="heading-xl" style={{ marginBottom: '1rem' }}>Product Not Found</h1>
      <Link to="/shop"><button className="btn btn-primary">Back to Shop</button></Link>
    </div>
  );

  if (products.length === 0) return (
    <div style={{ paddingTop: 'calc(var(--nav-h) + 4rem)', textAlign: 'center', minHeight: '70vh' }}>
      <p className="body-md">Loading product details...</p>
    </div>
  );

  const cat = CATEGORIES.find(c => c.id === product.category);
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;
  const inWish = isInWishlist(product.id);

  return (
    <div style={{ paddingTop: 'calc(var(--nav-h) + 1.5rem)', minHeight: '100vh' }}>
      <div className="container" style={{ paddingBottom: '4rem' }}>
        {/* Breadcrumb */}
        <div className="breadcrumb" style={{ marginBottom: '2rem' }}>
          <Link to="/">Home</Link><span className="sep">/</span>
          <Link to="/shop">Shop</Link><span className="sep">/</span>
          <span style={{ color: 'var(--ink-700)' }}>{product.name}</span>
        </div>

        {/* Product Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', marginBottom: '3rem' }} className="two-col">
          {/* Image Gallery */}
          <div>
            {/* Main Image */}
            <div style={{ background: 'linear-gradient(135deg, var(--surface) 0%, var(--navy-50) 100%)', borderRadius: 20, height: 420, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', border: '1px solid var(--ink-100)', overflow: 'hidden' }}>
              {(product.images && product.images.length > 0) ? (
                <img src={product.images[activeImage] || product.images[0]} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : product.image ? (
                <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="var(--navy-700)" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.15 }}>
                  <circle cx="12" cy="12" r="2"/><path d="M12 10V7M12 17v-3M10 12H7M17 12h-3"/><circle cx="7" cy="7" r="1.5"/><circle cx="17" cy="7" r="1.5"/><circle cx="7" cy="17" r="1.5"/><circle cx="17" cy="17" r="1.5"/>
                </svg>
              )}
              {product.badge && <span className="badge badge-cyan" style={{ position: 'absolute', top: 16, left: 16 }}>{product.badge}</span>}
              {discount > 0 && <span className="badge badge-green" style={{ position: 'absolute', top: 16, left: product.badge ? 110 : 16 }}>{discount}% OFF</span>}
            </div>

            {/* Thumbnails */}
            {product.images && product.images.length > 1 && (
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem', flexWrap: 'wrap' }}>
                {product.images.map((src, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    style={{
                      width: 64, height: 64, borderRadius: 10, overflow: 'hidden',
                      border: activeImage === i ? '2px solid var(--cyan-500)' : '1.5px solid var(--ink-100)',
                      cursor: 'pointer', padding: 0, background: 'var(--surface)',
                      opacity: activeImage === i ? 1 : 0.7,
                      transition: 'all 0.2s'
                    }}
                  >
                    <img src={src} alt={`Thumb ${i + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </button>
                ))}
              </div>
            )}

            {/* Video */}
            {product.video && (
              <div style={{ marginTop: '1rem', borderRadius: 12, overflow: 'hidden', border: '1px solid var(--ink-100)', background: '#000' }}>
                <video src={product.video} controls style={{ width: '100%', maxHeight: 240, display: 'block' }} />
              </div>
            )}
          </div>

          {/* Details */}
          <div>
            <p style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: 'var(--cyan-600)', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '0.5rem' }}>{cat?.name}</p>
            <h1 className="display-lg" style={{ marginBottom: '0.75rem' }}>{product.name}</h1>
            
            {/* Rating */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', gap: '2px' }}>
                {[1,2,3,4,5].map(s => (
                  <svg key={s} width="18" height="18" viewBox="0 0 24 24" fill={s <= Math.round(product.rating) ? '#f59e0b' : '#e5e7eb'} stroke="none">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                ))}
              </div>
              <span style={{ fontSize: '0.875rem', color: 'var(--ink-400)' }}>{product.rating} ({product.reviews} reviews)</span>
            </div>

            {/* Price */}
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <span style={{ fontSize: '2rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--navy-900)' }}>₹{product.price.toLocaleString('en-IN')}</span>
              {product.originalPrice && (
                <>
                  <span style={{ fontSize: '1.125rem', color: 'var(--ink-300)', textDecoration: 'line-through' }}>₹{product.originalPrice.toLocaleString('en-IN')}</span>
                  <span className="badge badge-green">Save ₹{(product.originalPrice - product.price).toLocaleString('en-IN')}</span>
                </>
              )}
            </div>

            <p className="body-lg" style={{ marginBottom: '1.5rem' }}>{product.description}</p>

            {/* Stock */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: product.inStock ? '#22c55e' : '#ef4444' }} />
              <span style={{ fontSize: '0.875rem', fontWeight: 600, color: product.inStock ? '#15803d' : '#dc2626' }}>
                {product.inStock ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>

            {/* Quantity + Add to Cart */}
            <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', border: '1.5px solid var(--ink-200)', borderRadius: 8, overflow: 'hidden' }}>
                <button onClick={() => setQty(Math.max(1, qty-1))} style={{ width: 40, height: 44, border: 'none', background: 'var(--surface)', cursor: 'pointer', fontSize: '1.125rem', fontWeight: 700, color: 'var(--ink-500)' }}>−</button>
                <span style={{ width: 48, textAlign: 'center', fontWeight: 700, fontSize: '0.9375rem' }}>{qty}</span>
                <button onClick={() => setQty(qty+1)} style={{ width: 40, height: 44, border: 'none', background: 'var(--surface)', cursor: 'pointer', fontSize: '1.125rem', fontWeight: 700, color: 'var(--ink-500)' }}>+</button>
              </div>
              <button className="btn btn-primary btn-lg" style={{ flex: 1 }} onClick={() => addItem(product, null, qty)}>
                Add to Cart — ₹{(product.price * qty).toLocaleString('en-IN')}
              </button>
            </div>
            <button className="btn btn-outline" style={{ width: '100%', color: inWish ? '#ef4444' : undefined }} onClick={() => toggleItem(product)}>
              {inWish ? '♥ In Wishlist' : '♡ Add to Wishlist'}
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ borderBottom: '1px solid var(--ink-100)', display: 'flex', gap: '0', marginBottom: '2rem' }}>
          {['specs','reviews'].map(t => (
            <button key={t} onClick={() => setActiveTab(t)} style={{ padding: '0.875rem 1.5rem', border: 'none', background: 'none', cursor: 'pointer', fontWeight: 600, fontSize: '0.9375rem', color: activeTab === t ? 'var(--navy-700)' : 'var(--ink-400)', borderBottom: activeTab === t ? '2px solid var(--navy-700)' : '2px solid transparent', transition: 'all 0.2s', fontFamily: 'var(--font-sans)' }}>
              {t === 'specs' ? 'Specifications' : `Reviews (${product.reviews})`}
            </button>
          ))}
        </div>

        {activeTab === 'specs' && product.specs && (
          <div className="admin-card" style={{ maxWidth: 640 }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <tbody>
                {Object.entries(product.specs).map(([k, v]) => (
                  <tr key={k} style={{ borderBottom: '1px solid var(--ink-100)' }}>
                    <td style={{ padding: '0.875rem 1rem', fontWeight: 600, fontSize: '0.875rem', color: 'var(--ink-500)', width: '40%' }}>{k}</td>
                    <td style={{ padding: '0.875rem 1rem', fontSize: '0.9375rem', color: 'var(--ink-900)' }}>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div style={{ maxWidth: 640 }}>
            <p className="body-md" style={{ padding: '2rem', textAlign: 'center' }}>Reviews will be loaded from the backend. Check back soon!</p>
          </div>
        )}

        {/* Related Products */}
        {related.length > 0 && (
          <div style={{ marginTop: '4rem' }}>
            <h2 className="heading-xl" style={{ marginBottom: '1.5rem' }}>Related Products</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.5rem' }}>
              {related.map(p => (
                <Link key={p.id} to={`/shop/${p.slug}`} className="card" style={{ overflow: 'hidden', textDecoration: 'none' }}>
                  <div style={{ background: 'var(--surface)', height: 160, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                    {(p.images && p.images.length > 0) ? (
                      <img src={p.images[0]} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : p.image ? (
                      <img src={p.image} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--navy-700)" strokeWidth="1" style={{ opacity: 0.12 }}><circle cx="12" cy="12" r="2"/><path d="M12 10V7M12 17v-3M10 12H7M17 12h-3"/></svg>
                    )}
                  </div>
                  <div style={{ padding: '1rem' }}>
                    <p style={{ fontWeight: 650, fontSize: '0.9375rem', color: 'var(--navy-700)', marginBottom: '0.25rem' }}>{p.name}</p>
                    <p style={{ fontWeight: 800, color: 'var(--navy-900)', fontFamily: 'var(--font-display)' }}>₹{p.price.toLocaleString('en-IN')}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
        {/* Recently Viewed Products */}
        {recentlyViewed.length > 0 && (
          <div style={{ marginTop: '4.5rem', borderTop: '1px solid var(--ink-100)', paddingTop: '3rem' }}>
            <h2 className="heading-xl" style={{ marginBottom: '1.5rem' }}>Recently Viewed</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.5rem' }}>
              {recentlyViewed.map(p => (
                <Link key={p.id} to={`/shop/${p.slug}`} className="card" style={{ overflow: 'hidden', textDecoration: 'none' }}>
                  <div style={{ background: 'var(--surface)', height: 160, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                    {(p.images && p.images.length > 0) ? (
                      <img src={p.images[0]} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : p.image ? (
                      <img src={p.image} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--navy-700)" strokeWidth="1" style={{ opacity: 0.12 }}><circle cx="12" cy="12" r="2"/><path d="M12 10V7M12 17v-3M10 12H7M17 12h-3"/></svg>
                    )}
                  </div>
                  <div style={{ padding: '1rem' }}>
                    <p style={{ fontWeight: 650, fontSize: '0.9375rem', color: 'var(--navy-700)', marginBottom: '0.25rem' }}>{p.name}</p>
                    <p style={{ fontWeight: 800, color: 'var(--navy-900)', fontFamily: 'var(--font-display)' }}>₹{p.price.toLocaleString('en-IN')}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
