import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const PARENT_CATS = [
  { id: 'all', label: 'All Products' },
  { id: 'drones', label: 'Drones' },
  { id: 'uav-testing', label: 'UAV Testing' },
  { id: 'am-solutions', label: 'AM Solutions' },
];

const SORT_OPTIONS = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
];

function HeartIcon({ filled }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
    </svg>
  );
}

function StarRating({ rating, count }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
      <div style={{ display: 'flex', gap: '1px' }}>
        {[1,2,3,4,5].map(s => (
          <svg key={s} width="14" height="14" viewBox="0 0 24 24" fill={s <= Math.round(rating) ? '#f59e0b' : '#e5e7eb'} stroke="none">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        ))}
      </div>
      <span style={{ fontSize: '0.75rem', color: 'var(--ink-400)' }}>{rating} ({count})</span>
    </div>
  );
}

function ProductCard({ product, isComparing, onCompareToggle }) {
  const { addItem } = useCart();
  const { isInWishlist, toggleItem } = useWishlist();
  const inWish = isInWishlist(product.id);
  const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;

  return (
    <div className="card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      {/* Image */}
      <div style={{ position: 'relative', background: 'linear-gradient(135deg, var(--surface) 0%, var(--navy-50) 100%)', height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        {(product.images && product.images.length > 0) ? (
          <img src={product.images[0]} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }} className="product-card-img" />
        ) : product.image ? (
          <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }} className="product-card-img" />
        ) : (
          <div style={{ fontSize: '3rem', opacity: 0.15 }}>
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--navy-700)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="2" /><path d="M12 10V7M12 17v-3M10 12H7M17 12h-3" /><circle cx="7" cy="7" r="1.5" /><circle cx="17" cy="7" r="1.5" /><circle cx="7" cy="17" r="1.5" /><circle cx="17" cy="17" r="1.5" />
            </svg>
          </div>
        )}
        {/* Badges */}
        <div style={{ position: 'absolute', top: 12, left: 12, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {product.badge && <span className="badge badge-cyan">{product.badge}</span>}
          {discount > 0 && <span className="badge badge-green">{discount}% OFF</span>}
        </div>
        {/* Wishlist */}
        <button onClick={(e) => { e.preventDefault(); toggleItem(product); }} style={{ position: 'absolute', top: 12, right: 12, width: 36, height: 36, borderRadius: '50%', background: 'var(--white)', border: '1px solid var(--ink-100)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: inWish ? '#ef4444' : 'var(--ink-300)', transition: 'all 0.2s', zIndex: 5 }}>
          <HeartIcon filled={inWish} />
        </button>
      </div>

      {/* Compare Checkbox */}
      <div style={{ position: 'absolute', top: 12, left: product.badge || discount > 0 ? 100 : 12, zIndex: 5 }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', background: 'var(--white)', padding: '0.25rem 0.5rem', borderRadius: '4px', border: '1px solid var(--ink-100)', fontSize: '0.75rem', fontWeight: 600, color: 'var(--navy-700)', cursor: 'pointer' }}>
          <input type="checkbox" checked={isComparing} onChange={() => onCompareToggle(product)} style={{ cursor: 'pointer' }} />
          Compare
        </label>
      </div>

      {/* Info */}
      <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <p style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: 'var(--cyan-600)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
          {CATEGORIES.find(c => c.id === product.category)?.name}
        </p>
        <Link to={`/shop/${product.slug}`} style={{ fontSize: '1rem', fontWeight: 650, color: 'var(--navy-700)', lineHeight: 1.3, fontFamily: 'var(--font-display)' }}>
          {product.name}
        </Link>
        <StarRating rating={product.rating} count={product.reviews} />
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginTop: 'auto', paddingTop: '0.5rem' }}>
          <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--navy-900)', fontFamily: 'var(--font-display)' }}>₹{product.price.toLocaleString('en-IN')}</span>
          {product.originalPrice && <span style={{ fontSize: '0.875rem', color: 'var(--ink-300)', textDecoration: 'line-through' }}>₹{product.originalPrice.toLocaleString('en-IN')}</span>}
        </div>
        <button className="btn btn-primary btn-sm" style={{ marginTop: '0.5rem', width: '100%' }} onClick={(e) => { e.preventDefault(); addItem(product); }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/></svg>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const catParam = searchParams.get('cat') || 'all';

  const [products, setProducts] = useState([]);
  const [sort, setSort] = useState('popular');
  const [search, setSearch] = useState('');
  const [maxPrice, setMaxPrice] = useState(250000);
  const [compareList, setCompareList] = useState([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [recentlyViewed, setRecentlyViewed] = useState([]);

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

  const parentCat = useMemo(() => {
    if (catParam === 'all') return 'all';
    if (PARENT_CATS.some(p => p.id === catParam)) return catParam;
    const sub = CATEGORIES.find(c => c.id === catParam);
    return sub ? sub.parent : 'all';
  }, [catParam]);

  const subCat = useMemo(() => {
    if (catParam === 'all') return 'all';
    if (PARENT_CATS.some(p => p.id === catParam)) return 'all';
    const sub = CATEGORIES.find(c => c.id === catParam);
    return sub ? sub.id : 'all';
  }, [catParam]);

  const handleParentCatChange = (id) => {
    const newParams = new URLSearchParams(searchParams);
    if (id === 'all') {
      newParams.delete('cat');
    } else {
      newParams.set('cat', id);
    }
    setSearchParams(newParams);
  };

  const handleSubCatChange = (id) => {
    const newParams = new URLSearchParams(searchParams);
    if (id === 'all') {
      newParams.set('cat', parentCat);
    } else {
      newParams.set('cat', id);
    }
    setSearchParams(newParams);
  };

  // Load recently viewed
  useEffect(() => {
    const stored = localStorage.getItem('prabhu_recently_viewed');
    if (stored && products.length > 0) {
      try {
        const ids = JSON.parse(stored);
        const list = ids.map(id => products.find(p => p.id === id)).filter(Boolean);
        setRecentlyViewed(list);
      } catch { /* ignore */ }
    }
  }, [products]);

  const subCategories = useMemo(() => {
    if (parentCat === 'all') return CATEGORIES;
    return CATEGORIES.filter(c => c.parent === parentCat);
  }, [parentCat]);

  const filtered = useMemo(() => {
    let result = [...products];
    if (parentCat !== 'all') {
      const catIds = CATEGORIES.filter(c => c.parent === parentCat).map(c => c.id);
      result = result.filter(p => catIds.includes(p.category));
    }
    if (subCat !== 'all') result = result.filter(p => p.category === subCat);
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }
    result = result.filter(p => p.price <= maxPrice);
    switch (sort) {
      case 'price-low': result.sort((a,b) => a.price - b.price); break;
      case 'price-high': result.sort((a,b) => b.price - a.price); break;
      case 'rating': result.sort((a,b) => b.rating - a.rating); break;
      default: result.sort((a,b) => b.reviews - a.reviews);
    }
    return result;
  }, [products, parentCat, subCat, sort, search, maxPrice]);

  const handleCompareToggle = (product) => {
    setCompareList(prev => {
      if (prev.some(p => p.id === product.id)) {
        return prev.filter(p => p.id !== product.id);
      }
      if (prev.length >= 3) {
        alert("You can compare up to 3 products at a time.");
        return prev;
      }
      return [...prev, product];
    });
  };

  // Extract all unique spec keys from compared items
  const specKeys = useMemo(() => {
    const keys = new Set();
    compareList.forEach(p => {
      if (p.specs) {
        Object.keys(p.specs).forEach(k => keys.add(k));
      }
    });
    return Array.from(keys);
  }, [compareList]);

  return (
    <div style={{ paddingTop: 'calc(var(--nav-h) + 2rem)', minHeight: '100vh' }}>
      {/* Hero Banner */}
      <div style={{ background: 'linear-gradient(135deg, var(--navy-950) 0%, var(--navy-800) 50%, var(--cyan-700) 100%)', padding: '3.5rem 0 3rem', marginBottom: '2rem' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>Prabhu Drone Store</p>
          <h1 className="display-xl" style={{ color: 'white', marginBottom: '0.75rem' }}>Shop Drones & Equipment</h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.0625rem', maxWidth: 560, margin: '0 auto 1.5rem' }}>
            Professional-grade drones, testing equipment, and 3D printing solutions.
          </p>
          <div style={{ maxWidth: 480, margin: '0 auto', position: 'relative' }}>
            <input className="input" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." style={{ paddingLeft: '2.75rem', background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', color: 'white', backdropFilter: 'blur(8px)' }} />
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }}><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: '6rem' }}>
        {/* Filters and Price range */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '2rem', marginBottom: '2rem' }} className="shop-layout">
          {/* Main Content Area */}
          <div>
            {/* Filters bar */}
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1.5rem', alignItems: 'center' }}>
              {PARENT_CATS.map(c => (
                <button key={c.id} className={`btn btn-sm ${parentCat === c.id ? 'btn-primary' : 'btn-outline'}`} onClick={() => handleParentCatChange(c.id)}>
                  {c.label}
                </button>
              ))}
              <div style={{ marginLeft: 'auto' }}>
                <select className="input" value={sort} onChange={e => setSort(e.target.value)} style={{ width: 'auto', padding: '0.5rem 1rem', fontSize: '0.8125rem' }}>
                  {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              </div>
            </div>

            {/* Sub-category pills */}
            {parentCat !== 'all' && (
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                <button className={`btn btn-sm ${subCat === 'all' ? 'btn-accent' : 'btn-ghost'}`} onClick={() => handleSubCatChange('all')}>All</button>
                {subCategories.map(c => (
                  <button key={c.id} className={`btn btn-sm ${subCat === c.id ? 'btn-accent' : 'btn-ghost'}`} onClick={() => handleSubCatChange(c.id)}>{c.name}</button>
                ))}
              </div>
            )}

            {/* Results */}
            <p style={{ fontSize: '0.875rem', color: 'var(--ink-400)', marginBottom: '1.25rem' }}>
              Showing <strong style={{ color: 'var(--ink-700)' }}>{filtered.length}</strong> products
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
              {filtered.map(p => (
                <ProductCard 
                  key={p.id} 
                  product={p} 
                  isComparing={compareList.some(item => item.id === p.id)}
                  onCompareToggle={handleCompareToggle}
                />
              ))}
            </div>

            {filtered.length === 0 && (
              <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
                <p style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--navy-700)', marginBottom: '0.5rem' }}>No products found</p>
                <p className="body-md">Try adjusting your filters or search terms.</p>
              </div>
            )}
          </div>

          {/* Sidebar Filters */}
          <div style={{ position: 'sticky', top: 'calc(var(--nav-h) + 1rem)' }}>
            <div className="card" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--navy-700)', marginBottom: '1.25rem', fontFamily: 'var(--font-display)' }}>Filter by Price</h3>
              <div style={{ marginBottom: '1rem' }}>
                <input 
                  type="range" 
                  min="0" 
                  max="250000" 
                  step="5000"
                  value={maxPrice} 
                  onChange={e => setMaxPrice(Number(e.target.value))} 
                  style={{ width: '100%', accentColor: 'var(--cyan-500)', cursor: 'pointer' }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', color: 'var(--ink-400)', marginTop: '0.5rem' }}>
                  <span>₹0</span>
                  <span>Max: ₹{maxPrice.toLocaleString('en-IN')}</span>
                </div>
              </div>
              <button className="btn btn-outline btn-sm" style={{ width: '100%' }} onClick={() => setMaxPrice(250000)}>
                Reset Price Filter
              </button>
            </div>
          </div>
        </div>

        {/* Recently Viewed Products */}
        {recentlyViewed.length > 0 && (
          <div style={{ marginTop: '4rem', borderTop: '1px solid var(--ink-100)', paddingTop: '3rem' }}>
            <h2 className="heading-xl" style={{ marginBottom: '1.5rem' }}>Recently Viewed</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.5rem' }}>
              {recentlyViewed.slice(0, 4).map(p => (
                <Link key={p.id} to={`/shop/${p.slug}`} className="card" style={{ overflow: 'hidden', textDecoration: 'none' }}>
                  <div style={{ background: 'var(--surface)', height: 160, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--navy-700)" strokeWidth="1" style={{ opacity: 0.12 }}><circle cx="12" cy="12" r="2"/><path d="M12 10V7M12 17v-3M10 12H7M17 12h-3"/></svg>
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

      {/* Floating Compare Bar */}
      {compareList.length > 0 && (
        <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: 'var(--white)', borderTop: '2px solid var(--navy-800)', boxShadow: '0 -4px 20px rgba(0,0,0,0.1)', padding: '1rem 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', zIndex: 100 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <p style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--navy-900)' }}>
              Compare ({compareList.length} of 3)
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              {compareList.map(p => (
                <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--surface)', padding: '0.25rem 0.5rem', borderRadius: 4, border: '1px solid var(--ink-100)' }}>
                  <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--ink-700)' }}>{p.name}</span>
                  <button onClick={() => handleCompareToggle(p)} style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#ef4444', fontWeight: 700, fontSize: '0.875rem' }}>×</button>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button className="btn btn-ghost btn-sm" onClick={() => setCompareList([])}>Clear All</button>
            <button className="btn btn-primary btn-sm" onClick={() => setCompareOpen(true)}>Compare Now</button>
          </div>
        </div>
      )}

      {/* Compare Modal */}
      {compareOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 110, padding: '2rem' }}>
          <div style={{ background: 'var(--white)', borderRadius: 16, width: '100%', maxWidth: 900, maxHeight: '90vh', overflowY: 'auto', padding: '2.5rem', position: 'relative' }}>
            <button onClick={() => setCompareOpen(false)} style={{ position: 'absolute', top: 20, right: 20, border: 'none', background: 'none', cursor: 'pointer', fontSize: '1.5rem', color: 'var(--ink-400)' }}>×</button>
            <h2 className="heading-xl" style={{ marginBottom: '2rem' }}>Compare Products</h2>
            
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--ink-100)' }}>
                  <th style={{ padding: '1rem', width: '25%' }}>Spec / Feature</th>
                  {compareList.map(p => (
                    <th key={p.id} style={{ padding: '1rem' }}>
                      <p style={{ fontWeight: 750, color: 'var(--navy-900)', fontSize: '0.9375rem' }}>{p.name}</p>
                      <p style={{ fontWeight: 800, color: 'var(--cyan-600)', fontSize: '1.0625rem', marginTop: '0.25rem' }}>₹{p.price.toLocaleString('en-IN')}</p>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid var(--ink-100)' }}>
                  <td style={{ padding: '1rem', fontWeight: 600, color: 'var(--ink-500)' }}>Rating</td>
                  {compareList.map(p => (
                    <td key={p.id} style={{ padding: '1rem' }}>
                      <StarRating rating={p.rating} count={p.reviews} />
                    </td>
                  ))}
                </tr>
                {specKeys.map(k => (
                  <tr key={k} style={{ borderBottom: '1px solid var(--ink-100)' }}>
                    <td style={{ padding: '1rem', fontWeight: 600, color: 'var(--ink-500)' }}>{k}</td>
                    {compareList.map(p => (
                      <td key={p.id} style={{ padding: '1rem', fontSize: '0.875rem' }}>
                        {p.specs && p.specs[k] ? p.specs[k] : 'N/A'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .shop-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
