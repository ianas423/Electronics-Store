import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Eye, ShoppingCart, Star, CheckCircle2, XCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPKR } from '../data/products';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, wishlist, setQuickViewProduct } = useStore();
  const navigate = useNavigate();
  const isWished = wishlist.includes(product.id);

  return (
    <article className="product-card">
      <div className="product-img-box">
        <img
          src={product.image}
          alt={product.name}
          onClick={() => navigate(`/product/${product.id}`)}
          style={{ cursor: 'pointer' }}
        />

        {product.discount > 0 && (
          <span className="product-discount-tag">-{product.discount}% OFF</span>
        )}

        <div className="product-card-actions-overlay">
          <button
            type="button"
            className={`overlay-icon-btn ${isWished ? 'wish-active' : ''}`}
            title={isWished ? 'Remove from Wishlist' : 'Add to Wishlist'}
            aria-label="Toggle Wishlist"
            onClick={() => toggleWishlist(product)}
          >
            <Heart size={16} fill={isWished ? 'currentColor' : 'none'} />
          </button>

          <button
            type="button"
            className="overlay-icon-btn"
            title="Quick View"
            aria-label="Quick View"
            onClick={() => setQuickViewProduct(product)}
          >
            <Eye size={16} />
          </button>
        </div>
      </div>

      <div className="product-card-body">
        <div className="product-brand-row">
          <span className="product-brand">{product.brand}</span>
          {product.inStock ? (
            <span className="badge badge-success">
              <CheckCircle2 size={12} /> In Stock
            </span>
          ) : (
            <span className="badge badge-error">
              <XCircle size={12} /> Out of Stock
            </span>
          )}
        </div>

        <h3
          className="product-title"
          onClick={() => navigate(`/product/${product.id}`)}
        >
          {product.name}
        </h3>

        <div className="product-rating">
          <Star size={14} fill="#F59E0B" color="#F59E0B" />
          <strong>{product.rating}</strong>
          <span>({product.reviewsCount} reviews)</span>
        </div>

        <div className="product-price-row">
          <span className="price-current">{formatPKR(product.price)}</span>
          {product.oldPrice > product.price && (
            <span className="price-old">{formatPKR(product.oldPrice)}</span>
          )}
        </div>

        <button
          type="button"
          className={`btn ${product.inStock ? 'btn-primary' : 'btn-outline'} btn-sm btn-block`}
          style={{ marginTop: '8px' }}
          disabled={!product.inStock}
          onClick={() => addToCart(product, 1)}
        >
          <ShoppingCart size={15} />
          <span>{product.inStock ? 'Add to Cart' : 'Out of Stock'}</span>
        </button>
      </div>
    </article>
  );
}
