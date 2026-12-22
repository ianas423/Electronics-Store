import React from 'react';
import { Link } from 'react-router-dom';
import { Package, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPKR } from '../data/products';

export default function OrdersPage() {
  const { orders } = useStore();

  return (
    <div className="container" style={{ paddingTop: '32px' }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.85rem' }}>My Orders ({orders.length})</h1>
        <p style={{ color: 'var(--on-surface-variant)' }}>
          Track your recent appliance purchases and order status
        </p>
      </div>

      {orders.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {orders.map((order) => (
            <div
              key={order.id}
              style={{
                background: 'var(--surface-lowest)',
                border: '1px solid var(--outline-variant)',
                borderRadius: 'var(--radius-md)',
                padding: '20px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '12px',
                  paddingBottom: '12px',
                  marginBottom: '12px',
                  borderBottom: '1px solid var(--surface-low)',
                }}
              >
                <div>
                  <span className="mono" style={{ fontWeight: 700, color: 'var(--primary)' }}>
                    {order.id}
                  </span>
                  <span style={{ marginLeft: '12px', fontSize: '0.84rem', color: 'var(--on-surface-variant)' }}>
                    Placed on {order.date} &bull; {order.paymentMethod}
                  </span>
                </div>
                <span className={`badge ${order.status === 'Delivered' ? 'badge-success' : 'badge-blue'}`}>
                  {order.status}
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9rem' }}>
                {order.items.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>{item.name} &times; {item.qty}</span>
                    <span className="mono">{formatPKR(item.price * item.qty)}</span>
                  </div>
                ))}
              </div>

              <div
                style={{
                  marginTop: '12px',
                  paddingTop: '12px',
                  borderTop: '1px solid var(--surface-low)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontWeight: 700,
                }}
              >
                <span>Order Total</span>
                <span className="mono" style={{ color: 'var(--secondary)' }}>
                  {formatPKR(order.total)}
                </span>
              </div>
            </div>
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
          }}
        >
          <Package size={42} color="var(--secondary)" style={{ margin: '0 auto 12px' }} />
          <h3>No orders placed yet</h3>
          <Link to="/shop" className="btn btn-primary" style={{ marginTop: '14px' }}>
            Start Shopping <ArrowRight size={16} />
          </Link>
        </div>
      )}
    </div>
  );
}
