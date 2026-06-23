import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getStoredBlogs } from '../utils/blogStorage';

export default function BlogPage() {
  const [blogs, setBlogs] = useState([]);
  const [cat, setCat] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 20;

  useEffect(() => {
    setBlogs(getStoredBlogs());
  }, []);

  const handleCatChange = (categoryName) => {
    setCat(categoryName);
    setCurrentPage(1);
  };

  const filtered = cat === 'All' ? blogs : blogs.filter(p => p.category === cat);
  const blogCategories = ['All', ...new Set(blogs.map(p => p.category))];

  // Pagination calculation
  const totalPages = Math.ceil(filtered.length / postsPerPage);
  const displayedBlogs = filtered.slice((currentPage - 1) * postsPerPage, currentPage * postsPerPage);

  const nextPage = () => setCurrentPage(p => Math.min(totalPages, p + 1));
  const prevPage = () => setCurrentPage(p => Math.max(1, p - 1));

  return (
    <div style={{ paddingTop: 'calc(var(--nav-h) + 2rem)', minHeight: '100vh', background: 'var(--white)' }}>
      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg, var(--navy-950) 0%, var(--navy-800) 100%)', padding: '3.5rem 0 3rem', marginBottom: '2.5rem' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <p className="eyebrow" style={{ marginBottom: '0.75rem', color: 'var(--cyan-300)' }}>Blog & Resources</p>
          <h1 className="display-xl" style={{ color: 'white', marginBottom: '0.75rem' }}>Insights & Tutorials</h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.0625rem', maxWidth: 520, margin: '0 auto' }}>
            Latest articles on drones, UAV technology, 3D printing, and STEM education.
          </p>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: '5rem' }}>
        {/* Category pills */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem', borderBottom: '1px solid var(--ink-100)', paddingBottom: '1rem' }}>
          {blogCategories.map(c => (
            <button 
              key={c} 
              className={`btn btn-sm ${cat === c ? 'btn-primary' : 'btn-ghost'}`} 
              onClick={() => handleCatChange(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Posts grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '2rem' }}>
          {displayedBlogs.map(post => {
            const mainImg = post.images && post.images[0] ? post.images[0] : null;
            return (
              <Link key={post.id} to={`/blog/${post.slug}`} className="card" style={{ overflow: 'hidden', textDecoration: 'none', display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div style={{ height: 210, background: 'linear-gradient(135deg, var(--navy-50) 0%, var(--cyan-50) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', position: 'relative' }}>
                  {mainImg ? (
                    <img src={mainImg} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--navy-700)" strokeWidth="0.8" style={{ opacity: 0.15 }}><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>
                  )}
                </div>
                <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <span className="badge badge-cyan">{post.category}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--ink-500)', fontWeight: 500 }}>{post.readTime} read</span>
                  </div>
                  <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--navy-900)', lineHeight: 1.35, marginBottom: '0.5rem', fontFamily: 'var(--font-display)' }}>{post.title}</h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--ink-500)', lineHeight: 1.6, marginBottom: '1.5rem', flexGrow: 1 }}>{post.excerpt}</p>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: 'var(--ink-400)', borderTop: '1px solid var(--ink-100)', paddingTop: '1rem', marginTop: 'auto' }}>
                    <span style={{ fontWeight: 600, color: 'var(--navy-700)' }}>{post.author}</span>
                    <span>{post.date}</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', marginTop: '3.5rem' }}>
            <button className="btn btn-outline btn-sm" onClick={prevPage} disabled={currentPage === 1}>Previous</button>
            <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--ink-700)' }}>
              Page {currentPage} of {totalPages}
            </span>
            <button className="btn btn-outline btn-sm" onClick={nextPage} disabled={currentPage === totalPages}>Next</button>
          </div>
        )}
      </div>
    </div>
  );
}
