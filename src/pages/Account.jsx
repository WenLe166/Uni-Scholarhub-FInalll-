import React, { useState, useEffect } from 'react';
import { User, Mail, Settings, BookOpen, Shield } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Account() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem('ecoscholar_user');
    if (stored) {
      setUser(JSON.parse(stored));
    } else {
      // Not logged in, redirect to auth
      navigate('/auth');
    }
  }, [navigate]);

  if (!user) return <div className="container" style={{ padding: 'var(--spacing-10) var(--spacing-4)' }}>Loading...</div>;

  return (
    <div className="container" style={{ padding: 'var(--spacing-10) var(--spacing-4)' }}>
      <header style={{ marginBottom: 'var(--spacing-8)' }}>
        <h1>My Account</h1>
        <p style={{ color: 'var(--color-text-muted)' }}>Manage your personal information and preferences.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--spacing-8)' }}>
        
        {/* Profile Card */}
        <div className="card glass-panel" style={{ padding: 'var(--spacing-6)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-4)', marginBottom: 'var(--spacing-6)' }}>
            <div style={{ 
              width: '80px', 
              height: '80px', 
              backgroundColor: 'var(--color-surface)', 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              border: '2px solid var(--color-primary)'
            }}>
              <User size={40} color="var(--color-primary)" />
            </div>
            <div>
              <h2 style={{ fontSize: 'var(--font-xl)', marginBottom: '4px' }}>{user.name}</h2>
              {user.username && <div style={{ fontSize: 'var(--font-sm)', color: 'var(--color-text-muted)', marginBottom: '8px' }}>@{user.username}</div>}
              <span style={{ backgroundColor: 'rgba(5, 150, 105, 0.1)', color: 'var(--color-primary)', padding: '2px 8px', borderRadius: '12px', fontSize: 'var(--font-xs)', fontWeight: '600' }}>
                Verified User
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Full Name</label>
              <div style={{ position: 'relative' }}>
                <User size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--color-text-muted)' }} />
                <input type="text" className="form-input" value={user.name} readOnly style={{ paddingLeft: '2.5rem', backgroundColor: 'var(--color-surface)' }} />
              </div>
            </div>
            {user.username && (
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Username</label>
                <div style={{ position: 'relative' }}>
                  <span style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--color-text-muted)', fontWeight: '600' }}>@</span>
                  <input type="text" className="form-input" value={user.username} readOnly style={{ paddingLeft: '2.5rem', backgroundColor: 'var(--color-surface)' }} />
                </div>
              </div>
            )}
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--color-text-muted)' }} />
                <input type="email" className="form-input" value={user.email} readOnly style={{ paddingLeft: '2.5rem', backgroundColor: 'var(--color-surface)' }} />
              </div>
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">University</label>
              <input type="text" className="form-input" value="Universiti Tun Hussein Onn Malaysia (UTHM)" readOnly style={{ backgroundColor: 'var(--color-surface)' }} />
            </div>
            
            <button className="btn btn-primary" style={{ width: '100%', marginTop: 'var(--spacing-4)' }}>Edit Profile</button>
          </div>
        </div>

        {/* Account Links */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
          <div className="card glass-panel" style={{ padding: 'var(--spacing-6)' }}>
            <h3 style={{ marginBottom: 'var(--spacing-4)', display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)' }}><BookOpen size={20} /> My Digital Bookshelf</h3>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--spacing-4)', fontSize: 'var(--font-sm)' }}>Access all the notes and study materials you've purchased.</p>
            <Link to="/digital-bookshelf" className="btn btn-outline" style={{ width: '100%' }}>View Bookshelf</Link>
          </div>

          <div className="card glass-panel" style={{ padding: 'var(--spacing-6)' }}>
            <h3 style={{ marginBottom: 'var(--spacing-4)', display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)' }}><Shield size={20} /> Security Settings</h3>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--spacing-4)', fontSize: 'var(--font-sm)' }}>Update your password and manage your privacy settings.</p>
            <button className="btn btn-outline" style={{ width: '100%' }}>Change Password</button>
          </div>
          
          <div className="card glass-panel" style={{ padding: 'var(--spacing-6)' }}>
            <h3 style={{ marginBottom: 'var(--spacing-4)', display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)' }}><Settings size={20} /> Creator Tools</h3>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--spacing-4)', fontSize: 'var(--font-sm)' }}>Manage your uploaded notes and track your sales analytics.</p>
            <Link to="/creator-studio" className="btn btn-primary" style={{ width: '100%' }}>Go to Creator Studio</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
