import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { ShieldCheck, Lock, Smartphone, Building, RefreshCw, CheckCircle } from 'lucide-react';
import { recordSale } from '../api';

export default function PaymentGateway() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState('pending'); // pending, success
  
  const method = searchParams.get('method') || 'card';
  const provider = searchParams.get('provider') || 'Stripe';
  const amount = searchParams.get('amount') || '0.00';

  const handleSimulatePayment = () => {
    setStatus('success');
    
    // Process items in cart
    const cartItems = JSON.parse(localStorage.getItem('ecoscholar_cart') || '[]');
    const existingLibrary = JSON.parse(localStorage.getItem('ecoscholar_library') || '[]');
    
    const existingIds = existingLibrary.map(item => item.id);
    const newItems = cartItems.filter(item => !existingIds.includes(item.id));
    
    // Record sales in the database so creators get earnings
    cartItems.forEach(item => {
      recordSale(item.id, item.quantity || 1).catch(err => console.error("Failed to record sale:", err));
    });

    const newLibrary = [...existingLibrary, ...newItems];
    localStorage.setItem('ecoscholar_library', JSON.stringify(newLibrary));
    localStorage.removeItem('ecoscholar_cart');
    window.dispatchEvent(new Event('cart_updated'));

    setTimeout(() => {
      navigate('/library');
    }, 3000);
  };

  if (status === 'success') {
    return (
      <div className="container" style={{ padding: 'var(--spacing-16) var(--spacing-4)', textAlign: 'center', height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'var(--color-success)', color: 'white', margin: '0 auto var(--spacing-6)' }}>
          <CheckCircle size={40} />
        </div>
        <h1 style={{ marginBottom: 'var(--spacing-4)' }}>Payment Successful!</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-lg)' }}>Transaction approved by {provider}.</p>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--spacing-8)' }}>Redirecting back to Uni-Scholarhub Library...</p>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#f9fafb', minHeight: '100vh', padding: 'var(--spacing-10) var(--spacing-4)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#111827' }}>
      <div style={{ background: '#ffffff', borderRadius: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', width: '100%', maxWidth: '500px', overflow: 'hidden' }}>
        
        {/* Gateway Header */}
        <div style={{ padding: '20px', borderBottom: '1px solid #e5e7eb', backgroundColor: method === 'fpx' ? '#fde68a' : method === 'ewallet' ? '#bfdbfe' : '#e5e7eb', display: 'flex', alignItems: 'center', gap: '12px' }}>
          {method === 'fpx' && <Building size={24} color="#d97706" />}
          {method === 'ewallet' && <Smartphone size={24} color="#2563eb" />}
          {method === 'card' && <Lock size={24} color="#4b5563" />}
          <h2 style={{ margin: 0, fontSize: '18px', color: '#1f2937' }}>
            {method === 'fpx' ? 'FPX Secure Online Banking' : method === 'ewallet' ? 'E-Wallet Gateway' : 'Secure Card Payment'}
          </h2>
        </div>

        {/* Gateway Body */}
        <div style={{ padding: '30px 20px', textAlign: 'center' }}>
          <h3 style={{ fontSize: '24px', margin: '0 0 10px 0', color: '#111827' }}>{provider}</h3>
          <p style={{ color: '#6b7280', marginBottom: '30px' }}>You are paying <strong>RM {amount}</strong> to Uni-Scholarhub</p>
          
          {method === 'fpx' && (
            <div style={{ textAlign: 'left', marginBottom: '30px' }}>
              <p style={{ fontSize: '14px', color: '#4b5563', marginBottom: '10px' }}>Please login to your {provider} account to authorize the transaction.</p>
              <input type="text" placeholder="Username" style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '6px', border: '1px solid #d1d5db' }} defaultValue="ecoscholar_user" />
              <input type="password" placeholder="Password" style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #d1d5db' }} defaultValue="********" />
            </div>
          )}

          {method === 'ewallet' && (
            <div style={{ textAlign: 'center', marginBottom: '30px' }}>
              <div style={{ width: '200px', height: '200px', margin: '0 auto 15px', borderRadius: '12px', overflow: 'hidden', border: '1px solid #e5e7eb', padding: '10px', backgroundColor: 'white' }}>
                <img src="/mock_qr_code.png" alt="Scan QR Code" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
              </div>
              <p style={{ fontSize: '14px', color: '#4b5563', fontWeight: 'bold', marginBottom: '5px' }}>Scan with your {provider} app</p>
              <p style={{ fontSize: '14px', color: '#6b7280' }}>Waiting for payment confirmation...</p>
            </div>
          )}

          {method === 'card' && (
            <div style={{ textAlign: 'center', marginBottom: '30px' }}>
              <div className="spinner" style={{ margin: '0 auto 15px', borderColor: '#3b82f6', borderTopColor: 'transparent' }}></div>
              <p style={{ fontSize: '14px', color: '#4b5563' }}>Processing card transaction with 3D Secure...</p>
            </div>
          )}

          <button 
            onClick={handleSimulatePayment}
            style={{ width: '100%', padding: '12px', backgroundColor: '#10b981', color: 'white', border: 'none', borderRadius: '6px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
          >
            <ShieldCheck size={20} /> Authorize Payment (Mock)
          </button>
        </div>

        <div style={{ padding: '10px', textAlign: 'center', borderTop: '1px solid #e5e7eb', fontSize: '12px', color: '#9ca3af' }}>
          Mock Payment Gateway environment. Not a real transaction.
        </div>
      </div>
    </div>
  );
}
