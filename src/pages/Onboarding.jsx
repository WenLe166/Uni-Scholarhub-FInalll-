import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, ArrowRight } from 'lucide-react';
import { supabase } from '../supabaseClient';

export default function Onboarding() {
  const [formData, setFormData] = useState({ name: '', username: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (!session?.user) {
        navigate('/auth');
        return;
      }
      
      const { data } = await supabase.from('profiles').select('username').eq('id', session.user.id).single();
      if (data && data.username) {
        navigate('/dashboard');
      }
    });
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user) throw new Error("You must be logged in to do this.");

      const { error: dbError } = await supabase.from('profiles').upsert({
        id: session.user.id,
        full_name: formData.name,
        username: formData.username,
        email: session.user.email
      });

      if (dbError) {
        if (dbError.code === '23505') {
          throw new Error("This username is already taken. Please choose another one.");
        }
        throw dbError;
      }

      await supabase.auth.updateUser({
        data: {
          full_name: formData.name,
          username: formData.username
        }
      });

      const u = {
        name: formData.name,
        email: session.user.email,
        username: formData.username,
        id: session.user.id
      };
      localStorage.setItem('ecoscholar_user', JSON.stringify(u));

      navigate('/dashboard');
    } catch (err) {
      setError(err.message || "An error occurred while saving your profile.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'var(--spacing-10) var(--spacing-4)' }}>
      <div className="card glass-panel" style={{ width: '100%', maxWidth: '450px', padding: 'var(--spacing-8)' }}>
        <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-6)' }}>
          <h1 style={{ fontSize: 'var(--font-2xl)', marginBottom: 'var(--spacing-2)' }}>Almost there!</h1>
          <p style={{ color: 'var(--color-text-muted)' }}>Complete your profile to join the Uni-Scholarhub community.</p>
        </div>

        {error && (
          <div style={{ backgroundColor: 'rgba(220, 38, 38, 0.1)', color: 'var(--color-error)', padding: 'var(--spacing-3)', borderRadius: 'var(--border-radius)', marginBottom: 'var(--spacing-4)', fontSize: 'var(--font-sm)', border: '1px solid rgba(220, 38, 38, 0.3)' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="name">Full Name</label>
            <div style={{ position: 'relative' }}>
              <input 
                type="text" 
                id="name" 
                className="form-input" 
                required 
                placeholder="John Doe" 
                style={{ paddingLeft: '2.5rem' }} 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
              <User size={18} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--color-text-muted)' }} />
            </div>
          </div>
          
          <div className="form-group">
            <label className="form-label" htmlFor="username">Choose a Unique Username</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--color-text-muted)', fontWeight: '600' }}>@</span>
              <input 
                type="text" 
                id="username" 
                className="form-input" 
                required 
                placeholder="johndoe_123" 
                style={{ paddingLeft: '2.5rem' }} 
                value={formData.username}
                onChange={e => setFormData({...formData, username: e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, '')})}
              />
            </div>
            <p style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-muted)', marginTop: '4px' }}>Only lowercase letters, numbers, and underscores allowed.</p>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 'var(--spacing-6)', padding: 'var(--spacing-3)', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }} disabled={isLoading}>
            {isLoading ? <div className="spinner"></div> : <>Complete Setup <ArrowRight size={18} /></>}
          </button>
        </form>
      </div>
    </div>
  );
}
