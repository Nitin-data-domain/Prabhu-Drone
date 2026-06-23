import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { getStoredBlogs, saveStoredBlogs } from '../../utils/blogStorage';

const EMPTY = { 
  title: '', 
  excerpt: '', 
  content: '',
  category: 'Guides', 
  date: new Date().toISOString().split('T')[0], 
  readTime: '5 min', 
  author: 'Admin Team', 
  slug: '',
  images: ['', '', '', ''],
  video: '',
  publisherPhoto: ''
};

export default function AdminBlogs() {
  const [blogs, setBlogs] = useState([]);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 20;

  useEffect(() => {
    setBlogs(getStoredBlogs());
  }, []);

  const openAdd = () => { 
    setForm({ 
      ...EMPTY, 
      date: new Date().toISOString().split('T')[0],
      images: ['', '', '', ''],
      publisherPhoto: ''
    }); 
    setModal('add'); 
  };

  const openEdit = (b) => { 
    const bImages = b.images && Array.isArray(b.images) ? b.images : [];
    const paddedImages = [...bImages, '', '', '', ''].slice(0, 4);
    
    setForm({ 
      ...EMPTY,
      ...b,
      images: paddedImages,
      video: b.video || '',
      publisherPhoto: b.publisherPhoto || ''
    }); 
    setModal(b); 
  };

  const generateSlug = (title) => {
    return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  };

  const save = () => {
    const slug = form.slug || generateSlug(form.title);
    const cleanedImages = form.images.filter(img => img.trim() !== '');
    const updatedPost = { 
      ...form, 
      slug, 
      images: cleanedImages,
      video: form.video.trim(),
      publisherPhoto: form.publisherPhoto
    };

    let updatedBlogs;
    if (modal === 'add') {
      updatedBlogs = [{ ...updatedPost, id: Date.now() }, ...blogs];
    } else {
      updatedBlogs = blogs.map(b => b.id === modal.id ? { ...updatedPost, id: modal.id } : b);
    }
    setBlogs(updatedBlogs);
    saveStoredBlogs(updatedBlogs);
    setModal(null);
  };

  const del = (id) => {
    const updatedBlogs = blogs.filter(b => b.id !== id);
    setBlogs(updatedBlogs);
    saveStoredBlogs(updatedBlogs);
    const totalPages = Math.ceil(updatedBlogs.length / postsPerPage);
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
  };

  const f = (k) => (e) => setForm(prev => ({ ...prev, [k]: e.target.value }));

  // File Upload Handlers
  const handleImageUpload = (index) => (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        const newImgs = [...form.images];
        newImgs[index] = base64String;
        setForm(prev => ({ ...prev, images: newImgs }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = (index) => {
    const newImgs = [...form.images];
    newImgs[index] = '';
    setForm(prev => ({ ...prev, images: newImgs }));
  };

  const handlePublisherPhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setForm(prev => ({ ...prev, publisherPhoto: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Pagination calculation
  const totalPages = Math.ceil(blogs.length / postsPerPage);
  const displayedBlogs = blogs.slice((currentPage - 1) * postsPerPage, currentPage * postsPerPage);

  const nextPage = () => setCurrentPage(p => Math.min(totalPages, p + 1));
  const prevPage = () => setCurrentPage(p => Math.max(1, p - 1));

  return (
    <AdminLayout title="Blog Posts">
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.5rem' }}>
        <button className="btn btn-primary" onClick={openAdd}>+ Create Blog Post</button>
      </div>

      <div className="admin-card" style={{ padding: 0, overflow: 'hidden' }}>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Main Photo</th>
              <th>Title</th>
              <th>Category</th>
              <th>Author</th>
              <th>Publish Date</th>
              <th>Read Time</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {displayedBlogs.map(b => {
              const mainPhoto = b.images && b.images[0] ? b.images[0] : null;
              return (
                <tr key={b.id}>
                  <td>
                    <div style={{ width: 50, height: 35, borderRadius: 4, background: 'var(--surface-2)', overflow: 'hidden' }}>
                      {mainPhoto ? (
                        <img src={mainPhoto} alt="Thumbnail" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      ) : (
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', fontSize: '0.65rem', color: 'var(--ink-400)' }}>None</div>
                      )}
                    </div>
                  </td>
                  <td style={{ fontWeight: 600, maxWidth: 300 }}>{b.title}</td>
                  <td><span className="badge badge-cyan">{b.category}</span></td>
                  <td style={{ fontSize: '0.8125rem' }}>{b.author}</td>
                  <td style={{ fontSize: '0.8125rem' }}>{b.date}</td>
                  <td style={{ fontSize: '0.8125rem', color: 'var(--ink-400)' }}>{b.readTime}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="btn btn-outline btn-sm" onClick={() => openEdit(b)}>Edit</button>
                      <button className="btn btn-sm" style={{ background: '#fee2e2', color: '#dc2626', border: '1px solid #fecaca' }} onClick={() => del(b.id)}>Del</button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', padding: '1.25rem 0', borderTop: '1px solid var(--ink-100)', background: 'var(--surface)' }}>
            <button className="btn btn-outline btn-sm" onClick={prevPage} disabled={currentPage === 1}>Previous</button>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--ink-700)' }}>
              Page {currentPage} of {totalPages} (Total: {blogs.length} articles)
            </span>
            <button className="btn btn-outline btn-sm" onClick={nextPage} disabled={currentPage === totalPages}>Next</button>
          </div>
        )}
      </div>

      {modal && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal-box" style={{ maxWidth: 620, maxHeight: '90vh', overflowY: 'auto' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', borderBottom: '1px solid var(--ink-100)', paddingBottom: '0.75rem' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--navy-700)' }}>{modal === 'add' ? 'Create Blog Post' : 'Edit Blog Post'}</h2>
              <button onClick={() => setModal(null)} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--ink-400)', outline: 'none' }}>×</button>
            </div>
            
            <div style={{ display: 'grid', gap: '1rem' }}>
              <div>
                <label className="label">Title</label>
                <input className="input" type="text" placeholder="e.g. LiPo Battery Care Guide" value={form.title} onChange={f('title')} />
              </div>
              <div>
                <label className="label">Excerpt</label>
                <textarea className="input" style={{ height: 50, resize: 'none' }} placeholder="Short preview text..." value={form.excerpt} onChange={f('excerpt')} />
              </div>
              <div>
                <label className="label">Full Content</label>
                <textarea className="input" style={{ height: 120, resize: 'vertical' }} placeholder="Write the main blog article content here..." value={form.content} onChange={f('content')} />
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label className="label">Author Name</label>
                  <input className="input" type="text" value={form.author} onChange={f('author')} />
                </div>
                <div>
                  <label className="label">Read Time</label>
                  <input className="input" type="text" placeholder="e.g. 8 min" value={form.readTime} onChange={f('readTime')} />
                </div>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label className="label">Category</label>
                  <select className="input" value={form.category} onChange={f('category')}>
                    {['Guides', 'Education', 'Technical', 'Tutorials', 'Industry'].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label">Publish Date</label>
                  <input className="input" type="date" value={form.date} onChange={f('date')} />
                </div>
              </div>

              {/* Publisher / Author Avatar Upload */}
              <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '1.5rem', alignItems: 'center', borderTop: '1px solid var(--ink-100)', paddingTop: '1rem' }}>
                <div>
                  <label className="label" style={{ fontWeight: 700, color: 'var(--navy-900)', marginBottom: '0.25rem' }}>Publisher Photograph</label>
                  <p style={{ fontSize: '0.75rem', color: 'var(--ink-400)', margin: 0 }}>Upload a photo of the author/publisher to display next to their name in the article details.</p>
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <div style={{ 
                    width: '64px', 
                    height: '64px', 
                    borderRadius: '50%', 
                    border: '2px dashed var(--ink-200)', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    position: 'relative', 
                    overflow: 'hidden',
                    background: 'var(--surface)'
                  }}>
                    {form.publisherPhoto ? (
                      <>
                        <img src={form.publisherPhoto} alt="Publisher avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        <button 
                          type="button"
                          onClick={() => setForm(prev => ({ ...prev, publisherPhoto: '' }))}
                          style={{
                            position: 'absolute',
                            inset: 0,
                            background: 'rgba(239, 68, 68, 0.8)',
                            color: 'white',
                            border: 'none',
                            fontSize: '0.65rem',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                        >
                          Remove
                        </button>
                      </>
                    ) : (
                      <label style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', width: '100%', height: '100%' }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ink-400)" strokeWidth="1.5">
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                          <circle cx="12" cy="7" r="4"/>
                        </svg>
                        <span style={{ fontSize: '0.6rem', color: 'var(--ink-500)', marginTop: '2px' }}>Upload</span>
                        <input 
                          type="file" 
                          accept="image/*" 
                          onChange={handlePublisherPhotoUpload} 
                          style={{ display: 'none' }} 
                        />
                      </label>
                    )}
                  </div>
                </div>
              </div>

              {/* Images Block (Uploads from Device) */}
              <div style={{ borderTop: '1px solid var(--ink-100)', paddingTop: '1rem' }}>
                <label className="label" style={{ fontWeight: 700, color: 'var(--navy-900)', display: 'block', marginBottom: '0.25rem' }}>Blog Images (Up to 4)</label>
                <p style={{ fontSize: '0.75rem', color: 'var(--ink-400)', marginBottom: '0.75rem' }}>Upload files from your device. First image is the main thumbnail displayed on listing cards.</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem' }}>
                  {[0, 1, 2, 3].map(i => {
                    const imgVal = form.images[i];
                    return (
                      <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                        <span style={{ fontSize: '0.65rem', color: 'var(--ink-500)', fontWeight: 600, textAlign: 'center', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                          Img {i + 1} {i === 0 && "(Main)"}
                        </span>
                        
                        <div style={{ 
                          border: '2px dashed var(--ink-200)', 
                          borderRadius: '6px', 
                          padding: '0.25rem', 
                          background: 'var(--surface)', 
                          display: 'flex', 
                          flexDirection: 'column', 
                          alignItems: 'center', 
                          justifyContent: 'center',
                          height: '75px',
                          position: 'relative',
                          overflow: 'hidden'
                        }}>
                          {imgVal ? (
                            <>
                              <img src={imgVal} alt={`Preview ${i + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '4px' }} />
                              <button 
                                type="button"
                                onClick={() => removeImage(i)}
                                style={{
                                  position: 'absolute',
                                  top: '2px',
                                  right: '2px',
                                  background: 'rgba(239, 68, 68, 0.9)',
                                  color: 'white',
                                  border: 'none',
                                  borderRadius: '50%',
                                  width: '16px',
                                  height: '16px',
                                  fontSize: '0.6rem',
                                  cursor: 'pointer',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center'
                                }}
                              >
                                ×
                              </button>
                            </>
                          ) : (
                            <label style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', width: '100%', height: '100%' }}>
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ink-400)" strokeWidth="1.5">
                                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                                <circle cx="8.5" cy="8.5" r="1.5"/>
                                <polyline points="21 15 16 10 5 21"/>
                              </svg>
                              <span style={{ fontSize: '0.6rem', color: 'var(--ink-500)', marginTop: '2px' }}>Upload</span>
                              <input 
                                type="file" 
                                accept="image/*" 
                                onChange={handleImageUpload(i)} 
                                style={{ display: 'none' }} 
                              />
                            </label>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Video Block */}
              <div>
                <label className="label">YouTube or Google Drive Video Link (Optional)</label>
                <input 
                  className="input" 
                  type="text" 
                  placeholder="e.g. https://www.youtube.com/watch?v=dQw4w9WgXcQ" 
                  value={form.video || ''} 
                  onChange={f('video')} 
                />
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', borderTop: '1px solid var(--ink-100)', paddingTop: '1rem' }}>
              <button className="btn btn-primary" style={{ flex: 1 }} onClick={save}>Publish Post</button>
              <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => setModal(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
