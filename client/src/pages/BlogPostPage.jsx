import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getStoredBlogs } from '../utils/blogStorage';

export default function BlogPostPage() {
  const { slug } = useParams();
  const [blogs, setBlogs] = useState([]);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    setBlogs(getStoredBlogs());
  }, []);

  const post = blogs.find(p => p.slug === slug);

  if (!post) {
    return (
      <div style={{ paddingTop: 'calc(var(--nav-h) + 4rem)', textAlign: 'center', minHeight: '70vh', background: 'var(--white)' }}>
        <h1 className="heading-xl" style={{ marginBottom: '1rem', color: 'var(--navy-900)' }}>Post Not Found</h1>
        <Link to="/blog"><button className="btn btn-primary">Back to Blog</button></Link>
      </div>
    );
  }

  const related = blogs.filter(p => p.id !== post.id).slice(0, 3);

  // Parse YouTube or Google Drive link to embed URL
  const getEmbedVideo = (url) => {
    if (!url || typeof url !== 'string') return null;
    const trimmed = url.trim();
    if (!trimmed) return null;
    
    // YouTube parsing
    const ytReg = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const ytMatch = trimmed.match(ytReg);
    if (ytMatch && ytMatch[2].length === 11) {
      return `https://www.youtube.com/embed/${ytMatch[2]}`;
    }
    
    // Google Drive parsing
    if (trimmed.includes('drive.google.com')) {
      const gDriveReg = /\/file\/d\/([a-zA-Z0-9_-]+)/;
      const gDriveMatch = trimmed.match(gDriveReg);
      if (gDriveMatch && gDriveMatch[1]) {
        return `https://drive.google.com/file/d/${gDriveMatch[1]}/preview`;
      }
    }
    return null;
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
    }).catch(() => {
      alert("Link copied: " + text);
    });
  };

  const handleShare = () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.excerpt,
        url: shareUrl
      }).catch(() => {
        copyToClipboard(shareUrl);
      });
    } else {
      copyToClipboard(shareUrl);
    }
  };

  const embedUrl = getEmbedVideo(post.video);
  const mainImage = post.images && post.images[0] ? post.images[0] : null;
  const remainingImages = post.images && post.images.length > 1 ? post.images.slice(1) : [];

  return (
    <div style={{ paddingTop: 'calc(var(--nav-h) + 2rem)', minHeight: '100vh', background: 'var(--white)' }}>
      <div className="container" style={{ maxWidth: 840, paddingBottom: '5rem' }}>
        
        {/* Breadcrumb */}
        <div className="breadcrumb" style={{ marginBottom: '2rem', fontSize: '0.8125rem', color: 'var(--ink-400)' }}>
          <Link to="/" style={{ color: 'var(--ink-500)' }}>Home</Link><span className="sep" style={{ margin: '0 8px' }}>/</span>
          <Link to="/blog" style={{ color: 'var(--ink-500)' }}>Blog</Link><span className="sep" style={{ margin: '0 8px' }}>/</span>
          <span style={{ color: 'var(--navy-900)', fontWeight: 500 }}>{post.title}</span>
        </div>

        {/* Category Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
          <span style={{ 
            fontFamily: 'var(--font-mono)', 
            fontSize: '0.75rem', 
            fontWeight: 700, 
            letterSpacing: '0.12em', 
            textTransform: 'uppercase', 
            color: 'var(--cyan-600)' 
          }}>
            {post.category}
          </span>
          <span style={{ color: 'var(--ink-300)' }}>|</span>
          <span style={{ fontSize: '0.8125rem', color: 'var(--ink-500)', fontWeight: 500 }}>
            {post.readTime} read
          </span>
        </div>

        {/* Large Bold Heading */}
        <h1 style={{ 
          fontFamily: 'var(--font-display)', 
          fontSize: 'clamp(2rem, 4vw, 3.25rem)', 
          fontWeight: 800, 
          lineHeight: 1.15, 
          color: 'var(--navy-900)', 
          letterSpacing: '-0.03em',
          marginBottom: '1.5rem' 
        }}>
          {post.title}
        </h1>

        {/* Author / Date Details Grid */}
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between', 
          borderTop: '1px solid var(--ink-100)', 
          borderBottom: '1px solid var(--ink-100)', 
          padding: '1.25rem 0', 
          marginBottom: '2.5rem',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {/* Publisher Photo Avatar */}
            <div style={{ 
              width: 44, 
              height: 44, 
              borderRadius: '50%', 
              overflow: 'hidden',
              background: 'linear-gradient(135deg, var(--navy-700) 0%, var(--cyan-600) 100%)', 
              color: 'white', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: '0.9rem'
            }}>
              {post.publisherPhoto ? (
                <img src={post.publisherPhoto} alt={post.author} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                post.author ? post.author.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() : 'A'
              )}
            </div>
            <div>
              <p style={{ fontWeight: 700, color: 'var(--navy-900)', fontSize: '0.9375rem', margin: 0 }}>
                By {post.author}
              </p>
              <p style={{ fontSize: '0.75rem', color: 'var(--ink-500)', margin: 0 }}>
                Published on {post.date}
              </p>
            </div>
          </div>

          {/* Social / Sharing Actions */}
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button className="btn btn-outline btn-sm" onClick={handleShare} style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
              Share article
            </button>
            <button className="btn btn-outline btn-sm" onClick={() => copyToClipboard(window.location.href)} style={{ padding: '0.4rem 0.6rem', display: 'flex', alignItems: 'center' }} aria-label="Copy link to clipboard">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Feature/Main Image */}
        <div style={{ marginBottom: '2.5rem' }}>
          <div style={{ 
            borderRadius: 16, 
            overflow: 'hidden', 
            background: 'linear-gradient(135deg, var(--navy-50) 0%, var(--cyan-50) 100%)', 
            boxShadow: '0 8px 32px rgba(8,15,43,0.04)',
            height: 440,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {mainImage ? (
              <img src={mainImage} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--navy-700)" strokeWidth="0.8" style={{ opacity: 0.12 }}><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>
            )}
          </div>
          {mainImage && (
            <p style={{ 
              fontSize: '0.8125rem', 
              color: 'var(--ink-500)', 
              marginTop: '0.75rem', 
              lineHeight: 1.4, 
              borderLeft: '2px solid var(--cyan-500)', 
              paddingLeft: '0.75rem' 
            }}>
              Featured: {post.title} operations setup by Prabhu Drone.
            </p>
          )}
        </div>

        {/* Content paragraphs */}
        <article style={{ 
          fontSize: '1.125rem', 
          lineHeight: 1.9, 
          color: 'var(--ink-700)', 
          fontFamily: 'Georgia, serif' 
        }}>
          {post.content ? (
            post.content.split('\n\n').map((paragraph, index) => (
              <p key={index} style={{ marginBottom: '1.75rem' }}>
                {paragraph}
              </p>
            ))
          ) : (
            <>
              <p style={{ marginBottom: '1.75rem' }}>{post.excerpt}</p>
              <p style={{ marginBottom: '1.75rem' }}>The drone industry in India is experiencing unprecedented growth, with applications spanning agriculture, surveillance, delivery logistics, and education. At Prabhu Drone R&D, we're at the forefront of this revolution, developing cutting-edge solutions that push the boundaries of what's possible.</p>
              <p style={{ marginBottom: '1.75rem' }}>Whether you're a hobbyist looking to get started or a professional seeking to enhance your skills, the world of drones offers limitless possibilities. Stay tuned for more in-depth articles and tutorials.</p>
            </>
          )}
        </article>

        {/* Video Embed Option */}
        {post.video && embedUrl && (
          <div style={{ marginTop: '3.5rem', borderTop: '1px solid var(--ink-100)', paddingTop: '2.5rem' }}>
            <h3 style={{ 
              fontFamily: 'var(--font-display)', 
              fontSize: '1.25rem', 
              fontWeight: 700, 
              color: 'var(--navy-900)', 
              marginBottom: '1.25rem' 
            }}>
              Video Guide & Demo
            </h3>
            <div style={{ 
              position: 'relative', 
              paddingBottom: '56.25%', // 16:9 aspect ratio
              height: 0, 
              overflow: 'hidden', 
              borderRadius: 16,
              boxShadow: '0 8px 32px rgba(0,0,0,0.06)'
            }}>
              <iframe
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  border: 0
                }}
                src={embedUrl}
                title="Video walkthrough player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        )}

        {/* Dynamic Image Gallery (remaining images 2 to 4) */}
        {remainingImages.length > 0 && (
          <div style={{ marginTop: '3.5rem', borderTop: '1px solid var(--ink-100)', paddingTop: '2.5rem' }}>
            <h3 style={{ 
              fontFamily: 'var(--font-display)', 
              fontSize: '1.25rem', 
              fontWeight: 700, 
              color: 'var(--navy-900)', 
              marginBottom: '1.25rem' 
            }}>
              Gallery & Technical Figures
            </h3>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: remainingImages.length === 1 ? '1fr' : 'repeat(auto-fit, minmax(240px, 1fr))', 
              gap: '1.25rem' 
            }}>
              {remainingImages.map((img, i) => (
                <div key={i} style={{ borderRadius: 12, overflow: 'hidden', boxShadow: '0 4px 16px rgba(0,0,0,0.04)', height: 220 }}>
                  <img src={img} alt={`Gallery figure ${i + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Related Articles Footer */}
        {related.length > 0 && (
          <div style={{ marginTop: '5rem', borderTop: '1px solid var(--ink-100)', paddingTop: '3rem' }}>
            <h3 className="heading-xl" style={{ marginBottom: '1.5rem', color: 'var(--navy-900)' }}>Related Articles</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.5rem' }}>
              {related.map(p => {
                const relImg = p.images && p.images[0] ? p.images[0] : null;
                return (
                  <Link key={p.id} to={`/blog/${p.slug}`} className="card" style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
                    <div style={{ height: 130, background: 'var(--surface-2)', overflow: 'hidden' }}>
                      {relImg ? (
                        <img src={relImg} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      ) : (
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--ink-300)' }}>No Image</div>
                      )}
                    </div>
                    <div style={{ padding: '1.25rem', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                      <span className="badge badge-navy" style={{ alignSelf: 'flex-start', marginBottom: '0.5rem' }}>{p.category}</span>
                      <p style={{ fontWeight: 700, fontSize: '0.9375rem', color: 'var(--navy-700)', lineHeight: 1.35, flexGrow: 1, margin: 0 }}>
                        {p.title}
                      </p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--ink-400)', marginTop: '0.75rem', margin: '0.75rem 0 0' }}>{p.readTime} read</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

      </div>

      {/* Floating Link Copied Toast Alert */}
      {showToast && (
        <div style={{
          position: 'fixed',
          bottom: '2.5rem',
          right: '2.5rem',
          background: 'var(--navy-950)',
          color: 'white',
          padding: '0.8rem 1.6rem',
          borderRadius: '8px',
          boxShadow: '0 8px 30px rgba(0,0,0,0.2)',
          fontSize: '0.875rem',
          fontWeight: 600,
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          animation: 'slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--cyan-400)" strokeWidth="3"><path d="M20 6L9 17l-5-5"/></svg>
          Link copied to clipboard!
        </div>
      )}

      <style>{`
        @keyframes slideIn {
          from { transform: translateY(1.5rem); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
