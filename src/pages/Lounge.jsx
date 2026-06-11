import React, { useState, useEffect } from 'react';
import { MessageSquare, Users, BookOpen, Type, Volume2, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getThreads } from '../data/mockData';
import { getThreadsFromDB, createThreadInDB, updateThreadInDB } from '../api';

export default function Lounge() {
  const [threads, setThreads] = useState([]);
  const [user, setUser] = useState(null);
  const [largeText, setLargeText] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newMajor, setNewMajor] = useState('General');
  const [newContent, setNewContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedThread, setSelectedThread] = useState(null);
  const [editingThreadId, setEditingThreadId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('ecoscholar_user');
    if (storedUser) setUser(JSON.parse(storedUser));
    
    fetchThreads();
  }, []);

  const fetchThreads = async () => {
    const liveThreads = await getThreadsFromDB();
    if (liveThreads && liveThreads.length > 0) {
      setThreads(liveThreads);
    } else {
      setThreads(getThreads()); // Fallback to mock data if empty
    }
  };

  const handleSubmitThread = async (e) => {
    e.preventDefault();
    if (!user) return;
    setIsSubmitting(true);
    try {
      if (editingThreadId) {
        await updateThreadInDB(editingThreadId, {
          title: newTitle,
          content: newContent,
          major: newMajor
        });
      } else {
        await createThreadInDB({
          title: newTitle,
          content: newContent,
          major: newMajor,
          author_id: user.id
        });
      }
      setShowModal(false);
      setNewTitle('');
      setNewContent('');
      setNewMajor('General');
      setEditingThreadId(null);
      fetchThreads(); // Refresh the list
    } catch (error) {
      console.error(error);
      alert(`Failed to save thread. Error: ${error.message || error.details || JSON.stringify(error)}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReadAloud = (title, author) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel(); // Stop any current speech
      const text = `Discussion thread titled: ${title}. Posted by ${author}.`;
      const utterance = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.speak(utterance);
    } else {
      alert("Text-to-speech is not supported in your browser.");
    }
  };

  return (
    <div className="container" style={{ padding: 'var(--spacing-10) var(--spacing-4)', display: 'grid', gridTemplateColumns: '250px 1fr', gap: 'var(--spacing-8)' }}>
      {/* Sidebar Navigation */}
      <aside>
        <h2 style={{ marginBottom: 'var(--spacing-6)', fontSize: 'var(--font-xl)' }}>Peer Lounge</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)' }}>
            <button 
            className="btn btn-primary" 
            style={{ width: '100%', marginBottom: 'var(--spacing-4)' }}
            onClick={() => {
              if (!user) navigate('/auth');
              else {
                setEditingThreadId(null);
                setNewTitle('');
                setNewContent('');
                setNewMajor('General');
                setShowModal(true);
              }
            }}
          >
            {user ? 'New Thread' : 'Sign in to Post'}
          </button>
          
            <h3 style={{ fontSize: 'var(--font-sm)', color: 'var(--color-text-muted)', marginTop: 'var(--spacing-4)', marginBottom: 'var(--spacing-2)', textTransform: 'uppercase' }}>Academic Majors</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)' }}>
              <li><a href="#" className="nav-link active" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Users size={16} /> All Majors</a></li>
              <li><a href="#" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><BookOpen size={16} /> Computer Science</a></li>
              <li><a href="#" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><BookOpen size={16} /> Engineering</a></li>
              <li><a href="#" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><BookOpen size={16} /> Biology</a></li>
            </ul>

            <h3 style={{ fontSize: 'var(--font-sm)', color: 'var(--color-text-muted)', marginTop: 'var(--spacing-6)', marginBottom: 'var(--spacing-2)', textTransform: 'uppercase' }}>Accessibility</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)' }}>
              <li>
                <button 
                  onClick={() => setLargeText(!largeText)} 
                  className={`btn ${largeText ? 'btn-primary' : 'btn-outline'}`} 
                  style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'flex-start', padding: '8px 12px' }}
                >
                  <Type size={16} /> {largeText ? 'Standard Text' : 'Large Text'}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => alert("Click the 'Listen' icon on any thread to hear it read aloud!")} 
                  className="btn btn-outline" 
                  style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'flex-start', padding: '8px 12px' }}
                >
                  <Volume2 size={16} /> Screen Reader Info
                </button>
              </li>
            </ul>
          </div>
        </aside>

        {/* Main Boards */}
        <main style={{ zoom: largeText ? 1.15 : 1, transition: 'zoom 0.3s ease' }}>
        <div className="glass-panel" style={{ padding: 'var(--spacing-6)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-6)' }}>
            <h3 style={{ fontSize: 'var(--font-lg)' }}>Recent Discussions</h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
            {threads.length === 0 ? (
              <div className="card" style={{ textAlign: 'center', padding: 'var(--spacing-10)' }}>
                <p style={{ color: 'var(--color-text-muted)' }}>No discussions found. Be the first to start a thread!</p>
              </div>
            ) : (
              threads.map(thread => (
                <div 
                  key={thread.id} 
                  className="card" 
                  style={{ padding: 'var(--spacing-4)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s' }}
                  onClick={() => setSelectedThread(thread)}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; }}
                >
                  <div>
                    <h4 style={{ fontSize: largeText ? 'var(--font-xl)' : 'var(--font-base)', marginBottom: 'var(--spacing-1)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      {thread.title}
                      <button 
                        onClick={() => handleReadAloud(thread.title, thread.author)}
                        style={{ background: 'none', border: 'none', color: 'var(--color-text-muted)', cursor: 'pointer', padding: '4px', display: 'flex' }}
                        title="Read aloud"
                      >
                        <Volume2 size={16} />
                      </button>
                    </h4>
                    <div style={{ fontSize: largeText ? 'var(--font-base)' : 'var(--font-sm)', color: 'var(--color-text-muted)', display: 'flex', gap: 'var(--spacing-3)' }}>
                      <span>Posted by {thread.author}</span>
                      <span>•</span>
                      <span>{thread.major}</span>
                      <span>•</span>
                      <span>{thread.time}</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', color: 'var(--color-text-muted)' }}>
                    <MessageSquare size={18} />
                    <span style={{ fontWeight: '600', fontSize: largeText ? 'var(--font-lg)' : 'inherit' }}>{thread.replies}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>

      {/* New/Edit Thread Modal */}
      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="glass-panel" style={{ width: '90%', maxWidth: '600px', padding: 'var(--spacing-6)' }}>
            <h2 style={{ marginBottom: 'var(--spacing-4)' }}>{editingThreadId ? 'Edit Thread' : 'Create New Thread'}</h2>
            <form onSubmit={handleSubmitThread}>
              <div className="form-group">
                <label className="form-label">Thread Title</label>
                <input type="text" className="form-input" required value={newTitle} onChange={e => setNewTitle(e.target.value)} placeholder="e.g., Best way to study for Data Structures?" />
              </div>
              <div className="form-group">
                <label className="form-label">Category (Major)</label>
                <select className="form-input" value={newMajor} onChange={e => setNewMajor(e.target.value)}>
                  <option value="General">General</option>
                  <option value="Computer Science">Computer Science</option>
                  <option value="Engineering">Engineering</option>
                  <option value="Biology">Biology</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea className="form-input" required value={newContent} onChange={e => setNewContent(e.target.value)} placeholder="Write your question or discussion starter here..." rows="5"></textarea>
              </div>
              <div style={{ display: 'flex', gap: 'var(--spacing-4)', marginTop: 'var(--spacing-6)' }}>
                <button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }} disabled={isSubmitting}>
                  {isSubmitting ? 'Posting...' : 'Post Thread'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Thread Modal */}
      {selectedThread && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }} onClick={() => setSelectedThread(null)}>
          <div className="glass-panel" style={{ width: '90%', maxWidth: '700px', padding: 'var(--spacing-8)', maxHeight: '80vh', overflowY: 'auto' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--spacing-4)' }}>
              <h2 style={{ fontSize: largeText ? 'var(--font-2xl)' : 'var(--font-xl)', color: 'var(--color-primary)' }}>{selectedThread.title}</h2>
              <button 
                onClick={() => handleReadAloud(selectedThread.title, selectedThread.author)}
                style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '50%', padding: '8px', cursor: 'pointer', color: 'var(--color-primary)' }}
                title="Read aloud"
              >
                <Volume2 size={18} />
              </button>
            </div>
            
            <div style={{ display: 'flex', gap: 'var(--spacing-3)', color: 'var(--color-text-muted)', fontSize: largeText ? 'var(--font-base)' : 'var(--font-sm)', marginBottom: 'var(--spacing-6)', paddingBottom: 'var(--spacing-4)', borderBottom: '1px solid var(--color-border)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Users size={14} /> Posted by <strong>{selectedThread.author}</strong></span>
              <span>•</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><BookOpen size={14} /> {selectedThread.major}</span>
              <span>•</span>
              <span>{selectedThread.time}</span>
            </div>

            <div style={{ fontSize: largeText ? 'var(--font-lg)' : 'var(--font-base)', lineHeight: '1.6', color: 'var(--color-text)', whiteSpace: 'pre-wrap', marginBottom: 'var(--spacing-8)' }}>
              {selectedThread.content || "No content provided."}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--spacing-3)' }}>
              {user && user.id === selectedThread.author_id && (
                <button 
                  className="btn btn-outline" 
                  onClick={() => {
                    setEditingThreadId(selectedThread.id);
                    setNewTitle(selectedThread.title);
                    setNewContent(selectedThread.content);
                    setNewMajor(selectedThread.major);
                    setSelectedThread(null);
                    setShowModal(true);
                  }}
                >
                  Edit Thread
                </button>
              )}
              <button className="btn btn-primary" onClick={() => setSelectedThread(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
