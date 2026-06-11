import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Phone, GraduationCap, Building, User, MapPin } from 'lucide-react';
import { teamMembers } from '../data/teamData';

export default function TeamMember() {
  const { slug } = useParams();
  const navigate = useNavigate();
  
  const member = teamMembers.find(m => m.slug === slug);

  if (!member) {
    return <div className="container" style={{ padding: 'var(--spacing-10)' }}>Member not found.</div>;
  }

  return (
    <div className="container" style={{ padding: 'var(--spacing-10) var(--spacing-4)', maxWidth: '800px' }}>
      <button 
        onClick={() => navigate(-1)} 
        className="btn btn-outline" 
        style={{ marginBottom: 'var(--spacing-8)', padding: 'var(--spacing-2) var(--spacing-4)' }}
      >
        <ArrowLeft size={18} style={{ marginRight: '8px' }} /> Back to Help Center
      </button>

      <div className="card glass-panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: 'var(--spacing-10)', textAlign: 'center' }}>
        <img 
          src={member.img} 
          alt={member.name} 
          style={{ 
            width: '200px', 
            height: '200px', 
            borderRadius: '50%', 
            objectFit: 'cover', 
            marginBottom: 'var(--spacing-6)',
            border: '4px solid var(--color-primary)',
            boxShadow: 'var(--shadow-lg)'
          }} 
        />
        <h1 style={{ fontSize: 'var(--font-2xl)', marginBottom: 'var(--spacing-2)' }}>{member.name}</h1>
        <p style={{ color: 'var(--color-primary)', fontSize: 'var(--font-lg)', fontWeight: '700', marginBottom: 'var(--spacing-8)' }}>{member.matrics}</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)', width: '100%', textAlign: 'left', backgroundColor: 'var(--color-surface)', padding: 'var(--spacing-6)', borderRadius: 'var(--border-radius-lg)' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--spacing-3)' }}>
            <Building size={24} color="var(--color-text-muted)" style={{ marginTop: '2px' }} />
            <div>
              <strong style={{ display: 'block', marginBottom: '4px' }}>University</strong>
              <span style={{ color: 'var(--color-text-muted)', lineHeight: '1.5' }}>Universiti Tun Hussein Onn Malaysia (UTHM)</span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--spacing-3)' }}>
            <MapPin size={24} color="var(--color-text-muted)" style={{ marginTop: '2px' }} />
            <div>
              <strong style={{ display: 'block', marginBottom: '4px' }}>Campus Location</strong>
              <span style={{ color: 'var(--color-text-muted)', lineHeight: '1.5' }}>86400 Parit Raja, Batu Pahat, Johor, Malaysia</span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--spacing-3)' }}>
            <Building size={24} color="var(--color-text-muted)" style={{ marginTop: '2px' }} />
            <div>
              <strong style={{ display: 'block', marginBottom: '4px' }}>Faculty</strong>
              <span style={{ color: 'var(--color-text-muted)', lineHeight: '1.5' }}>Faculty of Computer Science and Information Technology (FSKTM)</span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--spacing-3)' }}>
            <GraduationCap size={24} color="var(--color-text-muted)" style={{ marginTop: '2px' }} />
            <div>
              <strong style={{ display: 'block', marginBottom: '4px' }}>Program</strong>
              <span style={{ color: 'var(--color-text-muted)', lineHeight: '1.5' }}>Year 1 - Bachelor of Computer Science (Multimedia Computing) with Honours</span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-3)', marginTop: 'var(--spacing-4)', paddingTop: 'var(--spacing-4)', borderTop: '1px solid var(--color-border)' }}>
            <Phone size={24} color="var(--color-success)" />
            <div>
              <strong style={{ display: 'block', marginBottom: '2px' }}>WhatsApp Contact</strong>
              <a href={`https://wa.me/6${member.phone}`} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-success)', fontWeight: '600', textDecoration: 'none', fontSize: 'var(--font-lg)' }}>{member.phone}</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
