import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function WishlistPage() {
  const { wishlistProducts } = useStore();

  return (
    <div className="container" style={{ paddingTop: '32px' }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.85rem' }}>My Wishlist ({wishlistProducts.length})</h1>
        <p style={{ color: 'var(--on-surface-variant)' }}>
          Saved appliances you want to compare or buy later
        </p>
      </div>

      {wishlistProducts.length > 0 ? (
        <div className="products-grid">
          {wishlistProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div
          style={{
            background: 'var(--surface-lowest)',
            border: '1px solid var(--outline-variant)',
            borderRadius: 'var(--radius-lg)',
            padding: '52px 24px',
            textAlign: 'center',
            maxWidth: '540px',
            margin: '0 auto',
          }}
        >
          <Heart size={42} color="var(--secondary)" style={{ margin: '0 auto 12px' }} />
          <h3 style={{ marginBottom: '8px' }}>No saved items yet</h3>
          <p style={{ color: 'var(--on-surface-variant)', marginBottom: '18px' }}>
            Click the heart icon on any product card to save it to your wishlist.
          </p>
          <Link to="/shop" className="btn btn-primary">
            Explore Products <ArrowRight size={16} />
          </Link>
        </div>
      )}
    </div>
  );
}
