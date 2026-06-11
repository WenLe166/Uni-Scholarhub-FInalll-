import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { UploadCloud, BarChart2, DollarSign, FileText, CheckCircle } from 'lucide-react';
import { uploadMaterial, getMaterials } from '../api';

export default function CreatorStudio() {
  const [isUploading, setIsUploading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [myListings, setMyListings] = useState([]);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  
  // Form State
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    subject: '',
    description: ''
  });
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState('');
  const [coverFile, setCoverFile] = useState(null);
  const [coverFileName, setCoverFileName] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem('ecoscholar_user');
    if (stored) {
      setUser(JSON.parse(stored));
    }
    // Load real materials from Supabase
    getMaterials().then(data => {
      setMyListings(data);
    });
  }, [showForm]);

  const stats = {
    totalSales: myListings.reduce((sum, item) => sum + (item.downloads || 0), 0),
    earnings: myListings.reduce((sum, item) => sum + ((Number(item.price) || 0) * (item.downloads || 0) * 0.9), 0),
    activeListings: myListings.length
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file || !user) return;
    
    setIsUploading(true);
    
    try {
      await uploadMaterial(file, {
        title: formData.title,
        price: formData.price,
        subject: formData.subject,
        description: formData.description,
        author_id: user.id
      }, coverFile);
      
      setShowForm(false);
      setFormData({ title: '', price: '', subject: '', description: '' });
      setFile(null);
      setFileName('');
      setCoverFile(null);
      setCoverFileName('');
      
      const updatedMaterials = await getMaterials();
      setMyListings(updatedMaterials);
    } catch (error) {
      alert("Error uploading file: " + error.message);
    } finally {
      setIsUploading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setFileName(e.target.files[0].name);
    }
  };

  const handleCoverChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setCoverFile(e.target.files[0]);
      setCoverFileName(e.target.files[0].name);
    }
  };

  return (
    <div className="container" style={{ padding: 'var(--spacing-10) var(--spacing-4)' }}>
      <header style={{ marginBottom: 'var(--spacing-8)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1>Creator Studio</h1>
          <p style={{ color: 'var(--color-text-muted)' }}>Manage your digital assets and track mock earnings.</p>
        </div>
        {user ? (
          <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
            <UploadCloud size={18} /> {showForm ? 'Cancel Upload' : 'Upload New Material'}
          </button>
        ) : (
          <button className="btn btn-primary" onClick={() => navigate('/auth')}>
            <UploadCloud size={18} /> Sign in to Upload
          </button>
        )}
      </header>

      {/* Analytics Dashboard */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--spacing-6)', marginBottom: 'var(--spacing-10)' }}>
        <div className="card glass-panel" style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-4)' }}>
          <div style={{ padding: 'var(--spacing-3)', backgroundColor: 'rgba(5, 150, 105, 0.1)', color: 'var(--color-primary)', borderRadius: '50%' }}>
            <DollarSign size={24} />
          </div>
          <div>
            <div style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-sm)' }}>Net Earnings</div>
            <div style={{ fontSize: 'var(--font-2xl)', fontWeight: '800' }}>RM {stats.earnings.toFixed(2)}</div>
          </div>
        </div>
        <div className="card glass-panel" style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-4)' }}>
          <div style={{ padding: 'var(--spacing-3)', backgroundColor: 'rgba(14, 165, 233, 0.1)', color: 'var(--color-secondary)', borderRadius: '50%' }}>
            <BarChart2 size={24} />
          </div>
          <div>
            <div style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-sm)' }}>Total Sales</div>
            <div style={{ fontSize: 'var(--font-2xl)', fontWeight: '800' }}>{stats.totalSales}</div>
          </div>
        </div>
        <div className="card glass-panel" style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-4)' }}>
          <div style={{ padding: 'var(--spacing-3)', backgroundColor: 'rgba(245, 158, 11, 0.1)', color: 'var(--color-warning)', borderRadius: '50%' }}>
            <FileText size={24} />
          </div>
          <div>
            <div style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-sm)' }}>Total Platform Listings</div>
            <div style={{ fontSize: 'var(--font-2xl)', fontWeight: '800' }}>{stats.activeListings}</div>
          </div>
        </div>
      </div>

      {showForm && (
        <form onSubmit={handleUpload} className="card glass-panel" style={{ marginBottom: 'var(--spacing-10)', border: '2px dashed var(--color-primary)' }}>
          <h3 style={{ marginBottom: 'var(--spacing-6)' }}>Upload Digital Asset</h3>
          
          <div className="form-group">
            <label className="form-label">Document Title</label>
            <input type="text" name="title" value={formData.title} onChange={handleChange} className="form-input" required placeholder="e.g. Physics Midterm Notes" />
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-4)' }}>
            <div className="form-group">
              <label className="form-label">Price (RM)</label>
              <input type="number" name="price" value={formData.price} onChange={handleChange} step="0.50" min="0" className="form-input" required placeholder="10.00" />
            </div>
            <div className="form-group">
              <label className="form-label">Subject / Course Code</label>
              <input type="text" name="subject" value={formData.subject} onChange={handleChange} className="form-input" required placeholder="Physics 101" />
            </div>
          </div>
          
          <div className="form-group">
            <label className="form-label">Metadata Description</label>
            <textarea name="description" value={formData.description} onChange={handleChange} className="form-input" rows="4" required placeholder="Describe what's inside..."></textarea>
          </div>
          
          <div className="form-group" style={{ textAlign: 'center', padding: 'var(--spacing-8)', backgroundColor: 'var(--color-bg)', borderRadius: 'var(--border-radius)' }}>
            <input type="file" id="file" required style={{ display: 'none' }} onChange={handleFileChange} />
            <label htmlFor="file" style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--spacing-2)', color: 'var(--color-primary)' }}>
              <UploadCloud size={40} />
              <span style={{ fontWeight: '600' }}>
                {fileName ? `Selected Document: ${fileName}` : '1. Select Main Document (PDF, Word, ZIP)'}
              </span>
            </label>
          </div>

          <div className="form-group" style={{ textAlign: 'center', padding: 'var(--spacing-6)', backgroundColor: 'var(--color-surface)', border: '1px dashed var(--color-border)', borderRadius: 'var(--border-radius)' }}>
            <input type="file" id="cover" accept="image/*" style={{ display: 'none' }} onChange={handleCoverChange} />
            <label htmlFor="cover" style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--spacing-2)', color: 'var(--color-text-muted)' }}>
              <span style={{ fontWeight: '600', color: coverFileName ? 'var(--color-primary)' : 'inherit' }}>
                {coverFileName ? `Selected Cover: ${coverFileName}` : '2. Select Cover Image (Optional)'}
              </span>
              <span style={{ fontSize: 'var(--font-xs)' }}>JPEG, PNG, or WEBP</span>
            </label>
          </div>
          
          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: 'var(--spacing-3)' }} disabled={isUploading}>
            {isUploading ? <div className="spinner"></div> : 'Publish to Marketplace'}
          </button>
        </form>
      )}

      {/* Active Listings Table */}
      <div className="card">
        <h3 style={{ marginBottom: 'var(--spacing-4)' }}>Platform Active Listings</h3>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--spacing-6)' }}>Below are the notes successfully published to the platform.</p>
        
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--color-border)' }}>
                <th style={{ padding: 'var(--spacing-3)' }}>Title</th>
                <th style={{ padding: 'var(--spacing-3)' }}>Author</th>
                <th style={{ padding: 'var(--spacing-3)' }}>Date Published</th>
                <th style={{ padding: 'var(--spacing-3)' }}>Price</th>
                <th style={{ padding: 'var(--spacing-3)' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {myListings.map(item => (
                <tr key={item.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                  <td style={{ padding: 'var(--spacing-3)', fontWeight: '600' }}>{item.title}</td>
                  <td style={{ padding: 'var(--spacing-3)', color: 'var(--color-text-muted)' }}>{item.author}</td>
                  <td style={{ padding: 'var(--spacing-3)', color: 'var(--color-text-muted)' }}>{item.datePublished}</td>
                  <td style={{ padding: 'var(--spacing-3)' }}>RM {Number(item.price).toFixed(2)}</td>
                  <td style={{ padding: 'var(--spacing-3)' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: 'var(--color-success)', fontSize: 'var(--font-sm)', backgroundColor: 'rgba(16, 185, 129, 0.1)', padding: '2px 8px', borderRadius: '12px' }}>
                      <CheckCircle size={14} /> Active
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
