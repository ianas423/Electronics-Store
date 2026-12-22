import React from 'react';
import { Link } from 'react-router-dom';
import { Flame, Tag, Award } from 'lucide-react';
import { BRANDS } from '../data/products';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function OffersPage() {
  const { products } = useStore();
  const discounted = products.filter((p) => p.discount >= 15);
  const allDeals = products.filter((p) => p.featuredDeal);

  return (
    <div className="container" style={{ paddingTop: '32px' }}>
      <div
        style={{
          background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
          color: '#FFFFFF',
          borderRadius: 'var(--radius-lg)',
          padding: '32px',
          marginBottom: '32px',
        }}
      >
        <span className="badge badge-warning" style={{ marginBottom: '10px' }}>
          <Flame size={13} /> Limited-Time Deals
        </span>
        <h1 style={{ color: '#FFFFFF', fontSize: '2rem', marginBottom: '8px' }}>
          Special Offers &amp; Discounted Electronics
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.85)', maxWidth: '60ch' }}>
          Save up to 18% on best-selling home and kitchen appliances. Official warranties and
          nationwide Cash on Delivery included.
        </p>
      </div>

      <section style={{ marginBottom: '42px' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Tag size={20} color="var(--secondary)" /> Today&apos;s Best Deals on Home Appliances
        </h2>
        <div className="products-grid">
          {allDeals.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section style={{ marginBottom: '42px' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Award size={20} color="var(--secondary)" /> 15%+ Discounted Products
        </h2>
        <div className="products-grid">
          {discounted.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section
        style={{
          background: 'var(--surface-lowest)',
          border: '1px solid var(--outline-variant)',
          borderRadius: 'var(--radius-md)',
          padding: '24px',
        }}
      >
        <h3 style={{ marginBottom: '14px' }}>Shop Deals by Featured Brand</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          {BRANDS.map((b) => (
            <Link key={b} to={`/shop?brand=${encodeURIComponent(b)}`} className="btn btn-outline btn-sm">
              {b}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
