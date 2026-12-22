import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/products';

export default function CategoriesPage() {
  return (
    <div className="container" style={{ paddingTop: '32px' }}>
      <div style={{ marginBottom: '26px' }}>
        <h1 style={{ fontSize: '1.9rem' }}>Product Categories</h1>
        <p style={{ color: 'var(--on-surface-variant)' }}>
          Browse genuine appliances organized by room and everyday household use
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
          gap: '20px',
        }}
      >
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.id}
            to={`/shop?category=${cat.id}`}
            className="product-card"
            style={{ textDecoration: 'none' }}
          >
            <div className="product-img-box">
              <img src={cat.image} alt={cat.name} />
            </div>
            <div className="product-card-body">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '1.1rem' }}>{cat.name}</h3>
                <span className="badge badge-blue">{cat.count} items</span>
              </div>
              <p style={{ fontSize: '0.86rem', color: 'var(--on-surface-variant)' }}>{cat.desc}</p>
              <span
                style={{
                  marginTop: 'auto',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.84rem',
                  fontWeight: 700,
                  color: 'var(--secondary)',
                }}
              >
                Explore Category <ArrowRight size={14} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
