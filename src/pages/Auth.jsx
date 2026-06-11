import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, User as UserIcon, ShieldCheck, ArrowRight, ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { supabase } from '../supabaseClient';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  
  const navigate = useNavigate();

  React.useEffect(() => {
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (session?.user) {
        const { data } = await supabase.from('profiles').select('username').eq('id', session.user.id).single();
        if (data?.username) {
          navigate('/dashboard');
        } else {
          navigate('/onboarding');
        }
      }
    });

    const savedEmail = localStorage.getItem('ecoscholar_remembered_email');
    if (savedEmail) {
      setRememberMe(true);
      // Wait for DOM to paint
      setTimeout(() => {
        const emailInput = document.getElementById('email');
        if (emailInput) emailInput.value = savedEmail;
      }, 100);
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage(null);
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
      let result;
      if (isLogin) {
        result = await supabase.auth.signInWithPassword({
          email: email,
          password: password,
        });
      } else {
        result = await supabase.auth.signUp({
          email: email,
          password: password,
        });
        
        // If sign up works but no session, they might need to confirm email
        if (result.data && !result.data.session && !result.error) {
          throw new Error("Sign up successful, but email confirmation is required. Please turn off 'Confirm Email' in Supabase Auth settings to let users login instantly.");
        }
      }
      
      if (result.error) throw result.error;

      if (rememberMe) {
        localStorage.setItem('ecoscholar_remembered_email', email);
      } else {
        localStorage.removeItem('ecoscholar_remembered_email');
      }

      // Check if profile exists
      if (result.data?.user) {
        const { data: profile } = await supabase.from('profiles').select('username').eq('id', result.data.user.id).single();
        if (profile?.username) {
          window.dispatchEvent(new Event('trigger_welcome_splash'));
          navigate('/dashboard');
        } else {
          navigate('/onboarding');
        }
      } else {
        navigate('/auth');
      }
    } catch (error) {
      setErrorMessage(error.error_description || error.message || "Authentication failed.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'var(--spacing-10) var(--spacing-4)' }}>
      <div className="card glass-panel" style={{ width: '100%', maxWidth: '450px', padding: 'var(--spacing-8)' }}>
        <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-8)' }}>
              <h1 style={{ fontSize: 'var(--font-3xl)', marginBottom: 'var(--spacing-2)' }}>
                {isLogin ? 'Welcome Back' : 'Join Uni-Scholarhub'}
              </h1>
              <p style={{ color: 'var(--color-text-muted)' }}>
                {isLogin ? 'Access your digital academic materials.' : 'Start sharing and accessing verified university notes.'}
              </p>
            </div>

            {errorMessage && (
              <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--color-error)', padding: '12px', borderRadius: '8px', marginBottom: 'var(--spacing-6)', fontSize: 'var(--font-sm)', textAlign: 'center' }}>
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-group" style={{ marginBottom: 'var(--spacing-4)' }}>
                <label className="form-label" htmlFor="email">University Email</label>
                <div style={{ position: 'relative' }}>
                  <input type="email" id="email" className="form-input" required placeholder="name@university.edu" style={{ paddingLeft: '2.5rem' }} />
                  <Mail size={18} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--color-text-muted)' }} />
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: 'var(--spacing-2)' }}>
                <label className="form-label" htmlFor="password">Password</label>
                <div style={{ position: 'relative' }}>
                  <input 
                    type={showPassword ? "text" : "password"} 
                    id="password" 
                    className="form-input" 
                    required 
                    placeholder="••••••••" 
                    style={{ paddingLeft: '2.5rem', paddingRight: '2.5rem' }} 
                    minLength={6} 
                  />
                  <Lock size={18} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--color-text-muted)' }} />
                  <button 
                    type="button" 
                    onClick={() => setShowPassword(!showPassword)}
                    style={{ position: 'absolute', right: '12px', top: '14px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)', padding: 0, display: 'flex' }}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', marginBottom: 'var(--spacing-4)', gap: '8px' }}>
                <input 
                  type="checkbox" 
                  id="rememberMe" 
                  checked={rememberMe} 
                  onChange={(e) => setRememberMe(e.target.checked)} 
                  style={{ width: '16px', height: '16px', accentColor: 'var(--color-primary)' }} 
                />
                <label htmlFor="rememberMe" style={{ fontSize: 'var(--font-sm)', color: 'var(--color-text-muted)', cursor: 'pointer', userSelect: 'none' }}>Remember my email</label>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 'var(--spacing-2)', padding: 'var(--spacing-3)' }} disabled={isLoading}>
                {isLoading ? <div className="spinner"></div> : (isLogin ? 'Sign In' : 'Create Account')}
              </button>
            </form>

            <div style={{ textAlign: 'center', marginTop: 'var(--spacing-6)' }}>
              <button 
                onClick={() => { setIsLogin(!isLogin); setErrorMessage(null); }} 
                type="button"
                style={{ background: 'none', border: 'none', color: 'var(--color-primary)', cursor: 'pointer', fontWeight: '600', fontSize: 'var(--font-sm)' }}
              >
                {isLogin ? 'Need an account? Sign up' : 'Already have an account? Sign in'}
              </button>
            </div>
      </div>
    </div>
  );
}
