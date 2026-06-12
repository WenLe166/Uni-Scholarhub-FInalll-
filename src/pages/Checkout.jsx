import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, CreditCard, ShieldCheck, Smartphone, Building } from 'lucide-react';

export default function Checkout() {
  const [cartItems, setCartItems] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState('fpx'); // fpx, ewallet, card
  const [provider, setProvider] = useState('Maybank2u');
  const navigate = useNavigate();

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem('ecoscholar_cart') || '[]');
    if (storedCart.length === 0) {
      navigate('/marketplace');
    }
    setCartItems(storedCart);
  }, [navigate]);

  const subTotal = cartItems.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
  const platformFee = 1.00; // Fixed Flat Fee
  const total = subTotal + platformFee;

  const handleCheckout = (e) => {
    e.preventDefault();
    let finalProvider = provider;
    if (paymentMethod === 'card') finalProvider = 'Stripe Secure Card';
    
    // Redirect to the Mock Payment Gateway
    navigate(`/payment-gateway?method=${paymentMethod}&provider=${encodeURIComponent(finalProvider)}&amount=${total.toFixed(2)}`);
  };

  return (
    <div className="container" style={{ padding: 'var(--spacing-10) var(--spacing-4)', maxWidth: '600px' }}>
      <header style={{ textAlign: 'center', marginBottom: 'var(--spacing-8)' }}>
        <h1>Secure Checkout</h1>
        <p style={{ color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--spacing-2)' }}>
          <Lock size={16} /> 256-bit Encrypted Payment
        </p>
      </header>

      <form onSubmit={handleCheckout} className="glass-panel" style={{ padding: 'var(--spacing-8)' }}>
        
        <div style={{ padding: 'var(--spacing-4)', backgroundColor: 'var(--color-surface)', borderRadius: 'var(--border-radius)', border: '1px solid var(--color-border)', marginBottom: 'var(--spacing-6)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--spacing-2)' }}>
            <span style={{ color: 'var(--color-text-muted)' }}>Subtotal</span>
            <span>RM {subTotal.toFixed(2)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--spacing-4)', paddingBottom: 'var(--spacing-4)', borderBottom: '1px solid var(--color-border)' }}>
            <span style={{ color: 'var(--color-text-muted)' }}>Platform Fee</span>
            <span>RM {platformFee.toFixed(2)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontWeight: '600' }}>Amount Due</span>
            <span style={{ fontSize: 'var(--font-2xl)', fontWeight: '800', color: 'var(--color-primary)' }}>RM {total.toFixed(2)}</span>
          </div>
        </div>

        <h3 style={{ marginBottom: 'var(--spacing-4)' }}>Select Payment Method</h3>
        
        {/* Payment Method Selector */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 'var(--spacing-3)', marginBottom: 'var(--spacing-6)' }}>
          
          {/* FPX */}
          <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-4)', padding: 'var(--spacing-4)', border: `2px solid ${paymentMethod === 'fpx' ? 'var(--color-primary)' : 'var(--color-border)'}`, borderRadius: 'var(--border-radius)', cursor: 'pointer', backgroundColor: paymentMethod === 'fpx' ? 'rgba(16, 185, 129, 0.05)' : 'transparent' }}>
            <input type="radio" name="payment_method" checked={paymentMethod === 'fpx'} onChange={() => { setPaymentMethod('fpx'); setProvider('Maybank2u'); }} style={{ width: '20px', height: '20px' }} />
            <Building size={24} color={paymentMethod === 'fpx' ? 'var(--color-primary)' : 'var(--color-text-muted)'} />
            <div style={{ flex: 1 }}>
              <strong style={{ display: 'block' }}>FPX Online Banking</strong>
              <span style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-muted)' }}>Direct bank transfer from Malaysian banks</span>
            </div>
          </label>

          {/* E-Wallet */}
          <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-4)', padding: 'var(--spacing-4)', border: `2px solid ${paymentMethod === 'ewallet' ? 'var(--color-primary)' : 'var(--color-border)'}`, borderRadius: 'var(--border-radius)', cursor: 'pointer', backgroundColor: paymentMethod === 'ewallet' ? 'rgba(16, 185, 129, 0.05)' : 'transparent' }}>
            <input type="radio" name="payment_method" checked={paymentMethod === 'ewallet'} onChange={() => { setPaymentMethod('ewallet'); setProvider("Touch 'n Go eWallet"); }} style={{ width: '20px', height: '20px' }} />
            <Smartphone size={24} color={paymentMethod === 'ewallet' ? 'var(--color-primary)' : 'var(--color-text-muted)'} />
            <div style={{ flex: 1 }}>
              <strong style={{ display: 'block' }}>E-Wallet</strong>
              <span style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-muted)' }}>Touch 'n Go, GrabPay, Boost, ShopeePay</span>
            </div>
          </label>

          {/* Card */}
          <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-4)', padding: 'var(--spacing-4)', border: `2px solid ${paymentMethod === 'card' ? 'var(--color-primary)' : 'var(--color-border)'}`, borderRadius: 'var(--border-radius)', cursor: 'pointer', backgroundColor: paymentMethod === 'card' ? 'rgba(16, 185, 129, 0.05)' : 'transparent' }}>
            <input type="radio" name="payment_method" checked={paymentMethod === 'card'} onChange={() => { setPaymentMethod('card'); setProvider('Stripe'); }} style={{ width: '20px', height: '20px' }} />
            <CreditCard size={24} color={paymentMethod === 'card' ? 'var(--color-primary)' : 'var(--color-text-muted)'} />
            <div style={{ flex: 1 }}>
              <strong style={{ display: 'block' }}>Credit / Debit Card</strong>
              <span style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-muted)' }}>Visa, Mastercard, AMEX</span>
            </div>
          </label>
        </div>

        {/* Dynamic Provider Selection based on Method */}
        {paymentMethod === 'fpx' && (
          <div className="form-group" style={{ marginBottom: 'var(--spacing-6)' }}>
            <label className="form-label">Select Bank</label>
            <select className="form-input" value={provider} onChange={(e) => setProvider(e.target.value)} required>
              <option value="Maybank2u">Maybank2u</option>
              <option value="CIMB Clicks">CIMB Clicks</option>
              <option value="Public Bank">Public Bank</option>
              <option value="RHB Now">RHB Now</option>
              <option value="Hong Leong Connect">Hong Leong Connect</option>
              <option value="AmBank">AmBank</option>
              <option value="Bank Islam">Bank Islam</option>
            </select>
          </div>
        )}

        {paymentMethod === 'ewallet' && (
          <div className="form-group" style={{ marginBottom: 'var(--spacing-6)' }}>
            <label className="form-label">Select E-Wallet</label>
            <select className="form-input" value={provider} onChange={(e) => setProvider(e.target.value)} required>
              <option value="Touch 'n Go eWallet">Touch 'n Go eWallet</option>
              <option value="GrabPay">GrabPay</option>
              <option value="Boost">Boost</option>
              <option value="ShopeePay">ShopeePay</option>
            </select>
          </div>
        )}

        {paymentMethod === 'card' && (
          <div style={{ marginBottom: 'var(--spacing-6)' }}>
            <div className="form-group">
              <label className="form-label">Name on Card</label>
              <input type="text" className="form-input" required placeholder="John Doe" />
            </div>
            <div className="form-group">
              <label className="form-label">Card Number</label>
              <div style={{ position: 'relative' }}>
                <input type="text" className="form-input" required placeholder="0000 0000 0000 0000" style={{ paddingLeft: '3rem' }} maxLength="19" />
                <CreditCard size={20} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--color-text-muted)' }} />
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-4)' }}>
              <div className="form-group">
                <label className="form-label">Expiry (MM/YY)</label>
                <input type="text" className="form-input" required placeholder="12/26" maxLength="5" />
              </div>
              <div className="form-group">
                <label className="form-label">CVC</label>
                <input type="text" className="form-input" required placeholder="123" maxLength="4" />
              </div>
            </div>
          </div>
        )}

        <button 
          type="submit" 
          className="btn btn-primary" 
          style={{ width: '100%', padding: 'var(--spacing-4)', marginTop: 'var(--spacing-4)', fontSize: 'var(--font-lg)' }}
        >
          {paymentMethod === 'card' ? `Pay RM ${total.toFixed(2)}` : `Proceed to ${provider}`}
        </button>

        <p style={{ textAlign: 'center', fontSize: 'var(--font-xs)', color: 'var(--color-text-muted)', marginTop: 'var(--spacing-4)' }}>
          By continuing, you agree to our Terms of Service. Uni-Scholarhub retains an RM 1.00 platform fee.
        </p>
      </form>
    </div>
  );
}
