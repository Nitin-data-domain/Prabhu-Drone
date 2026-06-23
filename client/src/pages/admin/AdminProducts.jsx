import React, { useState, useEffect, useRef } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { PRODUCTS, CATEGORIES } from '../../data/products';

const STATUSES = ['In Stock', 'Low Stock', 'Out of Stock'];
const STATUS_COLOR = { 'In Stock': '#059669', 'Low Stock': '#d97706', 'Out of Stock': '#dc2626' };
const MAX_IMAGES = 5;

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({ name: '', category: CATEGORIES[0]?.id || '', price: '', stock: '', status: 'In Stock', description: '', images: [], video: '' });
  const imgInputRef = useRef(null);
  const vidInputRef = useRef(null);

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

  const generateSlug = (name) => {
    return name
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  const getCatName = (catId) => {
    const c = CATEGORIES.find(x => x.id === catId);
    return c ? c.name : catId;
  };

  const getStatus = (p) => {
    if (p.status) return p.status;
    if (p.stock !== undefined) {
      const stockNum = Number(p.stock);
      if (stockNum === 0) return 'Out of Stock';
      if (stockNum <= 5) return 'Low Stock';
      return 'In Stock';
    }
    return p.inStock ? 'In Stock' : 'Out of Stock';
  };

  const openAdd = () => {
    setForm({ name: '', category: CATEGORIES[0]?.id || '', price: '', stock: '', status: 'In Stock', description: '', images: [], video: '' });
    setModal('add');
  };

  const openEdit = (p) => {
    setForm({
      name: p.name || '',
      category: p.category || CATEGORIES[0]?.id || '',
      price: p.price || '',
      stock: p.stock !== undefined ? p.stock : '',
      status: getStatus(p),
      description: p.description || '',
      images: p.images || [],
      video: p.video || ''
    });
    setModal(p);
  };

  const f = (k) => (e) => setForm(prev => ({ ...prev, [k]: e.target.value }));

  // --- Image handling ---
  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const remaining = MAX_IMAGES - form.images.length;
    if (remaining <= 0) {
      alert(`Maximum ${MAX_IMAGES} images allowed.`);
      return;
    }
    const toProcess = files.slice(0, remaining);
    toProcess.forEach(file => {
      if (!file.type.startsWith('image/')) return;
      if (file.size > 5 * 1024 * 1024) {
        alert(`Image "${file.name}" exceeds 5MB limit.`);
        return;
      }
      const reader = new FileReader();
      reader.onload = (ev) => {
        setForm(prev => ({ ...prev, images: [...prev.images, ev.target.result] }));
      };
      reader.readAsDataURL(file);
    });
    // Reset input so same file can be re-selected
    e.target.value = '';
  };

  const removeImage = (idx) => {
    setForm(prev => ({ ...prev, images: prev.images.filter((_, i) => i !== idx) }));
  };

  // --- Video handling ---
  const handleVideoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('video/')) {
      alert('Please select a valid video file.');
      return;
    }
    if (file.size > 20 * 1024 * 1024) {
      alert('Video exceeds 20MB limit.');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      setForm(prev => ({ ...prev, video: ev.target.result }));
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const removeVideo = () => {
    setForm(prev => ({ ...prev, video: '' }));
  };

  const save = () => {
    if (!form.name.trim()) {
      alert("Product name is required.");
      return;
    }
    if (!form.images || form.images.length === 0) {
      alert("At least 1 product image is required.");
      return;
    }
    const priceNum = +form.price || 0;
    const stockNum = +form.stock || 0;

    let updatedList;
    if (modal === 'add') {
      const newProduct = {
        id: Date.now(),
        slug: generateSlug(form.name),
        name: form.name,
        category: form.category,
        price: priceNum,
        originalPrice: priceNum,
        stock: stockNum,
        inStock: stockNum > 0,
        status: form.status,
        description: form.description,
        images: form.images,
        image: form.images[0] || null,
        video: form.video || '',
        rating: 5.0,
        reviews: 0,
        badge: 'New',
        specs: {}
      };
      updatedList = [...products, newProduct];
    } else {
      updatedList = products.map(p => {
        if (p.id === modal.id) {
          return {
            ...p,
            name: form.name,
            slug: p.name === form.name ? p.slug : generateSlug(form.name),
            category: form.category,
            price: priceNum,
            stock: stockNum,
            inStock: stockNum > 0,
            status: form.status,
            description: form.description,
            images: form.images,
            image: form.images[0] || null,
            video: form.video || ''
          };
        }
        return p;
      });
    }

    setProducts(updatedList);
    localStorage.setItem('prabhu_products', JSON.stringify(updatedList));
    setModal(null);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      const updatedList = products.filter(x => x.id !== id);
      setProducts(updatedList);
      localStorage.setItem('prabhu_products', JSON.stringify(updatedList));
    }
  };

  return (
    <AdminLayout title="Drones & Products">
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.5rem' }}>
        <button className="btn btn-primary" onClick={openAdd}>+ Add Product</button>
      </div>
      <div className="admin-card" style={{ padding: 0, overflow: 'hidden' }}>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Product Name</th>
              <th>Category</th>
              <th>Price (₹)</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => {
              const statusStr = getStatus(p);
              const color = STATUS_COLOR[statusStr] || '#6b7280';
              const stockVal = p.stock !== undefined ? p.stock : (p.inStock ? 10 : 0);
              const thumb = (p.images && p.images.length > 0) ? p.images[0] : p.image;
              return (
                <tr key={p.id}>
                  <td>
                    {thumb ? (
                      <img src={thumb} alt={p.name} style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 8, border: '1px solid var(--ink-100)' }} />
                    ) : (
                      <div style={{ width: 48, height: 48, background: 'var(--surface)', borderRadius: 8, border: '1px solid var(--ink-100)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--ink-300)" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="m21 15-5-5L5 21" /></svg>
                      </div>
                    )}
                  </td>
                  <td style={{ fontWeight: 600 }}>{p.name}</td>
                  <td><span className="badge badge-navy">{getCatName(p.category)}</span></td>
                  <td>₹{Number(p.price).toLocaleString()}</td>
                  <td>{stockVal} units</td>
                  <td>
                    <span style={{
                      background: color + '18',
                      color: color,
                      border: `1px solid ${color}30`,
                      borderRadius: 100,
                      padding: '0.2rem 0.75rem',
                      fontSize: '0.75rem',
                      fontWeight: 600
                    }}>
                      {statusStr}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="btn btn-outline btn-sm" onClick={() => openEdit(p)}>Edit</button>
                      <button className="btn btn-sm" style={{ background: '#fee2e2', color: '#dc2626', border: '1px solid #fecaca' }} onClick={() => handleDelete(p.id)}>Del</button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {modal && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()} style={{ maxWidth: 640, maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--navy-700)' }}>
                {modal === 'add' ? 'Add Product' : 'Edit Product'}
              </h2>
              <button onClick={() => setModal(null)} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--ink-400)' }}>×</button>
            </div>
            <div style={{ display: 'grid', gap: '1rem' }}>
              <div>
                <label className="label">Product Name</label>
                <input className="input" placeholder="e.g. FPV Racing Drone Kit" value={form.name} onChange={f('name')} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label className="label">Price (₹)</label>
                  <input className="input" type="number" value={form.price} onChange={f('price')} />
                </div>
                <div>
                  <label className="label">Stock (units)</label>
                  <input className="input" type="number" value={form.stock} onChange={f('stock')} />
                </div>
              </div>
              <div>
                <label className="label">Category</label>
                <select className="input" value={form.category} onChange={f('category')}>
                  {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Status</label>
                <select className="input" value={form.status} onChange={f('status')}>
                  {STATUSES.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Description</label>
                <textarea className="input" rows={3} value={form.description} onChange={f('description')} placeholder="Short product description..." />
              </div>

              {/* ===== Product Images ===== */}
              <div>
                <label className="label" style={{ marginBottom: '0.5rem' }}>
                  Product Images <span style={{ color: '#dc2626' }}>*</span>
                  <span style={{ color: 'var(--ink-400)', fontWeight: 400, fontSize: '0.75rem', marginLeft: '0.5rem' }}>
                    ({form.images.length}/{MAX_IMAGES} — min 1 required)
                  </span>
                </label>

                {/* Image Previews */}
                {form.images.length > 0 && (
                  <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
                    {form.images.map((src, i) => (
                      <div key={i} style={{ position: 'relative', width: 90, height: 90, borderRadius: 10, overflow: 'hidden', border: i === 0 ? '2px solid var(--cyan-500)' : '1px solid var(--ink-100)', flexShrink: 0 }}>
                        <img src={src} alt={`Product ${i + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        {i === 0 && (
                          <span style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'var(--cyan-600)', color: 'white', fontSize: '0.625rem', fontWeight: 700, textAlign: 'center', padding: '2px 0', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                            Primary
                          </span>
                        )}
                        <button
                          onClick={() => removeImage(i)}
                          style={{ position: 'absolute', top: 4, right: 4, width: 20, height: 20, borderRadius: '50%', background: 'rgba(220,38,38,0.9)', color: 'white', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700, lineHeight: 1 }}
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Upload Button */}
                {form.images.length < MAX_IMAGES && (
                  <button
                    type="button"
                    onClick={() => imgInputRef.current?.click()}
                    style={{
                      width: '100%',
                      padding: '1.25rem',
                      background: 'var(--surface)',
                      border: '2px dashed var(--ink-200)',
                      borderRadius: 12,
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '0.375rem',
                      color: 'var(--ink-500)',
                      transition: 'all 0.2s'
                    }}
                  >
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--cyan-500)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <path d="m21 15-5-5L5 21" />
                    </svg>
                    <span style={{ fontSize: '0.8125rem', fontWeight: 600 }}>Click to upload images</span>
                    <span style={{ fontSize: '0.6875rem', color: 'var(--ink-400)' }}>PNG, JPG, WEBP — max 5MB each</span>
                  </button>
                )}
                <input
                  ref={imgInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  style={{ display: 'none' }}
                  onChange={handleImageUpload}
                />
              </div>

              {/* ===== Product Video ===== */}
              <div>
                <label className="label" style={{ marginBottom: '0.5rem' }}>
                  Product Video
                  <span style={{ color: 'var(--ink-400)', fontWeight: 400, fontSize: '0.75rem', marginLeft: '0.5rem' }}>
                    (optional — max 1, 20MB limit)
                  </span>
                </label>

                {form.video ? (
                  <div style={{ position: 'relative', borderRadius: 12, overflow: 'hidden', border: '1px solid var(--ink-100)', background: '#000' }}>
                    <video src={form.video} controls style={{ width: '100%', maxHeight: 180, display: 'block' }} />
                    <button
                      onClick={removeVideo}
                      style={{ position: 'absolute', top: 8, right: 8, padding: '0.25rem 0.625rem', borderRadius: 6, background: 'rgba(220,38,38,0.9)', color: 'white', border: 'none', cursor: 'pointer', fontSize: '0.75rem', fontWeight: 600 }}
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => vidInputRef.current?.click()}
                    style={{
                      width: '100%',
                      padding: '1rem',
                      background: 'var(--surface)',
                      border: '2px dashed var(--ink-200)',
                      borderRadius: 12,
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '0.375rem',
                      color: 'var(--ink-500)',
                      transition: 'all 0.2s'
                    }}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--cyan-500)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="23 7 16 12 23 17 23 7" />
                      <rect x="1" y="5" width="15" height="14" rx="2" />
                    </svg>
                    <span style={{ fontSize: '0.8125rem', fontWeight: 600 }}>Click to upload video</span>
                    <span style={{ fontSize: '0.6875rem', color: 'var(--ink-400)' }}>MP4, WEBM — max 20MB</span>
                  </button>
                )}
                <input
                  ref={vidInputRef}
                  type="file"
                  accept="video/*"
                  style={{ display: 'none' }}
                  onChange={handleVideoUpload}
                />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
              <button className="btn btn-primary" style={{ flex: 1 }} onClick={save}>Save Product</button>
              <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => setModal(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
