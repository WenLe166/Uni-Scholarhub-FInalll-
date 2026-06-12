import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, ShieldCheck, FileText, ShoppingCart, Check, Clock, Download, Minus, Plus } from 'lucide-react';
import { getMaterialById, getReviews, submitReview } from '../api';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [added, setAdded] = useState(false);
  const [product, setProduct] = useState(null);
  const [user, setUser] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const [isOwned, setIsOwned] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem('ecoscholar_user');
    if (storedUser) setUser(JSON.parse(storedUser));
    
    getMaterialById(id).then(data => {
      setProduct(data);
    });

    fetchReviews();
  }, [id]);

  const fetchReviews = async () => {
    const data = await getReviews(id);
    setReviews(data);
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/auth');
      return;
    }
    setIsSubmittingReview(true);
    try {
      await submitReview(id, user.id, newRating, newComment);
      setNewRating(5);
      setNewComment('');
      fetchReviews(); // Refresh list
    } catch (error) {
      console.error(error);
      alert(`Failed to submit review. Error: ${error.message || error.details || JSON.stringify(error)}`);
    } finally {
      setIsSubmittingReview(false);
    }
  };

  if (!product) {
    return <div className="container" style={{ padding: 'var(--spacing-10) var(--spacing-4)' }}>Loading or Product not found...</div>;
  }

  const handleAddToCart = () => {
    if (!user) {
      navigate('/auth');
      return;
    }
    const cart = JSON.parse(localStorage.getItem('ecoscholar_cart') || '[]');
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      existingItem.quantity = (existingItem.quantity || 1) + 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    localStorage.setItem('ecoscholar_cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('cart_updated'));
    
    setAdded(true);
    setTimeout(() => setAdded(false), 3000);
  };

  return (
    <div className="container" style={{ padding: 'var(--spacing-10) var(--spacing-4)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'var(--spacing-10)' }}>
        
        {/* Document Preview Snippet or Cover Image */}
        <div style={{ position: 'relative', width: '100%', height: '500px' }}>
          {product.cover_image_url ? (
            <img 
              src={product.cover_image_url} 
              alt={product.title} 
              className="glass-panel"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                borderRadius: 'var(--border-radius-lg)',
                backgroundColor: 'var(--color-surface)'
              }}
            />
          ) : (
            <div className="glass-panel" style={{ 
              height: '100%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              backgroundColor: 'var(--color-surface)',
              backgroundImage: 'repeating-linear-gradient(45deg, var(--color-border) 25%, transparent 25%, transparent 75%, var(--color-border) 75%, var(--color-border)), repeating-linear-gradient(45deg, var(--color-border) 25%, var(--color-surface) 25%, var(--color-surface) 75%, var(--color-border) 75%, var(--color-border))',
              backgroundPosition: '0 0, 10px 10px',
              backgroundSize: '20px 20px',
              position: 'relative',
              overflow: 'hidden',
              borderRadius: 'var(--border-radius-lg)'
            }}>
              <div style={{ 
                position: 'absolute', 
                transform: 'rotate(-45deg)', 
                fontSize: 'var(--font-3xl)', 
                color: 'rgba(128,128,128,0.2)', 
                fontWeight: '900',
                pointerEvents: 'none',
                whiteSpace: 'nowrap'
              }}>
                Uni-Scholarhub Preview
              </div>
              <FileText size={64} color="var(--color-text-muted)" />
            </div>
          )}
        </div>

        {/* Product Info */}
        <div>
          <h1 style={{ marginBottom: 'var(--spacing-2)' }}>{product.title}</h1>
          <p style={{ color: 'var(--color-primary)', fontWeight: '600', marginBottom: 'var(--spacing-4)' }}>{product.university}</p>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-4)', marginBottom: 'var(--spacing-6)', flexWrap: 'wrap' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#f59e0b', fontWeight: '600' }}>
              <Star fill="#f59e0b" size={18} /> {product.rating > 0 ? `${product.rating} (${product.downloads} downloads)` : 'New'}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--color-success)' }}>
              <ShieldCheck size={18} /> Verified Quality
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--color-text-muted)' }}>
              <Clock size={18} /> {product.datePublished}
            </span>
          </div>

          <div style={{ fontSize: 'var(--font-3xl)', fontWeight: '800', marginBottom: 'var(--spacing-6)' }}>
            RM {Number(product.price).toFixed(2)}
          </div>

          <div className="card" style={{ marginBottom: 'var(--spacing-8)', padding: 'var(--spacing-4)' }}>
            {isOwned ? (
              <button 
                className="btn" 
                style={{ width: '100%', marginBottom: 'var(--spacing-4)', padding: 'var(--spacing-4)', fontSize: 'var(--font-lg)', backgroundColor: 'var(--color-success)', color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}
                onClick={() => navigate('/library')}
              >
                <Check size={24} /> Owned - View in Library
              </button>
            ) : (
              <button 
                className="btn btn-primary" 
                style={{ width: '100%', marginBottom: 'var(--spacing-4)', padding: 'var(--spacing-4)', fontSize: 'var(--font-lg)', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}
                onClick={handleAddToCart}
                disabled={added}
              >
                {added ? <Check size={24} /> : <ShoppingCart size={24} />}
                {added ? 'Added to Cart!' : 'Add to Cart'}
              </button>
            )}
            <h3 style={{ fontSize: 'var(--font-lg)', marginBottom: 'var(--spacing-2)' }}>Material Details</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)', color: 'var(--color-text-muted)' }}>
              <li><strong>Author:</strong> {product.author}</li>
              <li><strong>Pages:</strong> {product.pages}</li>
              <li><strong>File Size:</strong> {product.size}</li>
              <li><strong>Subject:</strong> {product.subject}</li>
            </ul>
          </div>

          <div style={{ marginBottom: 'var(--spacing-8)' }}>
            <h3>Description</h3>
            <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>{product.description}</p>
          </div>

          <div style={{ display: 'flex', gap: 'var(--spacing-4)' }}>
            {Number(product.price) === 0 ? (
              <button 
                className="btn btn-success" 
                style={{ flex: 1, padding: 'var(--spacing-4)', fontSize: 'var(--font-lg)', backgroundColor: 'var(--color-success)', color: 'white' }}
                onClick={() => {
                  if (!user) {
                    navigate('/auth');
                    return;
                  }
                  window.open(product.file_url, '_blank');
                }}
              >
                <Download size={20} style={{ marginRight: '8px' }} /> Download for Free
              </button>
            ) : (
              <>
                <button 
                  className={`btn ${added ? 'btn-outline' : 'btn-primary'}`} 
                  style={{ flex: 1, padding: 'var(--spacing-4)', fontSize: 'var(--font-lg)' }}
                  onClick={handleAddToCart}
                >
                  {added ? <><Check size={20} /> Added to Cart</> : <><ShoppingCart size={20} /> Add to Cart</>}
                </button>
                <button 
                  className="btn btn-outline" 
                  style={{ padding: 'var(--spacing-4)' }}
                  onClick={() => {
                    handleAddToCart();
                    navigate('/checkout');
                  }}
                >
                  Buy Now
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Reviews & Ratings Section */}
      <div style={{ marginTop: 'var(--spacing-10)' }}>
        <h2 style={{ marginBottom: 'var(--spacing-6)', fontSize: 'var(--font-2xl)' }}>Student Reviews</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--spacing-8)' }}>
          
          {/* Reviews List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
            {reviews.length === 0 ? (
              <div className="card" style={{ padding: 'var(--spacing-6)', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                No reviews yet. Be the first to rate this material!
              </div>
            ) : (
              reviews.map(review => (
                <div key={review.id} className="card" style={{ padding: 'var(--spacing-4)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-2)' }}>
                    <strong style={{ color: 'var(--color-primary)' }}>{review.author}</strong>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '2px', color: '#f59e0b' }}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={14} fill={i < review.rating ? '#f59e0b' : 'transparent'} color="#f59e0b" />
                      ))}
                    </span>
                  </div>
                  <p style={{ color: 'var(--color-text)', marginBottom: 'var(--spacing-2)', lineHeight: '1.5' }}>{review.comment}</p>
                  <div style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-muted)' }}>{review.date}</div>
                </div>
              ))
            )}
          </div>

          {/* Add Review Form */}
          <div className="glass-panel" style={{ padding: 'var(--spacing-6)', height: 'fit-content' }}>
            <h3 style={{ marginBottom: 'var(--spacing-4)' }}>Write a Review</h3>
            {user ? (
              <form onSubmit={handleSubmitReview}>
                <div className="form-group" style={{ marginBottom: 'var(--spacing-4)' }}>
                  <label className="form-label" style={{ display: 'block', marginBottom: 'var(--spacing-2)' }}>Your Rating</label>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    {[1, 2, 3, 4, 5].map(star => (
                      <Star 
                        key={star}
                        size={28}
                        cursor="pointer"
                        fill={star <= newRating ? '#f59e0b' : 'transparent'}
                        color="#f59e0b"
                        onClick={() => setNewRating(star)}
                        style={{ transition: 'transform 0.1s' }}
                        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
                        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                      />
                    ))}
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Your Comment</label>
                  <textarea 
                    className="form-input" 
                    rows="4" 
                    required 
                    placeholder="Did this material help you study?"
                    value={newComment}
                    onChange={e => setNewComment(e.target.value)}
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  className="btn btn-primary" 
                  style={{ width: '100%', marginTop: 'var(--spacing-4)' }}
                  disabled={isSubmittingReview}
                >
                  {isSubmittingReview ? 'Submitting...' : 'Submit Review'}
                </button>
              </form>
            ) : (
              <div style={{ textAlign: 'center', padding: 'var(--spacing-4)' }}>
                <p style={{ marginBottom: 'var(--spacing-4)', color: 'var(--color-text-muted)' }}>You must be logged in to leave a review.</p>
                <button className="btn btn-primary" onClick={() => navigate('/auth')}>Sign In</button>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
