import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, TrendingUp, Users, ShieldCheck, ArrowRight, UploadCloud } from 'lucide-react';
import logo from '../assets/logo.png';

export default function Home() {
  return (
    <>
      {/* Dynamic Floating Background */}
      <div className="antigravity-bg"></div>

      {/* Massive Centered Hero Section */}
      <section style={{ 
        minHeight: '90vh', 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center', 
        textAlign: 'center',
        padding: 'var(--spacing-10) var(--spacing-4)',
        position: 'relative',
        zIndex: 1
      }}>
        <div style={{
          animation: 'fadeInUp 1s ease-out forwards',
          opacity: 0,
          transform: 'translateY(20px)'
        }}>
          <style>{`
            @keyframes fadeInUp {
              to { opacity: 1; transform: translateY(0); }
            }
          `}</style>
          
          <img 
            src={logo} 
            alt="Uni-Scholarhub Logo" 
            style={{ 
              height: '100px', 
              width: 'auto', 
              marginBottom: 'var(--spacing-8)',
              filter: 'drop-shadow(0 0 20px rgba(59, 130, 246, 0.4))'
            }} 
          />
          
          <h1 style={{ 
            fontSize: 'clamp(3rem, 8vw, 5rem)', 
            fontWeight: '800', 
            letterSpacing: '-0.04em', 
            lineHeight: 1.1,
            marginBottom: 'var(--spacing-6)',
            color: 'var(--color-text)',
            maxWidth: '900px',
            margin: '0 auto var(--spacing-6)'
          }}>
            Learn the <span style={{ color: 'var(--color-primary)' }}>new way.</span>
          </h1>
          
          <p style={{ 
            fontSize: 'clamp(1.125rem, 3vw, 1.5rem)', 
            color: 'var(--color-text-muted)', 
            maxWidth: '700px', 
            margin: '0 auto var(--spacing-10)',
            lineHeight: 1.6
          }}>
            The premier academic marketplace. Share knowledge, earn from your hard work, and grow together in a sustainable environment.
          </p>

          <div style={{ display: 'flex', gap: 'var(--spacing-4)', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/marketplace" className="btn btn-primary" style={{ padding: '16px 32px', fontSize: '1.125rem', borderRadius: '50px' }}>
              Explore Marketplace <ArrowRight size={20} />
            </Link>
            <Link to="/auth" className="btn btn-outline" style={{ padding: '16px 32px', fontSize: '1.125rem', borderRadius: '50px', backgroundColor: 'transparent' }}>
              Join the Network
            </Link>
          </div>
        </div>
      </section>

      {/* Value Propositions - Antigravity Style */}
      <section className="container" style={{ padding: 'var(--spacing-16) var(--spacing-4)', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--spacing-8)' }}>
          
          <div className="antigravity-card">
            <div style={{ 
              display: 'inline-flex', 
              padding: '16px', 
              borderRadius: '20px', 
              backgroundColor: 'rgba(59, 130, 246, 0.1)', 
              color: 'var(--color-primary)', 
              marginBottom: 'var(--spacing-6)' 
            }}>
              <UploadCloud size={32} />
            </div>
            <h3 style={{ fontSize: '1.75rem', marginBottom: 'var(--spacing-3)' }}>Monetize Your Mind</h3>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '1.125rem', lineHeight: 1.6 }}>
              Turn your comprehensive study notes, past year papers, and summaries into a recurring income stream. 
            </p>
          </div>

          <div className="antigravity-card">
            <div style={{ 
              display: 'inline-flex', 
              padding: '16px', 
              borderRadius: '20px', 
              backgroundColor: 'rgba(59, 130, 246, 0.1)', 
              color: '#3b82f6', 
              marginBottom: 'var(--spacing-6)' 
            }}>
              <ShieldCheck size={32} />
            </div>
            <h3 style={{ fontSize: '1.75rem', marginBottom: 'var(--spacing-3)' }}>Verified Academic Quality</h3>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '1.125rem', lineHeight: 1.6 }}>
              Every piece of material is peer-reviewed and tied directly to real university modules. No more outdated information.
            </p>
          </div>

          <div className="antigravity-card">
            <div style={{ 
              display: 'inline-flex', 
              padding: '16px', 
              borderRadius: '20px', 
              backgroundColor: 'rgba(245, 158, 11, 0.1)', 
              color: 'var(--color-warning)', 
              marginBottom: 'var(--spacing-6)' 
            }}>
              <Users size={32} />
            </div>
            <h3 style={{ fontSize: '1.75rem', marginBottom: 'var(--spacing-3)' }}>Global Student Network</h3>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '1.125rem', lineHeight: 1.6 }}>
              Connect with peers, form study groups, and engage in high-level academic discourse in our community lounges.
            </p>
          </div>
          
        </div>
      </section>

      {/* Call to Action Bottom */}
      <section style={{ 
        padding: '120px 20px', 
        textAlign: 'center', 
        position: 'relative', 
        zIndex: 1,
        borderTop: '1px solid rgba(255,255,255,0.05)'
      }}>
        <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', marginBottom: 'var(--spacing-6)' }}>Ready to accelerate your learning?</h2>
        <Link to="/auth" className="btn btn-primary" style={{ padding: '16px 40px', fontSize: '1.25rem', borderRadius: '50px' }}>
          Create Free Account
        </Link>
      </section>
    </>
  );
}
