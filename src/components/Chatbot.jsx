import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import { getMaterials } from '../api';
import { teamMembers } from '../data/teamData';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, role: 'bot', text: 'Hi there! I am the Uni-Scholarhub AI Assistant. How can I help you with your studies today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { id: Date.now(), role: 'user', text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Mock AI Response Logic
    setTimeout(async () => {
      let botResponse = "I'm not sure about that. Try asking for 'notes' or 'support team'.";
      const lowerInput = userMsg.text.toLowerCase();

      if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
        botResponse = "Hello! Looking for any specific study materials today?";
      } else if (lowerInput.includes('buy') || lowerInput.includes('marketplace')) {
        botResponse = "You can buy academic materials in our Marketplace. Just search for what you need and add it to your cart!";
      } else if (lowerInput.includes('sell') || lowerInput.includes('upload')) {
        botResponse = "To sell your notes, go to the Creator Studio and upload your documents. You can set your own price or offer them for free!";
      } else if (lowerInput.includes('free')) {
        botResponse = "Yes! If a note is priced at RM 0.00, you can download it instantly for free without checking out.";
      } else if (lowerInput.includes('note') || lowerInput.includes('reveal')) {
        const materials = await getMaterials();
        if (materials.length > 0) {
          botResponse = (
            <div>
              <p style={{ marginBottom: '8px' }}>Here are some recent notes from the Marketplace:</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {materials.slice(0, 3).map(m => (
                  <Link to={`/product/${m.id}`} key={m.id} onClick={() => setIsOpen(false)} style={{ display: 'block', padding: '8px', backgroundColor: 'var(--color-bg)', border: '1px solid var(--color-border)', borderRadius: '4px', textDecoration: 'none', color: 'inherit' }}>
                    <strong style={{ fontSize: '13px' }}>{m.title}</strong>
                    <div style={{ color: 'var(--color-primary)', fontSize: '12px', fontWeight: 'bold', marginTop: '2px' }}>RM {Number(m.price).toFixed(2)}</div>
                  </Link>
                ))}
              </div>
              <Link to="/marketplace" onClick={() => setIsOpen(false)} style={{ display: 'inline-block', marginTop: '8px', color: 'var(--color-primary)', fontSize: '13px', fontWeight: 'bold', textDecoration: 'none' }}>View all notes &rarr;</Link>
            </div>
          );
        } else {
           botResponse = "There are currently no notes available in the Marketplace.";
        }
      } else if (lowerInput.includes('contact') || lowerInput.includes('support') || lowerInput.includes('team')) {
         botResponse = (
           <div>
             <p style={{ marginBottom: '8px' }}>Here is the contact info for our support team:</p>
             <ul style={{ paddingLeft: '16px', margin: 0, fontSize: '13px' }}>
               {teamMembers.map(m => (
                 <li key={m.slug} style={{ marginBottom: '8px' }}>
                   <strong>{m.name}</strong><br/>
                   <a href={`https://wa.me/6${m.phone}`} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-success)', textDecoration: 'none', fontWeight: 'bold' }}>
                     WhatsApp: {m.phone}
                   </a>
                 </li>
               ))}
             </ul>
           </div>
         );
      }

      setMessages((prev) => [...prev, { id: Date.now() + 1, role: 'bot', text: botResponse }]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="btn btn-primary"
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          display: isOpen ? 'none' : 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: 'var(--shadow-lg)',
          zIndex: 1000,
          padding: 0
        }}
      >
        <MessageCircle size={28} />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div 
          className="card glass-panel"
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            width: '350px',
            height: '500px',
            display: 'flex',
            flexDirection: 'column',
            boxShadow: 'var(--shadow-xl)',
            zIndex: 1000,
            overflow: 'hidden',
            border: '1px solid var(--color-border)',
            backgroundColor: 'var(--color-bg)'
          }}
        >
          {/* Chat Header */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: 'var(--spacing-4)',
            backgroundColor: 'var(--color-primary)',
            color: 'white'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)' }}>
              <Bot size={24} />
              <h3 style={{ margin: 0, fontSize: 'var(--font-base)' }}>Uni-Scholarhub AI</h3>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', display: 'flex', padding: 0 }}
            >
              <X size={20} />
            </button>
          </div>

          {/* Chat Messages */}
          <div style={{
            flex: 1,
            padding: 'var(--spacing-4)',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--spacing-4)',
            backgroundColor: 'var(--color-surface)'
          }}>
            {messages.map((msg) => (
              <div key={msg.id} style={{
                display: 'flex',
                gap: 'var(--spacing-2)',
                alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                flexDirection: msg.role === 'user' ? 'row-reverse' : 'row',
                maxWidth: '85%'
              }}>
                <div style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  backgroundColor: msg.role === 'user' ? 'var(--color-primary)' : 'var(--color-success)',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                </div>
                <div style={{
                  backgroundColor: msg.role === 'user' ? 'var(--color-primary)' : 'var(--color-bg)',
                  color: msg.role === 'user' ? 'white' : 'var(--color-text)',
                  padding: 'var(--spacing-3)',
                  borderRadius: 'var(--border-radius-lg)',
                  borderTopRightRadius: msg.role === 'user' ? 0 : 'var(--border-radius-lg)',
                  borderTopLeftRadius: msg.role === 'bot' ? 0 : 'var(--border-radius-lg)',
                  fontSize: 'var(--font-sm)',
                  lineHeight: '1.4',
                  boxShadow: 'var(--shadow-sm)',
                  border: msg.role === 'bot' ? '1px solid var(--color-border)' : 'none'
                }}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div style={{ display: 'flex', gap: 'var(--spacing-2)', alignSelf: 'flex-start', maxWidth: '85%' }}>
                 <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'var(--color-success)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Bot size={16} />
                </div>
                <div style={{ backgroundColor: 'var(--color-bg)', padding: 'var(--spacing-3)', borderRadius: 'var(--border-radius-lg)', borderTopLeftRadius: 0, border: '1px solid var(--color-border)' }}>
                  <span className="typing-dot" style={{ display: 'inline-block', width: '4px', height: '4px', borderRadius: '50%', backgroundColor: 'var(--color-text-muted)', margin: '0 2px', animation: 'bounce 1.4s infinite ease-in-out both' }}></span>
                  <span className="typing-dot" style={{ display: 'inline-block', width: '4px', height: '4px', borderRadius: '50%', backgroundColor: 'var(--color-text-muted)', margin: '0 2px', animation: 'bounce 1.4s infinite ease-in-out both', animationDelay: '0.2s' }}></span>
                  <span className="typing-dot" style={{ display: 'inline-block', width: '4px', height: '4px', borderRadius: '50%', backgroundColor: 'var(--color-text-muted)', margin: '0 2px', animation: 'bounce 1.4s infinite ease-in-out both', animationDelay: '0.4s' }}></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input */}
          <form onSubmit={handleSend} style={{
            display: 'flex',
            padding: 'var(--spacing-3)',
            backgroundColor: 'var(--color-bg)',
            borderTop: '1px solid var(--color-border)',
            gap: 'var(--spacing-2)'
          }}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything..."
              className="form-input"
              style={{ flex: 1, padding: 'var(--spacing-2) var(--spacing-3)', borderRadius: '20px' }}
            />
            <button 
              type="submit" 
              className="btn btn-primary"
              style={{ width: '40px', height: '40px', borderRadius: '50%', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              disabled={!input.trim()}
            >
              <Send size={18} style={{ marginLeft: '-2px' }} />
            </button>
          </form>
        </div>
      )}
      
      {/* Keyframes for typing animation */}
      <style>{`
        @keyframes bounce {
          0%, 80%, 100% { transform: scale(0); }
          40% { transform: scale(1); }
        }
      `}</style>
    </>
  );
}
