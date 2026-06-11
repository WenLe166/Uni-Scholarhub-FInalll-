import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, UploadCloud, ArrowRight } from 'lucide-react';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem('ecoscholar_user');
    if (stored) {
      setUser(JSON.parse(stored));
    } else {
      navigate('/auth');
    }
  }, [navigate]);

  if (!user) return null;

  return (
    <div className="container" style={{ padding: 'var(--spacing-16) var(--spacing-4)', minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-12)' }}>
        <h1 style={{ fontSize: 'var(--font-4xl)' }}>Welcome back, {user.name.split(' ')[0]}!</h1>
        <p style={{ fontSize: 'var(--font-xl)', color: 'var(--color-text-muted)' }}>What would you like to do today?</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'var(--spacing-8)', maxWidth: '900px', margin: '0 auto', width: '100%' }}>
        
        {/* Access Resources Path */}
        <Link to="/marketplace" className="card" style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: 'var(--spacing-10) var(--spacing-6)' }}>
          <div style={{ 
            width: '80px', height: '80px', 
            backgroundColor: 'rgba(79, 70, 229, 0.1)', 
            color: 'var(--color-primary)', 
            borderRadius: '50%', 
            display: 'flex', alignItems: 'center', justifyContent: 'center', 
            marginBottom: 'var(--spacing-6)' 
          }}>
            <BookOpen size={40} />
          </div>
          <h2 style={{ fontSize: 'var(--font-2xl)', marginBottom: 'var(--spacing-2)' }}>Access Academic Resources</h2>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--spacing-8)', flex: 1 }}>
            Find high-quality study guides, free lecture notes, and past projects from verified peers.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-primary)', fontWeight: '700' }}>
            Go to Marketplace <ArrowRight size={20} />
          </div>
        </Link>

        {/* Sell Resources Path */}
        <Link to="/studio" className="card" style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: 'var(--spacing-10) var(--spacing-6)' }}>
          <div style={{ 
            width: '80px', height: '80px', 
            backgroundColor: 'rgba(16, 185, 129, 0.1)', 
            color: 'var(--color-success)', 
            borderRadius: '50%', 
            display: 'flex', alignItems: 'center', justifyContent: 'center', 
            marginBottom: 'var(--spacing-6)' 
          }}>
            <UploadCloud size={40} />
          </div>
          <h2 style={{ fontSize: 'var(--font-2xl)', marginBottom: 'var(--spacing-2)' }}>Sell Project References</h2>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--spacing-8)', flex: 1 }}>
            Upload your previous academic work, set your own price, and start earning money today.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-success)', fontWeight: '700' }}>
            Go to Creator Studio <ArrowRight size={20} />
          </div>
        </Link>

      </div>
    </div>
  );
}
