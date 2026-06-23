import React, { useState, useRef } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { getHeroSlides, saveHeroSlides, addHeroSlide, deleteHeroSlide, updateHeroSlide } from '../../utils/heroStorage';

export default function AdminHeroSlides() {
  const [slides, setSlides] = useState(() => getHeroSlides());
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({ title: '', subtitle: '' });
  const [showAdd, setShowAdd] = useState(false);
  const [newForm, setNewForm] = useState({ title: '', subtitle: '', image: '' });
  const fileRef = useRef(null);
  const [dragId, setDragId] = useState(null);

  const refresh = () => setSlides(getHeroSlides());

  /* ---- Add new slide ---- */
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setNewForm(prev => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleAdd = () => {
    if (!newForm.image || !newForm.title.trim()) return;
    addHeroSlide({
      image: newForm.image,
      title: newForm.title.trim(),
      subtitle: newForm.subtitle.trim(),
    });
    setNewForm({ title: '', subtitle: '', image: '' });
    setShowAdd(false);
    if (fileRef.current) fileRef.current.value = '';
    refresh();
  };

  /* ---- Edit slide ---- */
  const startEdit = (slide) => {
    setEditId(slide.id);
    setEditForm({ title: slide.title, subtitle: slide.subtitle });
  };

  const saveEdit = () => {
    updateHeroSlide(editId, editForm);
    setEditId(null);
    refresh();
  };

  /* ---- Delete slide ---- */
  const handleDelete = (id) => {
    if (!window.confirm('Delete this hero slide?')) return;
    deleteHeroSlide(id);
    refresh();
  };

  /* ---- Toggle active ---- */
  const toggleActive = (id, current) => {
    updateHeroSlide(id, { is_active: !current });
    refresh();
  };

  /* ---- Drag & drop reorder ---- */
  const handleDragStart = (id) => setDragId(id);

  const handleDrop = (targetId) => {
    if (dragId === null || dragId === targetId) return;
    const all = [...slides];
    const dragIdx = all.findIndex(s => s.id === dragId);
    const dropIdx = all.findIndex(s => s.id === targetId);
    const [moved] = all.splice(dragIdx, 1);
    all.splice(dropIdx, 0, moved);
    all.forEach((s, i) => (s.sort_order = i));
    saveHeroSlides(all);
    setDragId(null);
    refresh();
  };

  /* ---- Move up / down ---- */
  const moveSlide = (id, direction) => {
    const all = [...slides].sort((a, b) => a.sort_order - b.sort_order);
    const idx = all.findIndex(s => s.id === id);
    const swapIdx = idx + direction;
    if (swapIdx < 0 || swapIdx >= all.length) return;
    [all[idx].sort_order, all[swapIdx].sort_order] = [all[swapIdx].sort_order, all[idx].sort_order];
    saveHeroSlides(all);
    refresh();
  };

  const sorted = [...slides].sort((a, b) => a.sort_order - b.sort_order);

  return (
    <AdminLayout title="Hero Slides">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <p className="body-md" style={{ color: 'var(--ink-500)' }}>
            Manage homepage hero carousel images. Drag to reorder. Images uploaded here will appear on the homepage.
          </p>
        </div>
        <button className="btn btn-primary btn-sm" onClick={() => setShowAdd(!showAdd)}>
          {showAdd ? 'Cancel' : '+ Add Slide'}
        </button>
      </div>

      {/* Add New Slide Form */}
      {showAdd && (
        <div className="admin-card" style={{ marginBottom: '1.5rem', padding: '1.5rem' }}>
          <h3 style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--navy-700)', fontFamily: 'var(--font-display)', marginBottom: '1rem' }}>
            Add New Slide
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
            <div>
              <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--ink-500)', display: 'block', marginBottom: '0.375rem' }}>Title *</label>
              <input
                className="input"
                value={newForm.title}
                onChange={e => setNewForm(p => ({ ...p, title: e.target.value }))}
                placeholder="e.g. Campus Flight Training"
              />
            </div>
            <div>
              <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--ink-500)', display: 'block', marginBottom: '0.375rem' }}>Subtitle</label>
              <input
                className="input"
                value={newForm.subtitle}
                onChange={e => setNewForm(p => ({ ...p, subtitle: e.target.value }))}
                placeholder="Short description"
              />
            </div>
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--ink-500)', display: 'block', marginBottom: '0.375rem' }}>Image *</label>
            <input
              type="file"
              accept="image/*"
              ref={fileRef}
              onChange={handleFileChange}
              style={{ fontSize: '0.875rem' }}
            />
          </div>
          {newForm.image && (
            <div style={{ marginBottom: '1rem' }}>
              <img src={newForm.image} alt="Preview" style={{ maxHeight: 120, borderRadius: 8, border: '1px solid var(--ink-100)' }} />
            </div>
          )}
          <button className="btn btn-primary btn-sm" onClick={handleAdd} disabled={!newForm.image || !newForm.title.trim()}>
            Upload & Add Slide
          </button>
        </div>
      )}

      {/* Slides List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {sorted.map((slide, idx) => (
          <div
            key={slide.id}
            className="admin-card"
            draggable
            onDragStart={() => handleDragStart(slide.id)}
            onDragOver={e => e.preventDefault()}
            onDrop={() => handleDrop(slide.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1.25rem',
              padding: '1rem 1.25rem',
              opacity: slide.is_active ? 1 : 0.5,
              cursor: 'grab',
              border: dragId === slide.id ? '2px solid var(--cyan-500)' : undefined,
            }}
          >
            {/* Drag Handle */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', color: 'var(--ink-300)', flexShrink: 0 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="3" y1="9" x2="21" y2="9" /><line x1="3" y1="15" x2="21" y2="15" />
              </svg>
            </div>

            {/* Order # */}
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--ink-300)', fontFamily: 'var(--font-mono)', width: '28px', textAlign: 'center', flexShrink: 0 }}>
              #{idx + 1}
            </span>

            {/* Thumbnail */}
            <div style={{ width: 100, height: 64, borderRadius: 8, overflow: 'hidden', flexShrink: 0, background: 'var(--surface)', border: '1px solid var(--ink-100)' }}>
              <img src={slide.image} alt={slide.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>

            {/* Info */}
            <div style={{ flex: 1, minWidth: 0 }}>
              {editId === slide.id ? (
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <input className="input" value={editForm.title} onChange={e => setEditForm(p => ({ ...p, title: e.target.value }))} style={{ fontSize: '0.875rem' }} />
                  <input className="input" value={editForm.subtitle} onChange={e => setEditForm(p => ({ ...p, subtitle: e.target.value }))} style={{ fontSize: '0.875rem' }} placeholder="Subtitle" />
                  <button className="btn btn-primary btn-sm" onClick={saveEdit}>Save</button>
                  <button className="btn btn-outline btn-sm" onClick={() => setEditId(null)}>Cancel</button>
                </div>
              ) : (
                <>
                  <p style={{ fontWeight: 650, color: 'var(--navy-700)', fontSize: '0.9375rem' }}>{slide.title}</p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--ink-400)', marginTop: '0.125rem' }}>{slide.subtitle}</p>
                </>
              )}
            </div>

            {/* Status Badge */}
            <span
              onClick={() => toggleActive(slide.id, slide.is_active)}
              style={{
                fontSize: '0.7rem', fontWeight: 600, padding: '0.2rem 0.625rem', borderRadius: 100, cursor: 'pointer',
                background: slide.is_active ? '#05966918' : '#6b728018',
                color: slide.is_active ? '#059669' : '#6b7280',
                border: `1px solid ${slide.is_active ? '#05966930' : '#6b728030'}`,
              }}
            >
              {slide.is_active ? 'Active' : 'Hidden'}
            </span>

            {/* Actions */}
            <div style={{ display: 'flex', gap: '0.375rem', flexShrink: 0 }}>
              <button
                title="Move up"
                onClick={() => moveSlide(slide.id, -1)}
                disabled={idx === 0}
                style={{ background: 'none', border: '1px solid var(--ink-100)', borderRadius: 6, padding: '0.3rem', cursor: idx === 0 ? 'not-allowed' : 'pointer', opacity: idx === 0 ? 0.3 : 1 }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--navy-700)" strokeWidth="2" strokeLinecap="round"><path d="M18 15l-6-6-6 6" /></svg>
              </button>
              <button
                title="Move down"
                onClick={() => moveSlide(slide.id, 1)}
                disabled={idx === sorted.length - 1}
                style={{ background: 'none', border: '1px solid var(--ink-100)', borderRadius: 6, padding: '0.3rem', cursor: idx === sorted.length - 1 ? 'not-allowed' : 'pointer', opacity: idx === sorted.length - 1 ? 0.3 : 1 }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--navy-700)" strokeWidth="2" strokeLinecap="round"><path d="M6 9l6 6 6-6" /></svg>
              </button>
              <button
                title="Edit"
                onClick={() => startEdit(slide)}
                style={{ background: 'none', border: '1px solid var(--ink-100)', borderRadius: 6, padding: '0.3rem', cursor: 'pointer' }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--cyan-600)" strokeWidth="2" strokeLinecap="round"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
              </button>
              <button
                title="Delete"
                onClick={() => handleDelete(slide.id)}
                style={{ background: 'none', border: '1px solid #fecaca', borderRadius: 6, padding: '0.3rem', cursor: 'pointer' }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round"><path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m3 0v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6h14" /><line x1="10" y1="11" x2="10" y2="17" /><line x1="14" y1="11" x2="14" y2="17" /></svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      {sorted.length === 0 && (
        <div className="admin-card" style={{ padding: '3rem', textAlign: 'center' }}>
          <p style={{ color: 'var(--ink-400)', fontSize: '0.9375rem' }}>No hero slides yet. Click "+ Add Slide" to get started.</p>
        </div>
      )}
    </AdminLayout>
  );
}
