import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ShieldCheck, ArrowRight, FileText } from 'lucide-react';

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem('ecoscholar_cart') || '[]');
    setCartItems(storedCart);
  }, []);

  const removeFromCart = (id) => {
    const updated = cartItems.filter(item => item.id !== id);
    setCartItems(updated);
    localStorage.setItem('ecoscholar_cart', JSON.stringify(updated));
    window.dispatchEvent(new Event('cart_updated'));
  };

  const subTotal = cartItems.reduce((sum, item) => sum + item.price, 0);
  const platformFee = subTotal * 0.10; // 10% Service Fee
  const total = subTotal + platformFee;

  if (cartItems.length === 0) {
    return (
      <div className="container" style={{ padding: 'var(--spacing-16) var(--spacing-4)', textAlign: 'center' }}>
        <h2>Your Cart is Empty</h2>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--spacing-6)' }}>Looks like you haven't added any study materials yet.</p>
        <Link to="/marketplace" className="btn btn-primary">Browse Marketplace</Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: 'var(--spacing-10) var(--spacing-4)' }}>
      <h1 style={{ marginBottom: 'var(--spacing-8)' }}>Shopping Cart</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: 'var(--spacing-10)' }}>
        {/* Cart Items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
          {cartItems.map((item) => (
            <div key={item.id} className="card" style={{ display: 'flex', gap: 'var(--spacing-6)', padding: 'var(--spacing-4)', alignItems: 'stretch' }}>
              
              <div style={{ width: '120px', height: '160px', borderRadius: 'var(--border-radius-md)', overflow: 'hidden', flexShrink: 0, boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' }}>
                {item.cover_image_url ? (
                  <img src={item.cover_image_url} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--color-surface)', color: 'var(--color-text-muted)', border: '1px solid var(--color-border)' }}>
                    <FileText size={32} />
                  </div>
                )}
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'space-between', padding: 'var(--spacing-2) 0' }}>
                <div>
                  <h3 style={{ fontSize: 'var(--font-xl)', marginBottom: 'var(--spacing-2)' }}>{item.title}</h3>
                  <p style={{ color: 'var(--color-primary)', fontWeight: '600', fontSize: 'var(--font-md)' }}>By {item.author}</p>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 'var(--spacing-4)' }}>
                  <div style={{ fontWeight: '800', fontSize: 'var(--font-2xl)' }}>RM {item.price.toFixed(2)}</div>
                  <button 
                    className="btn" 
                    style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--color-error)', display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: 'var(--border-radius-md)' }} 
                    onClick={() => removeFromCart(item.id)}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.2)'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.1)'}
                  >
                    <Trash2 size={18} /> Remove
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div style={{ position: 'sticky', top: '100px', alignSelf: 'start' }}>
          <div className="glass-panel" style={{ padding: 'var(--spacing-6)' }}>
            <h3 style={{ marginBottom: 'var(--spacing-6)' }}>Order Summary</h3>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--spacing-3)', color: 'var(--color-text-muted)' }}>
              <span>Subtotal ({cartItems.length} items)</span>
              <span>RM {subTotal.toFixed(2)}</span>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--spacing-6)', color: 'var(--color-text-muted)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>Platform Fee (10%) <ShieldCheck size={14} color="var(--color-success)" /></span>
              <span>RM {platformFee.toFixed(2)}</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 'var(--spacing-4)', borderTop: '1px solid var(--color-border)', marginBottom: 'var(--spacing-6)', fontWeight: '800', fontSize: 'var(--font-xl)' }}>
              <span>Total</span>
              <span>RM {total.toFixed(2)}</span>
            </div>

            <button 
              className="btn btn-primary" 
              style={{ width: '100%', padding: 'var(--spacing-4)', fontSize: 'var(--font-lg)' }}
              onClick={() => navigate('/checkout')}
            >
              Proceed to Checkout <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
