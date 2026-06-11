import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Star, Download, Clock, Filter } from 'lucide-react';
import { getMaterials } from '../api';

export default function Marketplace() {
  const [materials, setMaterials] = useState([]);
  useEffect(() => {
    getMaterials().then(data => setMaterials(data));
  }, []);

  const freeMaterials = materials.filter(m => Number(m.price) === 0);
  const paidMaterials = materials.filter(m => Number(m.price) > 0);

  return (
    <div className="container" style={{ padding: 'var(--spacing-10) var(--spacing-4)' }}>
      <header style={{ marginBottom: 'var(--spacing-8)' }}>
        <h1>Discovery Dashboard</h1>
        <p style={{ color: 'var(--color-text-muted)' }}>Find top-rated study materials from verified peers and educators.</p>
      </header>

      {freeMaterials.length > 0 && (
        <section style={{ marginBottom: 'var(--spacing-12)' }}>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', color: 'var(--color-success)' }}>
            <TrendingUpIcon /> Free Academic Resources
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 'var(--spacing-6)' }}>
            {freeMaterials.map(item => (
              <Link to={`/product/${item.id}`} key={item.id} className="card" style={{ display: 'flex', textDecoration: 'none', color: 'inherit' }}>
                {item.cover_image_url ? (
                  <img 
                    src={item.cover_image_url} 
                    alt={item.title} 
                    style={{ 
                      width: '100%', 
                      height: '140px', 
                      objectFit: 'cover', 
                      borderRadius: 'var(--border-radius)', 
                      marginBottom: 'var(--spacing-4)',
                      backgroundColor: 'var(--color-border)'
                    }} 
                  />
                ) : (
                  <div style={{ 
                    height: '140px', 
                    backgroundColor: 'var(--color-border)', 
                    borderRadius: 'var(--border-radius)', 
                    marginBottom: 'var(--spacing-4)',
                    background: `linear-gradient(45deg, var(--color-bg), var(--color-surface))`
                  }}></div>
                )}
                <div style={{ fontSize: 'var(--font-xs)', color: 'var(--color-primary)', fontWeight: '600', marginBottom: 'var(--spacing-1)' }}>
                  {item.subject}
                </div>
                <h3 style={{ fontSize: 'var(--font-lg)', marginBottom: 'var(--spacing-1)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: 'var(--font-sm)', color: 'var(--color-text-muted)', marginBottom: 'var(--spacing-1)', flex: 1 }}>
                  By {item.author}
                </p>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--color-border)', paddingTop: 'var(--spacing-3)' }}>
                  <div style={{ fontWeight: '800', color: 'var(--color-success)', textTransform: 'uppercase', letterSpacing: '1px', fontSize: 'var(--font-sm)' }}>Free</div>
                  <div style={{ display: 'flex', gap: 'var(--spacing-3)', color: 'var(--color-text-muted)', fontSize: 'var(--font-xs)' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Star size={14} color="#f59e0b" fill="#f59e0b" /> {item.rating > 0 ? item.rating : 'New'}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Download size={14} /> {item.downloads}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section style={{ marginBottom: 'var(--spacing-12)' }}>
        <h2 style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)' }}>
          <TrendingUpIcon /> Premium Verified Materials
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 'var(--spacing-6)' }}>
          {paidMaterials.map(item => (
            <Link to={`/product/${item.id}`} key={item.id} className="card" style={{ display: 'flex', textDecoration: 'none', color: 'inherit' }}>
              {item.cover_image_url ? (
                <img 
                  src={item.cover_image_url} 
                  alt={item.title} 
                  style={{ 
                    width: '100%', 
                    height: '140px', 
                    objectFit: 'cover', 
                    borderRadius: 'var(--border-radius)', 
                    marginBottom: 'var(--spacing-4)',
                    backgroundColor: 'var(--color-border)'
                  }} 
                />
              ) : (
                <div style={{ 
                  height: '140px', 
                  backgroundColor: 'var(--color-border)', 
                  borderRadius: 'var(--border-radius)', 
                  marginBottom: 'var(--spacing-4)',
                  background: `linear-gradient(45deg, var(--color-bg), var(--color-surface))`
                }}></div>
              )}
              <div style={{ fontSize: 'var(--font-xs)', color: 'var(--color-primary)', fontWeight: '600', marginBottom: 'var(--spacing-1)' }}>
                {item.subject}
              </div>
              <h3 style={{ fontSize: 'var(--font-lg)', marginBottom: 'var(--spacing-1)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {item.title}
              </h3>
              <p style={{ fontSize: 'var(--font-sm)', color: 'var(--color-text-muted)', marginBottom: 'var(--spacing-1)', flex: 1 }}>
                By {item.author}
              </p>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--color-border)', paddingTop: 'var(--spacing-3)' }}>
                <div style={{ fontWeight: '700', color: 'var(--color-text)' }}>RM {Number(item.price).toFixed(2)}</div>
                <div style={{ display: 'flex', gap: 'var(--spacing-3)', color: 'var(--color-text-muted)', fontSize: 'var(--font-xs)' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Star size={14} color="#f59e0b" fill="#f59e0b" /> {item.rating > 0 ? item.rating : 'New'}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Download size={14} /> {item.downloads}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2>Curriculum Recommendations</h2>
        <div style={{ display: 'flex', gap: 'var(--spacing-4)', flexWrap: 'wrap' }}>
          {['Computer Science', 'Engineering', 'Business', 'Medicine', 'Arts & Design', 'Law'].map(major => (
            <Link to={`/search?major=${major}`} key={major} className="btn btn-outline" style={{ borderRadius: 'var(--border-radius-full)' }}>
              {major}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function TrendingUpIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
      <polyline points="17 6 23 6 23 12"></polyline>
    </svg>
  );
}
