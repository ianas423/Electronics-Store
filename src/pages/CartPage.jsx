import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPKR } from '../data/products';

export default function CartPage() {
  const { cart, cartSubtotal, updateCartQty, removeFromCart } = useStore();
  const navigate = useNavigate();

  const shipping = cartSubtotal >= 15000 || cartSubtotal === 0 ? 0 : 250;
  const total = cartSubtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="container" style={{ paddingTop: '48px' }}>
        <div
          style={{
            background: 'var(--surface-lowest)',
            border: '1px solid var(--outline-variant)',
            borderRadius: 'var(--radius-lg)',
            padding: '56px 24px',
            textAlign: 'center',
            maxWidth: '560px',
            margin: '0 auto',
          }}
        >
          <ShoppingBag size={46} color="var(--secondary)" style={{ margin: '0 auto 14px' }} />
          <h1 style={{ fontSize: '1.6rem', marginBottom: '8px' }}>Your Shopping Cart is Empty</h1>
          <p style={{ color: 'var(--on-surface-variant)', marginBottom: '22px' }}>
            Explore our collection of electric kettles, tandoors, microwave ovens, and hair dryers.
          </p>
          <Link to="/shop" className="btn btn-primary">
            Continue Shopping <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '32px' }}>
      <h1 style={{ fontSize: '1.85rem', marginBottom: '22px' }}>Shopping Cart ({cart.length} items)</h1>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px',
          alignItems: 'start',
        }}
      >
        {/* Cart Items */}
        <div style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {cart.map((item) => (
            <div
              key={item.id}
              style={{
                background: 'var(--surface-lowest)',
                border: '1px solid var(--outline-variant)',
                borderRadius: 'var(--radius-md)',
                padding: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                flexWrap: 'wrap',
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                style={{
                  width: '84px',
                  height: '68px',
                  objectFit: 'cover',
                  borderRadius: 'var(--radius-default)',
                  border: '1px solid var(--surface-container)',
                }}
              />

              <div style={{ flex: 1, minWidth: '180px' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--secondary)' }}>
                  {item.brand}
                </div>
                <Link to={`/product/${item.id}`} style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--primary)' }}>
                  {item.name}
                </Link>
                <div className="mono" style={{ fontSize: '0.86rem', color: 'var(--on-surface-variant)', marginTop: '2px' }}>
                  {formatPKR(item.price)} each
                </div>
              </div>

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
                  style={{ padding: '7px 11px' }}
                  onClick={() => updateCartQty(item.id, -1)}
                  aria-label="Decrease quantity"
                >
                  <Minus size={14} />
                </button>
                <span className="mono" style={{ padding: '0 10px', fontWeight: 700 }}>{item.qty}</span>
                <button
                  type="button"
                  style={{ padding: '7px 11px' }}
                  onClick={() => updateCartQty(item.id, 1)}
                  aria-label="Increase quantity"
                >
                  <Plus size={14} />
                </button>
              </div>

              <div className="mono" style={{ fontWeight: 700, minWidth: '105px', textAlign: 'right' }}>
                {formatPKR(item.price * item.qty)}
              </div>

              <button
                type="button"
                onClick={() => removeFromCart(item.id)}
                style={{ color: 'var(--error)', padding: '6px' }}
                title="Remove item"
                aria-label="Remove item"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}

          <div>
            <Link to="/shop" className="btn btn-outline btn-sm">
              &larr; Continue Shopping
            </Link>
          </div>
        </div>

        {/* Summary */}
        <aside
          style={{
            background: 'var(--surface-lowest)',
            border: '1px solid var(--outline-variant)',
            borderRadius: 'var(--radius-md)',
            padding: '22px',
          }}
        >
          <h3 style={{ fontSize: '1.15rem', marginBottom: '16px' }}>Order Summary</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.92rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--on-surface-variant)' }}>Subtotal</span>
              <strong className="mono">{formatPKR(cartSubtotal)}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--on-surface-variant)' }}>Delivery Charges</span>
              <strong className="mono" style={{ color: shipping === 0 ? 'var(--success)' : 'inherit' }}>
                {shipping === 0 ? 'FREE' : formatPKR(shipping)}
              </strong>
            </div>
            <div
              style={{
                borderTop: '1px solid var(--outline-variant)',
                paddingTop: '12px',
                marginTop: '6px',
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '1.12rem',
              }}
            >
              <strong>Total</strong>
              <strong className="mono" style={{ color: 'var(--secondary)' }}>{formatPKR(total)}</strong>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-primary btn-block"
            style={{ marginTop: '18px' }}
            onClick={() => navigate('/checkout')}
          >
            Proceed to Checkout <ArrowRight size={16} />
          </button>
        </aside>
      </div>
    </div>
  );
}
