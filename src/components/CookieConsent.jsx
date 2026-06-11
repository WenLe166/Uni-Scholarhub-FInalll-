import React, { useState, useEffect } from 'react';
import { Cookie, X, ShieldCheck } from 'lucide-react';

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has already accepted cookies
    const hasAccepted = localStorage.getItem('ecoscholar_cookies_accepted');
    if (!hasAccepted) {
      // Small delay to allow the site to load first before showing the banner
      const timer = setTimeout(() => setIsVisible(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem('ecoscholar_cookies_accepted', 'all');
    setIsVisible(false);
  };

  const handleEssentialOnly = () => {
    localStorage.setItem('ecoscholar_cookies_accepted', 'essential');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.7)',
      backdropFilter: 'blur(4px)',
      zIndex: 9999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      animation: 'fadeIn 0.3s ease-out forwards'
    }}>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleUp {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
      
      <div style={{
        width: '75vw',
        height: '75vh',
        backgroundColor: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--border-radius-lg)',
        boxShadow: 'var(--shadow-xl)',
        padding: 'var(--spacing-10)',
        display: 'flex',
        flexDirection: 'column',
        animation: 'scaleUp 0.4s ease-out forwards',
        overflowY: 'auto'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--spacing-6)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-4)' }}>
            <div style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', padding: '12px', borderRadius: '50%', color: 'var(--color-primary)' }}>
              <Cookie size={32} />
            </div>
            <h2 style={{ margin: 0, fontSize: 'var(--font-3xl)' }}>Privacy & Cookie Policy</h2>
          </div>
          <button onClick={handleEssentialOnly} style={{ background: 'none', border: 'none', color: 'var(--color-text-muted)', cursor: 'pointer', padding: '8px' }}>
            <X size={24} />
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', paddingRight: 'var(--spacing-4)' }}>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-lg)', lineHeight: '1.8', marginBottom: 'var(--spacing-6)' }}>
            Welcome to Uni-Scholarhub. To provide you with the best possible experience, we use cookies and similar technologies to enhance site navigation, analyze site usage, and assist in our marketing efforts.
          </p>
          <h3 style={{ fontSize: 'var(--font-xl)', marginBottom: 'var(--spacing-3)' }}>1. Essential Cookies</h3>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-base)', lineHeight: '1.6', marginBottom: 'var(--spacing-6)' }}>
            These cookies are necessary for the website to function securely and cannot be switched off in our systems. They are usually only set in response to actions made by you which amount to a request for services, such as setting your privacy preferences, logging in, or filling in forms.
          </p>
          <h3 style={{ fontSize: 'var(--font-xl)', marginBottom: 'var(--spacing-3)' }}>2. Analytics & Performance</h3>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-base)', lineHeight: '1.6', marginBottom: 'var(--spacing-6)' }}>
            These allow us to count visits and traffic sources so we can measure and improve the performance of our site. They help us to know which pages are the most and least popular and see how visitors move around the site.
          </p>
          <h3 style={{ fontSize: 'var(--font-xl)', marginBottom: 'var(--spacing-3)' }}>3. Personalization & Marketing</h3>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-base)', lineHeight: '1.6', marginBottom: 'var(--spacing-6)' }}>
            These cookies may be set through our site by our advertising partners. They may be used by those companies to build a profile of your interests and show you relevant adverts on other sites.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 'var(--spacing-4)', justifyContent: 'flex-end', marginTop: 'var(--spacing-8)', paddingTop: 'var(--spacing-6)', borderTop: '1px solid var(--color-border)' }}>
          <button 
            onClick={handleEssentialOnly}
            className="btn btn-outline"
            style={{ padding: '12px 24px', fontSize: 'var(--font-base)' }}
          >
            Accept Essential Only
          </button>
          <button 
            onClick={handleAcceptAll}
            className="btn btn-primary"
            style={{ padding: '12px 24px', fontSize: 'var(--font-base)', display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <ShieldCheck size={20} /> Accept All Cookies
          </button>
        </div>
      </div>
    </div>
  );
}
