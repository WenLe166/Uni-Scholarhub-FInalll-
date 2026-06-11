import React, { useState, useEffect } from 'react';
import { Leaf } from 'lucide-react';

export default function WelcomeSplash() {
  const [isVisible, setIsVisible] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    let fadeTimer;
    let removeTimer;

    const playSplash = () => {
      setIsVisible(true);
      setIsFadingOut(false);
      
      // Start fade out after 2 seconds
      fadeTimer = setTimeout(() => {
        setIsFadingOut(true);
      }, 2000);

      // Completely remove from DOM after 2.5 seconds
      removeTimer = setTimeout(() => {
        setIsVisible(false);
        sessionStorage.setItem('ecoscholar_welcomed', 'true');
      }, 2500);
    };

    window.addEventListener('trigger_welcome_splash', playSplash);

    // Only show on initial load if haven't seen it
    const hasSeenWelcome = sessionStorage.getItem('ecoscholar_welcomed');
    if (!hasSeenWelcome) {
      playSplash();
    } else {
      setIsVisible(false);
    }

    return () => {
      window.removeEventListener('trigger_welcome_splash', playSplash);
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      backgroundColor: 'var(--color-bg)',
      zIndex: 99999, // Extremely high to cover everything
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      opacity: isFadingOut ? 0 : 1,
      transition: 'opacity 0.5s ease-in-out',
      pointerEvents: isFadingOut ? 'none' : 'all'
    }}>
      <style>{`
        @keyframes pulseLeaf {
          0% { transform: scale(1); filter: drop-shadow(0 0 10px rgba(16, 185, 129, 0.4)); }
          50% { transform: scale(1.1); filter: drop-shadow(0 0 25px rgba(16, 185, 129, 0.8)); }
          100% { transform: scale(1); filter: drop-shadow(0 0 10px rgba(16, 185, 129, 0.4)); }
        }
        @keyframes slideUpFade {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
      
      <div style={{
        animation: 'pulseLeaf 2s infinite ease-in-out',
        color: 'var(--color-primary)',
        marginBottom: 'var(--spacing-6)'
      }}>
        <Leaf size={80} strokeWidth={1.5} />
      </div>

      <h1 style={{
        fontSize: 'var(--font-4xl)',
        fontWeight: '800',
        color: 'var(--color-text)',
        letterSpacing: '-1px',
        animation: 'slideUpFade 0.8s ease-out forwards',
        margin: 0
      }}>
        Welcome to <span style={{ color: 'var(--color-primary)' }}>Uni-Scholarhub</span>
      </h1>
      
      <p style={{
        color: 'var(--color-text-muted)',
        fontSize: 'var(--font-xl)',
        marginTop: 'var(--spacing-4)',
        animation: 'slideUpFade 0.8s ease-out 0.2s forwards',
        opacity: 0
      }}>
        Trade Smart. Save Trees.
      </p>
    </div>
  );
}
