import React, { useState, useEffect } from 'react';
import { User, Mail, Settings, BookOpen, Shield } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

import { supabase } from '../supabaseClient';

export default function Account() {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ name: '', username: '' });
  const [isSaving, setIsSaving] = useState(false);
  
  // Password state
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);
  
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem('ecoscholar_user');
    if (stored) {
      const parsed = JSON.parse(stored);
      setUser(parsed);
      setFormData({ name: parsed.name || '', username: parsed.username || '' });
    } else {
      // Not logged in, redirect to auth
      navigate('/auth');
    }
  }, [navigate]);

  const handleEditToggle = async () => {
    if (isEditing) {
      // Save changes
      setIsSaving(true);
      try {
        const { error } = await supabase
          .from('profiles')
          .update({
            full_name: formData.name,
            username: formData.username
          })
          .eq('id', user.id);
        
        if (error) throw error;

        const updatedUser = { ...user, name: formData.name, username: formData.username };
        setUser(updatedUser);
        localStorage.setItem('ecoscholar_user', JSON.stringify(updatedUser));
        setIsEditing(false);
      } catch (error) {
        alert("Failed to update profile: " + error.message);
      } finally {
        setIsSaving(false);
      }
    } else {
      setIsEditing(true);
    }
  };

  const handlePasswordUpdate = async () => {
    if (!newPassword || newPassword.length < 6) {
      alert("Password must be at least 6 characters.");
      return;
    }

    setIsUpdatingPassword(true);
    try {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) throw error;
      
      alert("Password updated successfully!");
      setIsChangingPassword(false);
      setNewPassword('');
    } catch (error) {
      alert("Failed to update password: " + error.message);
    } finally {
      setIsUpdatingPassword(false);
    }
  };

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
                <input 
                  type="text" 
                  className="form-input" 
                  value={isEditing ? formData.name : user.name} 
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  readOnly={!isEditing} 
                  style={{ paddingLeft: '2.5rem', backgroundColor: isEditing ? 'var(--color-bg)' : 'var(--color-surface)', border: isEditing ? '2px solid var(--color-primary)' : '1px solid var(--color-border)' }} 
                />
              </div>
            </div>
            {(user.username || isEditing) && (
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Username</label>
                <div style={{ position: 'relative' }}>
                  <span style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--color-text-muted)', fontWeight: '600' }}>@</span>
                  <input 
                    type="text" 
                    className="form-input" 
                    value={isEditing ? formData.username : user.username} 
                    onChange={(e) => setFormData({...formData, username: e.target.value})}
                    readOnly={!isEditing} 
                    style={{ paddingLeft: '2.5rem', backgroundColor: isEditing ? 'var(--color-bg)' : 'var(--color-surface)', border: isEditing ? '2px solid var(--color-primary)' : '1px solid var(--color-border)' }} 
                  />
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
            
            <button 
              className={`btn ${isEditing ? 'btn-primary' : 'btn-outline'}`} 
              style={{ width: '100%', marginTop: 'var(--spacing-4)' }}
              onClick={handleEditToggle}
              disabled={isSaving}
            >
              {isSaving ? 'Saving...' : (isEditing ? 'Save Profile' : 'Edit Profile')}
            </button>
          </div>
        </div>

        {/* Account Links */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
          <div className="card glass-panel" style={{ padding: 'var(--spacing-6)' }}>
            <h3 style={{ marginBottom: 'var(--spacing-4)', display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)' }}><BookOpen size={20} /> My Digital Bookshelf</h3>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--spacing-4)', fontSize: 'var(--font-sm)' }}>Access all the notes and study materials you've purchased.</p>
            <Link to="/library" className="btn btn-outline" style={{ width: '100%' }}>View Bookshelf</Link>
          </div>

          <div className="card glass-panel" style={{ padding: 'var(--spacing-6)' }}>
            <h3 style={{ marginBottom: 'var(--spacing-4)', display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)' }}><Shield size={20} /> Security Settings</h3>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--spacing-4)', fontSize: 'var(--font-sm)' }}>Update your password and manage your privacy settings.</p>
            
            {isChangingPassword ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)' }}>
                <input 
                  type="password" 
                  className="form-input" 
                  placeholder="Enter new password (min. 6 chars)" 
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
                <div style={{ display: 'flex', gap: 'var(--spacing-2)' }}>
                  <button className="btn btn-primary" style={{ flex: 1 }} onClick={handlePasswordUpdate} disabled={isUpdatingPassword}>
                    {isUpdatingPassword ? 'Saving...' : 'Save New Password'}
                  </button>
                  <button className="btn btn-outline" onClick={() => { setIsChangingPassword(false); setNewPassword(''); }}>Cancel</button>
                </div>
              </div>
            ) : (
              <button className="btn btn-outline" style={{ width: '100%' }} onClick={() => setIsChangingPassword(true)}>Change Password</button>
            )}
          </div>
          
          <div className="card glass-panel" style={{ padding: 'var(--spacing-6)' }}>
            <h3 style={{ marginBottom: 'var(--spacing-4)', display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)' }}><Settings size={20} /> Creator Tools</h3>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--spacing-4)', fontSize: 'var(--font-sm)' }}>Manage your uploaded notes and track your sales analytics.</p>
            <Link to="/studio" className="btn btn-primary" style={{ width: '100%' }}>Go to Creator Studio</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
