import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{
      backgroundColor: 'var(--color-surface)',
      borderTop: '1px solid var(--color-border)',
      padding: 'var(--spacing-10) 0 var(--spacing-6)',
      marginTop: 'auto'
    }}>
      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 'var(--spacing-8)',
        marginBottom: 'var(--spacing-8)'
      }}>
        <div>
          <Link to="/" onClick={() => window.scrollTo(0, 0)} className="brand" style={{ marginBottom: 'var(--spacing-4)', display: 'inline-flex' }}>
            <Leaf size={24} />
            <span>Uni-Scholarhub</span>
          </Link>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-sm)' }}>
            The premier digital marketplace for students. Share knowledge, monetize your academic materials, and excel together.
          </p>
        </div>
        <div>
          <h4 style={{ marginBottom: 'var(--spacing-4)' }}>Marketplace</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)' }}>
            <li><Link to="/marketplace" onClick={() => window.scrollTo(0, 0)} style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-sm)' }}>Browse Materials</Link></li>
            <li><Link to="/search" onClick={() => window.scrollTo(0, 0)} style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-sm)' }}>Advanced Search</Link></li>
            <li><Link to="/studio" onClick={() => window.scrollTo(0, 0)} style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-sm)' }}>Sell Your Notes</Link></li>
          </ul>
        </div>
        <div>
          <h4 style={{ marginBottom: 'var(--spacing-4)' }}>Community</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)' }}>
            <li><Link to="/lounge" onClick={() => window.scrollTo(0, 0)} style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-sm)' }}>Peer Lounge</Link></li>
            <li><Link to="/lounge" onClick={() => window.scrollTo(0, 0)} style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-sm)' }}>Accessibility</Link></li>
            <li><Link to="/help" onClick={() => window.scrollTo(0, 0)} style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-sm)' }}>FAQ & Support</Link></li>
          </ul>
        </div>
      </div>
      <div className="container" style={{
        textAlign: 'center',
        paddingTop: 'var(--spacing-6)',
        borderTop: '1px solid var(--color-border)',
        color: 'var(--color-text-muted)',
        fontSize: 'var(--font-sm)'
      }}>
        <p style={{ marginBottom: 'var(--spacing-2)' }}>&copy; {new Date().getFullYear()} Uni-Scholarhub Marketplace. SDG 9 Initiative.</p>
        <p style={{ fontSize: '0.9em', opacity: 0.8 }}>This platform is intended strictly for educational purposes.</p>
      </div>
    </footer>
  );
}
