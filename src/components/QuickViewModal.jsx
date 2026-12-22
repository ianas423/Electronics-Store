import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, ShoppingCart, Star, ArrowRight, Plus, Minus } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPKR } from '../data/products';

export default function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, addToCart } = useStore();
  const [qty, setQty] = useState(1);
  const navigate = useNavigate();

  if (!quickViewProduct) return null;

  const p = quickViewProduct;

  const close = () => {
    setQty(1);
    setQuickViewProduct(null);
  };

  return (
    <div className="modal-backdrop" onClick={close} role="dialog" aria-modal="true">
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px 22px',
            borderBottom: '1px solid var(--outline-variant)',
          }}
        >
          <span className="badge badge-blue">{p.category}</span>
          <button type="button" onClick={close} aria-label="Close modal" style={{ padding: '4px' }}>
            <X size={20} />
          </button>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '24px',
            padding: '24px',
          }}
        >
          <div
            style={{
              background: 'var(--surface-low)',
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
              border: '1px solid var(--outline-variant)',
            }}
          >
            <img src={p.image} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--secondary)' }}>
              {p.brand} &bull; <span className="mono">{p.sku}</span>
            </div>
            <h2 style={{ fontSize: '1.45rem' }}>{p.name}</h2>

            <div className="product-rating">
              <Star size={15} fill="#F59E0B" color="#F59E0B" />
              <strong>{p.rating}</strong>
              <span>({p.reviewsCount} verified reviews)</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
              <span className="price-current" style={{ fontSize: '1.4rem' }}>{formatPKR(p.price)}</span>
              {p.oldPrice > p.price && <span className="price-old">{formatPKR(p.oldPrice)}</span>}
              {p.discount > 0 && <span className="badge badge-error">-{p.discount}%</span>}
            </div>

            <p style={{ fontSize: '0.9rem', color: 'var(--on-surface-variant)' }}>{p.shortDesc}</p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '6px' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  border: '1px solid var(--outline-variant)',
                  borderRadius: 'var(--radius-default)',
                }}
              >
                <button
                  type="button"
                  style={{ padding: '8px 12px' }}
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                >
                  <Minus size={14} />
                </button>
                <span className="mono" style={{ padding: '0 10px', fontWeight: 700 }}>{qty}</span>
                <button
                  type="button"
                  style={{ padding: '8px 12px' }}
                  onClick={() => setQty((q) => q + 1)}
                >
                  <Plus size={14} />
                </button>
              </div>

              <button
                type="button"
                className="btn btn-primary"
                style={{ flex: 1 }}
                disabled={!p.inStock}
                onClick={() => {
                  addToCart(p, qty);
                  close();
                }}
              >
                <ShoppingCart size={16} /> Add to Cart
              </button>
            </div>

            <button
              type="button"
              className="btn btn-outline"
              onClick={() => {
                close();
                navigate(`/product/${p.id}`);
              }}
            >
              View Full Product Details <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
