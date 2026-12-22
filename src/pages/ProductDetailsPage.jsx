import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ShoppingCart,
  Heart,
  Star,
  CheckCircle2,
  XCircle,
  Plus,
  Minus,
  Zap,
  MessageCircle,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';
import { PRODUCTS, formatPKR } from '../data/products';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, wishlist, notify } = useStore();

  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
  const galleryList = product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedImage = galleryList[selectedIndex] || product.image;
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setSelectedIndex(0);
    setQty(1);
    setLocalReviews(product.reviews || []);
  }, [id]);
  const [localReviews, setLocalReviews] = useState(product.reviews || []);
  const [reviewName, setReviewName] = useState('');
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);

  const isWished = wishlist.includes(product.id);
  const related = PRODUCTS.filter((p) => p.categoryId === product.categoryId && p.id !== product.id).slice(0, 4);

  const handleBuyNow = () => {
    addToCart(product, qty);
    navigate('/checkout');
  };

  const handleWhatsAppOrder = () => {
    const msg = encodeURIComponent(
      `Assalam-o-Alaikum Al_syed Electronics, I want to order: ${product.name} (SKU: ${product.sku}) x${qty} - ${formatPKR(product.price * qty)}`
    );
    window.open(`https://wa.me/923004567890?text=${msg}`, '_blank');
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewText.trim()) {
      notify('Please enter your name and review comment.', 'error');
      return;
    }
    setLocalReviews((prev) => [
      {
        author: reviewName.trim(),
        rating: reviewRating,
        date: new Date().toISOString().split('T')[0],
        comment: reviewText.trim(),
      },
      ...prev,
    ]);
    setReviewName('');
    setReviewText('');
    notify('Thank you! Your review has been posted.', 'success');
  };

  return (
    <div className="container" style={{ paddingTop: '28px' }}>
      {/* Breadcrumb */}
      <nav
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          fontSize: '0.84rem',
          color: 'var(--on-surface-variant)',
          marginBottom: '20px',
          flexWrap: 'wrap',
        }}
      >
        <Link to="/">Home</Link>
        <ChevronRight size={14} />
        <Link to={`/shop?category=${product.categoryId}`}>{product.category}</Link>
        <ChevronRight size={14} />
        <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{product.name}</span>
      </nav>

      {/* Main Product Showcase */}
      <div
        style={{
          background: 'var(--surface-lowest)',
          border: '1px solid var(--outline-variant)',
          borderRadius: 'var(--radius-lg)',
          padding: '28px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '32px',
        }}
      >
        {/* Gallery */}
        <div>
          <div
            style={{
              position: 'relative',
              background: 'var(--surface-low)',
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
              border: '1px solid var(--outline-variant)',
              aspectRatio: '4 / 3',
            }}
          >
            <img
              src={selectedImage}
              alt={`${product.name} — view ${selectedIndex + 1}`}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />

            {galleryList.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() =>
                    setSelectedIndex((prev) => (prev - 1 + galleryList.length) % galleryList.length)
                  }
                  style={{
                    position: 'absolute',
                    left: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '38px',
                    height: '38px',
                    borderRadius: 'var(--radius-full)',
                    background: 'rgba(255, 255, 255, 0.92)',
                    color: 'var(--primary)',
                    border: '1px solid var(--outline-variant)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: 'var(--shadow-sm)',
                  }}
                >
                  <ChevronLeft size={18} />
                </button>

                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() => setSelectedIndex((prev) => (prev + 1) % galleryList.length)}
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '38px',
                    height: '38px',
                    borderRadius: 'var(--radius-full)',
                    background: 'rgba(255, 255, 255, 0.92)',
                    color: 'var(--primary)',
                    border: '1px solid var(--outline-variant)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: 'var(--shadow-sm)',
                  }}
                >
                  <ChevronRight size={18} />
                </button>

                <span
                  className="mono"
                  style={{
                    position: 'absolute',
                    bottom: '12px',
                    right: '12px',
                    background: 'rgba(0, 15, 42, 0.78)',
                    color: '#FFFFFF',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    padding: '4px 10px',
                    borderRadius: 'var(--radius-full)',
                  }}
                >
                  {selectedIndex + 1} / {galleryList.length}
                </span>
              </>
            )}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5, 1fr)',
              gap: '10px',
              marginTop: '12px',
            }}
          >
            {galleryList.map((imgUrl, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                style={{
                  aspectRatio: '4 / 3',
                  borderRadius: 'var(--radius-default)',
                  overflow: 'hidden',
                  border:
                    selectedIndex === idx
                      ? '2.5px solid var(--secondary)'
                      : '1px solid var(--outline-variant)',
                  opacity: selectedIndex === idx ? 1 : 0.75,
                  transition: 'all var(--ease-state)',
                }}
              >
                <img src={imgUrl} alt={`${product.name} thumbnail ${idx + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </button>
            ))}
          </div>
        </div>

        {/* Info & Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <span className="badge badge-blue">{product.brand}</span>
            <span className="mono" style={{ fontSize: '0.8rem', color: 'var(--outline)' }}>
              SKU: {product.sku}
            </span>
            {product.inStock ? (
              <span className="badge badge-success">
                <CheckCircle2 size={12} /> In Stock ({product.stockCount} available)
              </span>
            ) : (
              <span className="badge badge-error">
                <XCircle size={12} /> Out of Stock
              </span>
            )}
          </div>

          <h1 style={{ fontSize: '1.85rem' }}>{product.name}</h1>

          <div className="product-rating">
            <Star size={16} fill="#F59E0B" color="#F59E0B" />
            <strong>{product.rating}</strong>
            <span>({localReviews.length || product.reviewsCount} customer reviews)</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', padding: '8px 0' }}>
            <span className="price-current" style={{ fontSize: '1.75rem' }}>
              {formatPKR(product.price)}
            </span>
            {product.oldPrice > product.price && (
              <span className="price-old" style={{ fontSize: '1.05rem' }}>
                {formatPKR(product.oldPrice)}
              </span>
            )}
            {product.discount > 0 && (
              <span className="badge badge-error">Save {product.discount}%</span>
            )}
          </div>

          <p style={{ color: 'var(--on-surface-variant)', lineHeight: 1.65 }}>
            {product.shortDesc}
          </p>

          {/* Quantity + Buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', paddingTop: '6px' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                border: '1px solid var(--outline-variant)',
                borderRadius: 'var(--radius-default)',
                background: 'var(--surface-low)',
              }}
            >
              <button
                type="button"
                style={{ padding: '10px 14px' }}
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                <Minus size={15} />
              </button>
              <span className="mono" style={{ padding: '0 14px', fontWeight: 700 }}>{qty}</span>
              <button
                type="button"
                style={{ padding: '10px 14px' }}
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
              >
                <Plus size={15} />
              </button>
            </div>

            <button
              type="button"
              className="btn btn-primary"
              disabled={!product.inStock}
              onClick={() => addToCart(product, qty)}
            >
              <ShoppingCart size={17} /> Add to Cart
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              disabled={!product.inStock}
              onClick={handleBuyNow}
            >
              <Zap size={17} /> Buy Now
            </button>

            <button
              type="button"
              className="btn btn-outline"
              onClick={() => toggleWishlist(product)}
              title="Toggle Wishlist"
            >
              <Heart size={17} fill={isWished ? '#BA1A1A' : 'none'} color={isWished ? '#BA1A1A' : 'currentColor'} />
            </button>
          </div>

          <button
            type="button"
            className="btn btn-whatsapp"
            style={{ alignSelf: 'flex-start', marginTop: '4px' }}
            onClick={handleWhatsAppOrder}
          >
            <MessageCircle size={17} /> Order on WhatsApp
          </button>

          {/* Specifications */}
          <div style={{ marginTop: '14px', paddingTop: '18px', borderTop: '1px solid var(--surface-low)' }}>
            <h3 style={{ fontSize: '1.05rem', marginBottom: '12px' }}>Technical Specifications</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
              <tbody>
                {Object.entries(product.specs).map(([k, v]) => (
                  <tr key={k} style={{ borderBottom: '1px solid var(--surface-low)' }}>
                    <td style={{ padding: '8px 4px', color: 'var(--on-surface-variant)', fontWeight: 600, width: '40%' }}>
                      {k}
                    </td>
                    <td className="mono" style={{ padding: '8px 4px', color: 'var(--primary)' }}>
                      {v}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Customer Reviews */}
      <section
        style={{
          marginTop: '32px',
          background: 'var(--surface-lowest)',
          border: '1px solid var(--outline-variant)',
          borderRadius: 'var(--radius-lg)',
          padding: '28px',
        }}
      >
        <h2 style={{ fontSize: '1.35rem', marginBottom: '18px' }}>Customer Reviews</h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '28px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {localReviews.length > 0 ? (
              localReviews.map((r, i) => (
                <div
                  key={i}
                  style={{
                    padding: '14px',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--surface-low)',
                    border: '1px solid var(--surface-container)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <strong>{r.author}</strong>
                    <span style={{ fontSize: '0.78rem', color: 'var(--outline)' }}>{r.date}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '2px', marginBottom: '6px' }}>
                    {Array.from({ length: r.rating }).map((_, idx) => (
                      <Star key={idx} size={13} fill="#F59E0B" color="#F59E0B" />
                    ))}
                  </div>
                  <p style={{ fontSize: '0.88rem', color: 'var(--on-surface-variant)' }}>{r.comment}</p>
                </div>
              ))
            ) : (
              <p style={{ color: 'var(--on-surface-variant)' }}>
                No reviews yet. Be the first to review this appliance!
              </p>
            )}
          </div>

          <form onSubmit={handleReviewSubmit}>
            <h4 style={{ marginBottom: '12px' }}>Write a Review</h4>
            <div className="form-group">
              <label className="form-label">Your Name</label>
              <input
                type="text"
                className="form-control"
                value={reviewName}
                onChange={(e) => setReviewName(e.target.value)}
                placeholder="e.g. Ahmed Raza"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Rating</label>
              <select
                className="form-control"
                value={reviewRating}
                onChange={(e) => setReviewRating(Number(e.target.value))}
              >
                <option value={5}>5 Stars — Excellent</option>
                <option value={4}>4 Stars — Good</option>
                <option value={3}>3 Stars — Average</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Your Review</label>
              <textarea
                rows={3}
                className="form-control"
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Share your experience with this appliance..."
              />
            </div>
            <button type="submit" className="btn btn-primary btn-sm">
              Submit Review
            </button>
          </form>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section style={{ marginTop: '42px' }}>
          <h2 style={{ fontSize: '1.45rem', marginBottom: '18px' }}>Related Appliances</h2>
          <div className="products-grid">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
