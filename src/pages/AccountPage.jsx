import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, LogOut, ShoppingBag, Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function AccountPage() {
  const { user, loginDemo, logoutDemo, orders, wishlist } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    loginDemo(name.trim(), email.trim());
  };

  if (user) {
    return (
      <div className="container" style={{ paddingTop: '32px' }}>
        <div
          style={{
            background: 'var(--surface-lowest)',
            border: '1px solid var(--outline-variant)',
            borderRadius: 'var(--radius-lg)',
            padding: '28px',
            maxWidth: '640px',
            margin: '0 auto',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div
                style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: 'var(--radius-full)',
                  background: 'var(--secondary-container)',
                  color: 'var(--secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <User size={26} />
              </div>
              <div>
                <h1 style={{ fontSize: '1.4rem' }}>{user.name}</h1>
                <p style={{ color: 'var(--on-surface-variant)', fontSize: '0.9rem' }}>{user.email}</p>
              </div>
            </div>

            <button type="button" className="btn btn-outline btn-sm" onClick={logoutDemo}>
              <LogOut size={15} /> Sign Out
            </button>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '14px',
              marginTop: '24px',
            }}
          >
            <Link
              to="/orders"
              style={{
                padding: '16px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--surface-low)',
                border: '1px solid var(--outline-variant)',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                fontWeight: 700,
              }}
            >
              <ShoppingBag size={20} color="var(--secondary)" />
              <span>{orders.length} Orders</span>
            </Link>

            <Link
              to="/wishlist"
              style={{
                padding: '16px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--surface-low)',
                border: '1px solid var(--outline-variant)',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                fontWeight: 700,
              }}
            >
              <Heart size={20} color="var(--error)" />
              <span>{wishlist.length} Wishlist Items</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '40px' }}>
      <form
        onSubmit={handleSubmit}
        style={{
          background: 'var(--surface-lowest)',
          border: '1px solid var(--outline-variant)',
          borderRadius: 'var(--radius-lg)',
          padding: '28px',
          maxWidth: '440px',
          margin: '0 auto',
        }}
      >
        <h1 style={{ fontSize: '1.6rem', marginBottom: '6px' }}>Customer Sign In</h1>
        <p style={{ color: 'var(--on-surface-variant)', fontSize: '0.88rem', marginBottom: '18px' }}>
          Sign in to sync your wishlist and track your appliance orders.
        </p>

        <div className="form-group">
          <label className="form-label">Full Name</label>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Muhammad Anas"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Email Address</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />
        </div>

        <button type="submit" className="btn btn-primary btn-block">
          Continue to Account
        </button>
      </form>
    </div>
  );
}
