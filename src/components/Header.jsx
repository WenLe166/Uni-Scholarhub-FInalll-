import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ShoppingCart, User, Search, Sun, Moon } from 'lucide-react';
import { supabase } from '../supabaseClient';
import './Header.css';
import logo from '../assets/logo.png';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [theme, setTheme] = useState(localStorage.getItem('ecoscholar_theme') || 'light');
  const location = useLocation();
  const navigate = useNavigate();

  React.useEffect(() => {
    // Clean up stuck class from previous bug
    document.documentElement.classList.remove('dark-theme');
    
    if (theme === 'dark') {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
    localStorage.setItem('ecoscholar_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  React.useEffect(() => {
    const updateCartCount = () => {
      try {
        const cart = JSON.parse(localStorage.getItem('ecoscholar_cart') || '[]');
        const count = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
        setCartCount(count);
      } catch (e) {
        setCartCount(0);
      }
    };
    
    updateCartCount();
    window.addEventListener('cart_updated', updateCartCount);
    // storage event fires when localStorage changes in ANOTHER tab, but it's good practice to include
    window.addEventListener('storage', updateCartCount);
    
    return () => {
      window.removeEventListener('cart_updated', updateCartCount);
      window.removeEventListener('storage', updateCartCount);
    };
  }, []);

  React.useEffect(() => {
    const handleSession = async (session) => {
      if (!session?.user) return null;
      
      const { data } = await supabase.from('profiles').select('username, full_name').eq('id', session.user.id).single();
      
      if (!data || !data.username) {
        if (location.pathname !== '/onboarding') {
          navigate('/onboarding');
        }
        return null;
      }
      
      return {
        name: data.full_name || session.user.user_metadata.full_name || session.user.email.split('@')[0],
        email: session.user.email,
        username: data.username,
        id: session.user.id
      };
    };

    // Initial session check
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (session?.user) {
        const u = await handleSession(session);
        if (u) {
          localStorage.setItem('ecoscholar_user', JSON.stringify(u));
          setUser(u);
        }
      } else {
        const stored = localStorage.getItem('ecoscholar_user');
        if (stored) {
          setUser(JSON.parse(stored));
        } else {
          localStorage.removeItem('ecoscholar_user');
          setUser(null);
        }
      }
    });

    // Listen for auth events (e.g. clicking the magic link in email)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        const u = await handleSession(session);
        if (u) {
          localStorage.setItem('ecoscholar_user', JSON.stringify(u));
          setUser(u);
        }
      } else {
        const stored = localStorage.getItem('ecoscholar_user');
        if (stored && event !== 'SIGNED_OUT') {
          // Do nothing, let the mock user stay logged in
        } else {
          localStorage.removeItem('ecoscholar_user');
          setUser(null);
        }
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [location.pathname]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const isActive = (path) => location.pathname === path;

  return (
    <header className="site-header glass-panel">
      <div className="container header-container">
        <Link to="/" className="brand" onClick={closeMenu} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <img src={logo} alt="Uni-Scholarhub Logo" style={{ height: '48px', width: 'auto', borderRadius: '8px' }} />
          <span style={{ fontSize: 'var(--font-3xl)', fontWeight: '800', letterSpacing: '-0.03em', color: 'var(--color-primary)' }}>Uni-Scholarhub</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <Link to="/marketplace" className={`nav-link ${isActive('/marketplace') ? 'active' : ''}`}>Marketplace</Link>
          <Link to="/search" className={`nav-link ${isActive('/search') ? 'active' : ''}`}>Search</Link>
          <Link to="/studio" className={`nav-link ${isActive('/studio') ? 'active' : ''}`}>Creator Studio</Link>
          <Link to="/lounge" className={`nav-link ${isActive('/lounge') ? 'active' : ''}`}>Lounge</Link>
        </nav>

        <div className="header-actions">
          {/* Theme Toggle Slide Switch */}
          <div 
            onClick={toggleTheme}
            style={{
              width: '52px', 
              height: '28px', 
              borderRadius: '14px',
              backgroundColor: theme === 'dark' ? 'var(--color-primary)' : '#e2e8f0',
              position: 'relative', 
              cursor: 'pointer', 
              display: 'flex', 
              alignItems: 'center',
              transition: 'background-color 0.3s',
              marginRight: 'var(--spacing-4)'
            }}
            aria-label="Toggle Theme"
          >
            <div style={{
              width: '22px', 
              height: '22px', 
              borderRadius: '50%', 
              backgroundColor: 'white',
              position: 'absolute', 
              left: theme === 'dark' ? '27px' : '3px',
              transition: 'left 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
            }}>
              {theme === 'dark' ? <Moon size={14} color="var(--color-primary)" /> : <Sun size={14} color="#f59e0b" />}
            </div>
          </div>

          {/* Cart is always visible */}
          <Link to="/cart" className="icon-btn" aria-label="Shopping Cart" style={{ position: 'relative' }}>
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-4px',
                right: '-4px',
                background: 'var(--color-primary)',
                color: 'white',
                borderRadius: '50%',
                width: '18px',
                height: '18px',
                fontSize: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold',
                boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
              }}>
                {cartCount}
              </span>
            )}
          </Link>
          
          {/* Desktop Actions */}
          <div className="desktop-actions">
            {user ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-4)' }}>
                <Link to="/account" style={{ fontSize: 'var(--font-sm)', fontWeight: '600', color: 'var(--color-text)', display: 'flex', alignItems: 'center', gap: '4px', textDecoration: 'none' }}>
                  <User size={14} /> <span className="hide-on-mobile">{user.name}</span>
                </Link>
                <button 
                  className="btn btn-outline hide-on-mobile" 
                  onClick={async () => { await supabase.auth.signOut(); localStorage.removeItem('ecoscholar_user'); setUser(null); navigate('/auth'); }}
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <Link to="/auth" className="btn btn-outline hide-on-mobile">Sign In</Link>
            )}
          </div>

          {/* Mobile Toggle */}
          <button className="mobile-toggle icon-btn" onClick={toggleMenu} aria-label="Toggle Navigation">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Sidebar */}
      <div className={`mobile-sidebar ${isMenuOpen ? 'open' : ''}`}>
        <nav className="mobile-nav">
          <Link to="/" onClick={closeMenu} className={`nav-link ${isActive('/') ? 'active' : ''}`}>Home</Link>
          <Link to="/marketplace" onClick={closeMenu} className={`nav-link ${isActive('/marketplace') ? 'active' : ''}`}>Marketplace</Link>
          <Link to="/search" onClick={closeMenu} className={`nav-link ${isActive('/search') ? 'active' : ''}`}>Search Materials</Link>
          <Link to="/studio" onClick={closeMenu} className={`nav-link ${isActive('/studio') ? 'active' : ''}`}>Creator Studio</Link>
          <Link to="/library" onClick={closeMenu} className={`nav-link ${isActive('/library') ? 'active' : ''}`}>My Library</Link>
          <Link to="/lounge" onClick={closeMenu} className={`nav-link ${isActive('/lounge') ? 'active' : ''}`}>Peer Lounge</Link>
          <Link to="/help" onClick={closeMenu} className={`nav-link ${isActive('/help') ? 'active' : ''}`}>Help Center</Link>
          <div className="mobile-actions">
            <Link to="/cart" onClick={closeMenu} className="btn btn-outline" style={{width: '100%', marginBottom: 'var(--spacing-4)'}}>View Cart</Link>
            {user ? (
              <>
                <Link to="/account" onClick={closeMenu} style={{ display: 'block', textAlign: 'center', marginBottom: 'var(--spacing-4)', fontSize: 'var(--font-lg)', fontWeight: '600', textDecoration: 'none', color: 'var(--color-text)' }}>
                  Hello, {user.name}
                </Link>
                <button 
                  className="btn btn-outline" 
                  onClick={async () => { await supabase.auth.signOut(); localStorage.removeItem('ecoscholar_user'); setUser(null); closeMenu(); navigate('/auth'); }}
                  style={{width: '100%', borderColor: 'var(--color-error)', color: 'var(--color-error)'}}
                >
                  Sign Out
                </button>
              </>
            ) : (
              <Link to="/auth" onClick={closeMenu} className="btn btn-primary" style={{width: '100%'}}>Sign In</Link>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
