import React, { useState, useEffect } from 'react';
import { Search as SearchIcon, Filter, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getMaterials } from '../api';

export default function Search() {
  const [universityQuery, setUniversityQuery] = useState('');
  const [universities, setUniversities] = useState([]);
  const [isSearchingUni, setIsSearchingUni] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  
  const [materials, setMaterials] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [facultyFilter, setFacultyFilter] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  useEffect(() => {
    getMaterials().then(data => setMaterials(data || []));
  }, []);

  // Hipo Universities API Integration
  useEffect(() => {
    if (universityQuery.length < 3) {
      setUniversities([]);
      return;
    }

    const fetchUniversities = async () => {
      setIsSearchingUni(true);
      try {
        const res = await fetch(`http://universities.hipolabs.com/search?name=${encodeURIComponent(universityQuery)}`);
        const data = await res.json();
        setUniversities(data.slice(0, 5));
      } catch (error) {
        console.error('Failed to fetch universities:', error);
      } finally {
        setIsSearchingUni(false);
      }
    };

    const debounce = setTimeout(fetchUniversities, 500);
    return () => clearTimeout(debounce);
  }, [universityQuery]);

  const filteredMaterials = materials.filter(m => {
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch = (m.title || '').toLowerCase().includes(searchLower) || 
                          (m.subject || '').toLowerCase().includes(searchLower) ||
                          (m.description || '').toLowerCase().includes(searchLower) ||
                          (m.author || '').toLowerCase().includes(searchLower) ||
                          (m.file_name || '').toLowerCase().includes(searchLower);
    
    // Faculty filter
    let matchesFaculty = true;
    if (facultyFilter === 'cs') matchesFaculty = (m.subject || '').toLowerCase().includes('comp') || (m.subject || '').toLowerCase().includes('cs') || (m.subject || '').toLowerCase().includes('prog') || (m.subject || '').toLowerCase().includes('algo');
    else if (facultyFilter === 'eng') matchesFaculty = (m.subject || '').toLowerCase().includes('eng');
    else if (facultyFilter === 'med') matchesFaculty = (m.subject || '').toLowerCase().includes('med');
    
    // University filter
    const matchesUni = universityQuery === '' || (m.university || '').toLowerCase().includes(universityQuery.toLowerCase());

    const price = Number(m.price) || 0;
    const min = minPrice === '' ? 0 : Number(minPrice);
    const max = maxPrice === '' ? Infinity : Number(maxPrice);
    const matchesPrice = price >= min && price <= max;

    return matchesSearch && matchesFaculty && matchesPrice && matchesUni;
  });

  return (
    <div className="container" style={{ padding: 'var(--spacing-10) var(--spacing-4)', display: 'flex', gap: 'var(--spacing-8)', flexDirection: 'column' }}>
      
      {/* Mobile Filter Toggle */}
      <div className="mobile-only" style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button className="btn btn-outline" onClick={() => setShowFilters(!showFilters)}>
          <Filter size={18} /> Filters
        </button>
      </div>

      <div style={{ display: 'flex', gap: 'var(--spacing-8)', alignItems: 'flex-start' }}>
        
        {/* Advanced Filters Sidebar */}
        <aside className="glass-panel" style={{ 
          width: '300px', 
          padding: 'var(--spacing-6)', 
          display: window.innerWidth < 768 && !showFilters ? 'none' : 'block',
          position: window.innerWidth < 768 ? 'fixed' : 'sticky',
          top: window.innerWidth < 768 ? '0' : '100px',
          left: window.innerWidth < 768 ? '0' : 'auto',
          height: window.innerWidth < 768 ? '100vh' : 'auto',
          zIndex: window.innerWidth < 768 ? 1001 : 1,
          overflowY: 'auto'
        }}>
          {window.innerWidth < 768 && (
            <button className="icon-btn" onClick={() => setShowFilters(false)} style={{ position: 'absolute', top: '20px', right: '20px' }}>
              <X />
            </button>
          )}
          
          <h3 style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', marginBottom: 'var(--spacing-6)' }}>
            <Filter size={20} /> Filters
          </h3>

          <div className="form-group">
            <label className="form-label">University</label>
            <div style={{ position: 'relative' }}>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Type university name..." 
                value={universityQuery}
                onChange={(e) => setUniversityQuery(e.target.value)}
              />
              {isSearchingUni && <div className="spinner" style={{ position: 'absolute', right: '10px', top: '12px', width: '20px', height: '20px', borderWidth: '2px' }}></div>}
              
              {universities.length > 0 && (
                <ul style={{ 
                  position: 'absolute', 
                  top: '100%', 
                  left: 0, 
                  width: '100%', 
                  background: 'var(--color-surface)', 
                  border: '1px solid var(--color-border)', 
                  borderRadius: 'var(--border-radius)', 
                  boxShadow: 'var(--shadow-md)',
                  zIndex: 10,
                  listStyle: 'none',
                  marginTop: '4px',
                  maxHeight: '200px',
                  overflowY: 'auto'
                }}>
                  {universities.map((uni, i) => (
                    <li key={i} style={{ padding: 'var(--spacing-2) var(--spacing-3)', cursor: 'pointer', borderBottom: '1px solid var(--color-border)' }} onClick={() => {
                      setUniversityQuery(uni.name);
                      setUniversities([]);
                    }}>
                      <div style={{ fontSize: 'var(--font-sm)', fontWeight: '600' }}>{uni.name}</div>
                      <div style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-muted)' }}>{uni.country}</div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Faculty / Major</label>
            <select className="form-input" value={facultyFilter} onChange={(e) => setFacultyFilter(e.target.value)}>
              <option value="">All Faculties</option>
              <option value="cs">Computer Science</option>
              <option value="eng">Engineering</option>
              <option value="med">Medicine</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Price Range (RM)</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input 
                type="number" 
                placeholder="Min" 
                value={minPrice} 
                onChange={(e) => setMinPrice(e.target.value)}
                className="form-input"
                style={{ width: '50%' }}
                min="0"
              />
              <span style={{ color: 'var(--color-text-muted)' }}>-</span>
              <input 
                type="number" 
                placeholder="Max" 
                value={maxPrice} 
                onChange={(e) => setMaxPrice(e.target.value)}
                className="form-input"
                style={{ width: '50%' }}
                min="0"
              />
            </div>
          </div>
          
          <button className="btn btn-primary" style={{ width: '100%', marginTop: 'var(--spacing-4)' }}>Apply Filters</button>
        </aside>

        {/* Search Results */}
        <main style={{ flex: 1 }}>
          <div style={{ position: 'relative', marginBottom: 'var(--spacing-8)' }}>
            <input 
              type="text" 
              placeholder="Search by topic, course code..." 
              className="form-input" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ paddingLeft: '3rem', height: '50px', fontSize: 'var(--font-lg)' }}
            />
            <SearchIcon style={{ position: 'absolute', left: '1rem', top: '13px', color: 'var(--color-text-muted)' }} />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-6)' }}>
            <h2 style={{ fontSize: 'var(--font-xl)' }}>Search Results</h2>
            <span style={{ color: 'var(--color-text-muted)' }}>Showing {filteredMaterials.length} materials</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
            {filteredMaterials.length === 0 ? (
              <div className="card" style={{ textAlign: 'center', padding: 'var(--spacing-10)' }}>
                <p style={{ color: 'var(--color-text-muted)' }}>No materials found. Try adjusting your search or filters.</p>
              </div>
            ) : (
              filteredMaterials.map(item => (
                <div key={item.id} className="card" style={{ display: 'flex', gap: 'var(--spacing-6)', padding: 'var(--spacing-4)' }}>
                  {item.cover_image_url ? (
                    <img src={item.cover_image_url} alt={item.title} style={{ width: '100px', height: '130px', objectFit: 'cover', borderRadius: 'var(--border-radius)', flexShrink: 0 }} />
                  ) : (
                    <div style={{ width: '100px', height: '130px', backgroundColor: 'var(--color-border)', borderRadius: 'var(--border-radius)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <span style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-xs)' }}>No Cover</span>
                    </div>
                  )}
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <h3 style={{ fontSize: 'var(--font-lg)', marginBottom: 'var(--spacing-1)' }}><Link to={`/product/${item.id}`}>{item.title}</Link></h3>
                      <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-sm)', marginBottom: 'var(--spacing-2)' }}>{item.university} • {item.subject}</p>
                      <p style={{ fontSize: 'var(--font-sm)' }}>{item.description}</p>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'var(--spacing-4)' }}>
                      <span style={{ fontWeight: '700', fontSize: 'var(--font-lg)', color: 'var(--color-primary)' }}>RM {Number(item.price).toFixed(2)}</span>
                      <Link to={`/product/${item.id}`} className="btn btn-outline">View Details</Link>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
