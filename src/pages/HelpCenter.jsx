import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Type, Moon } from 'lucide-react';
import { teamMembers } from '../data/teamData';

export default function HelpCenter() {
  const [highContrast, setHighContrast] = useState(false);
  const [fontSize, setFontSize] = useState(16); // Base 16px

  useEffect(() => {
    // Apply WCAG configurations
    document.documentElement.setAttribute('data-high-contrast', highContrast ? 'true' : 'false');
    document.documentElement.style.fontSize = `${fontSize}px`;
  }, [highContrast, fontSize]);

  return (
    <div className="container" style={{ padding: 'var(--spacing-10) var(--spacing-4)', maxWidth: '800px' }}>
      <h1 style={{ marginBottom: 'var(--spacing-8)' }}>Help Center & Accessibility</h1>

      {/* WCAG Controls */}
      <section className="card glass-panel" style={{ marginBottom: 'var(--spacing-10)', borderLeft: '4px solid var(--color-primary)' }}>
        <h2 style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', marginBottom: 'var(--spacing-6)' }}>
          <Eye /> Accessibility Configuration Panel
        </h2>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--spacing-6)' }}>
          Adjust the interface to meet your needs (WCAG 2.1 Compliant).
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: '600', display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)' }}><Moon size={18} /> High Contrast Mode</div>
              <div style={{ fontSize: 'var(--font-sm)', color: 'var(--color-text-muted)' }}>Maximizes color contrast ratio (&gt; 7.0:1)</div>
            </div>
            <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
              <input 
                type="checkbox" 
                checked={highContrast}
                onChange={(e) => setHighContrast(e.target.checked)}
                style={{ width: '20px', height: '20px', accentColor: 'var(--color-primary)' }}
              />
            </label>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ width: '50%' }}>
              <div style={{ fontWeight: '600', display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)' }}><Type size={18} /> Fluid Scale Typography</div>
              <div style={{ fontSize: 'var(--font-sm)', color: 'var(--color-text-muted)' }}>Scale relative interface text up to 200%</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-4)', width: '40%' }}>
              <span style={{ fontSize: 'var(--font-sm)' }}>A</span>
              <input 
                type="range" 
                min="12" 
                max="32" 
                step="2" 
                value={fontSize} 
                onChange={(e) => setFontSize(parseInt(e.target.value))}
                style={{ flex: 1, accentColor: 'var(--color-primary)' }}
              />
              <span style={{ fontSize: 'var(--font-xl)', fontWeight: '800' }}>A</span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 style={{ marginBottom: 'var(--spacing-6)' }}>Frequently Asked Questions</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
          <details className="card" style={{ cursor: 'pointer' }}>
            <summary style={{ fontWeight: '600', outline: 'none' }}>How does the 10% platform fee work?</summary>
            <p style={{ marginTop: 'var(--spacing-4)', color: 'var(--color-text-muted)' }}>Uni-Scholarhub deducts a flat 10% service fee from every successful transaction. If you sell a document for RM10.00, you will receive RM9.00 in your earnings dashboard.</p>
          </details>
          <details className="card" style={{ cursor: 'pointer' }}>
            <summary style={{ fontWeight: '600', outline: 'none' }}>Are the academic materials verified?</summary>
            <p style={{ marginTop: 'var(--spacing-4)', color: 'var(--color-text-muted)' }}>Yes. Every material undergoes a peer-review rating process. We recommend checking the verified reviews and previewing the watermarked snippet before purchasing.</p>
          </details>
          <details className="card" style={{ cursor: 'pointer' }}>
            <summary style={{ fontWeight: '600', outline: 'none' }}>How do I access my purchased materials?</summary>
            <p style={{ marginTop: 'var(--spacing-4)', color: 'var(--color-text-muted)' }}>After a successful Stripe checkout, your documents are instantly delivered to your Digital Bookshelf where they can be securely downloaded via our cloud infrastructure.</p>
          </details>
        </div>
      </section>

      {/* Support Enquiries / Contact Team */}
      <section style={{ marginTop: 'var(--spacing-12)' }}>
        <h2 style={{ marginBottom: 'var(--spacing-2)' }}>Support Enquiries</h2>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--spacing-6)' }}>
          Have any issues or need further assistance? Feel free to contact our dedicated support team:
        </p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 'var(--spacing-6)' }}>
          {teamMembers.map((member, idx) => (
            <Link to={`/team/${member.slug}`} key={idx} className="card glass-panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: 'var(--spacing-6)', textDecoration: 'none', color: 'inherit', transition: 'transform 0.2s ease, box-shadow 0.2s ease' }}>
              <img 
                src={member.img} 
                alt={member.name} 
                style={{ 
                  width: '120px', 
                  height: '120px', 
                  borderRadius: '50%', 
                  objectFit: 'cover', 
                  marginBottom: 'var(--spacing-4)',
                  border: '3px solid var(--color-border)',
                  boxShadow: 'var(--shadow-md)'
                }} 
              />
              <h3 style={{ fontSize: 'var(--font-sm)', lineHeight: '1.4' }}>{member.name}</h3>
              <p style={{ color: 'var(--color-primary)', fontSize: 'var(--font-xs)', marginTop: 'var(--spacing-2)' }}>Click to view details &rarr;</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
