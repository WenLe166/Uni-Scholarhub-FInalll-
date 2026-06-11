import React, { useState, useEffect } from 'react';
import { DownloadCloud, BookOpen, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Library() {
  const [libraryItems, setLibraryItems] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check authentication
    const storedUser = localStorage.getItem('ecoscholar_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    // Read from the mock successful purchase cache
    const items = JSON.parse(localStorage.getItem('ecoscholar_library') || '[]');
    
    // Auto-clean any existing duplicates from previous bugs
    const uniqueItemsMap = new Map();
    items.forEach(item => {
      uniqueItemsMap.set(item.id, item);
    });
    const uniqueItems = Array.from(uniqueItemsMap.values());
    
    // Save clean list back to storage if it was dirty
    if (items.length !== uniqueItems.length) {
      localStorage.setItem('ecoscholar_library', JSON.stringify(uniqueItems));
    }
    
    setLibraryItems(uniqueItems);
  }, []);

  return (
    <div className="container" style={{ padding: 'var(--spacing-10) var(--spacing-4)' }}>
      <header style={{ marginBottom: 'var(--spacing-8)' }}>
        <h1>Digital Bookshelf</h1>
        <p style={{ color: 'var(--color-text-muted)' }}>Securely download and access your purchased materials.</p>
      </header>

      {!user ? (
        <div className="card" style={{ textAlign: 'center', padding: 'var(--spacing-16) var(--spacing-4)' }}>
          <Lock size={48} color="var(--color-text-muted)" style={{ marginBottom: 'var(--spacing-4)' }} />
          <h2>Sign In Required</h2>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--spacing-6)' }}>You must be signed in to view your Digital Bookshelf.</p>
          <Link to="/auth" className="btn btn-primary">Sign In</Link>
        </div>
      ) : libraryItems.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 'var(--spacing-16) var(--spacing-4)' }}>
          <BookOpen size={48} color="var(--color-text-muted)" style={{ marginBottom: 'var(--spacing-4)' }} />
          <h2>Your Library is Empty</h2>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--spacing-6)' }}>Purchase materials from the marketplace to build your digital collection.</p>
          <Link to="/marketplace" className="btn btn-primary">Go to Marketplace</Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 'var(--spacing-6)' }}>
          {libraryItems.map((item, index) => (
            <div key={`${item.id}-${index}`} className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ 
                height: '150px', 
                borderRadius: 'var(--border-radius)', 
                marginBottom: 'var(--spacing-4)',
                overflow: 'hidden',
                backgroundColor: 'var(--color-surface)',
                border: '1px solid var(--color-border)'
              }}>
                {item.cover_image_url ? (
                  <img src={item.cover_image_url} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <div style={{ width: '100%', height: '100%', background: `linear-gradient(45deg, var(--color-secondary), var(--color-bg))` }} />
                )}
              </div>
              <h3 style={{ fontSize: 'var(--font-lg)', marginBottom: 'var(--spacing-1)' }}>{item.title}</h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-sm)', marginBottom: 'var(--spacing-6)', flexGrow: 1 }}>By {item.author}</p>
              
              <button 
                className="btn btn-primary" 
                style={{ width: '100%' }}
                onClick={() => {
                  if (item.file_url) {
                    window.open(item.file_url, '_blank');
                  } else {
                    alert('Download link not available for this item. (It might be dummy mock data)');
                  }
                }}
              >
                <DownloadCloud size={18} /> Download PDF
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
