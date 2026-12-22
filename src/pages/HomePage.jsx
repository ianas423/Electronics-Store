import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  BadgePercent,
  Coffee,
  Flame,
  Wind,
  Microwave,
  Utensils,
  Home as HomeIcon,
  Sparkles,
  Cpu,
  Clock,
  Award,
} from 'lucide-react';
import { CATEGORIES, BRANDS, PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';

const ICON_MAP = {
  Coffee,
  Flame,
  Wind,
  Microwave,
  Utensils,
  Home: HomeIcon,
  Sparkles,
  Cpu,
};

export default function HomePage() {
  const deals = PRODUCTS.filter((p) => p.featuredDeal).slice(0, 4);
  const bestSellers = PRODUCTS.filter((p) => p.bestSeller).slice(0, 4);
  const newArrivals = PRODUCTS.filter((p) => p.newArrival).slice(0, 4);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section
        style={{
          background: 'var(--surface-lowest)',
          borderBottom: '1px solid var(--outline-variant)',
          padding: '44px 0',
        }}
      >
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '36px',
            alignItems: 'center',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <span className="badge badge-blue">
                <BadgePercent size={13} /> Up to 18% Off Today
              </span>
              <span className="badge badge-success">
                <ShieldCheck size={13} /> 100% Genuine &amp; Warranty
              </span>
            </div>

            <h1 style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.9rem)', letterSpacing: '-0.02em' }}>
              Upgrade Your Lifestyle with Smart Technology
            </h1>

            <p style={{ fontSize: '1.05rem', color: 'var(--on-surface-variant)', maxWidth: '54ch' }}>
              Discover the Latest Electronics at Amazing Prices. Shop electric kettles, tandoors,
              microwave ovens, hair dryers, and genuine home appliances delivered nationwide.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', paddingTop: '4px' }}>
              <Link to="/shop" className="btn btn-primary">
                Shop Now <ArrowRight size={16} />
              </Link>
              <Link to="/categories" className="btn btn-outline">
                Explore Categories
              </Link>
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '20px',
                paddingTop: '10px',
                borderTop: '1px solid var(--surface-low)',
                fontSize: '0.82rem',
                color: 'var(--on-surface-variant)',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Truck size={16} color="var(--secondary)" /> Cash on Delivery Nationwide
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <ShieldCheck size={16} color="var(--secondary)" /> Official Brand Warranty
              </span>
            </div>
          </div>

          <div
            style={{
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              border: '1px solid var(--outline-variant)',
              background: 'var(--surface-low)',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <img
              src="/images/image_1.png"
              alt="Al_syed Electronics Home & Kitchen Appliances Showcase"
              style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover' }}
            />
          </div>
        </div>
      </section>

      {/* 2. PRODUCT CATEGORIES */}
      <section className="container" style={{ paddingTop: '48px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            marginBottom: '22px',
            gap: '12px',
            flexWrap: 'wrap',
          }}
        >
          <div>
            <h2 style={{ fontSize: '1.65rem' }}>Shop by Category</h2>
            <p style={{ color: 'var(--on-surface-variant)', fontSize: '0.92rem' }}>
              Explore our curated home, kitchen &amp; personal care electronics
            </p>
          </div>
          <Link to="/categories" className="btn btn-outline btn-sm">
            All Categories <ArrowRight size={14} />
          </Link>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
            gap: '16px',
          }}
        >
          {CATEGORIES.map((cat) => {
            const Icon = ICON_MAP[cat.icon] || Cpu;
            return (
              <Link
                key={cat.id}
                to={`/shop?category=${cat.id}`}
                style={{
                  background: 'var(--surface-lowest)',
                  border: '1px solid var(--outline-variant)',
                  borderRadius: 'var(--radius-md)',
                  padding: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  transition: 'all var(--ease-state)',
                }}
              >
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: 'var(--radius-default)',
                    background: 'var(--secondary-container)',
                    color: 'var(--secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Icon size={22} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--primary)' }}>
                    {cat.name}
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--on-surface-variant)' }}>
                    {cat.count} Products
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. TODAY'S DEALS & LIMITED-TIME OFFERS */}
      <section className="container" style={{ paddingTop: '52px' }}>
        <div
          style={{
            background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-container) 100%)',
            color: '#FFFFFF',
            borderRadius: 'var(--radius-lg)',
            padding: '28px 32px',
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '20px',
          }}
        >
          <div>
            <span className="badge badge-warning" style={{ marginBottom: '8px' }}>
              <Clock size={12} /> Limited-Time Offers
            </span>
            <h2 style={{ color: '#FFFFFF', fontSize: '1.7rem' }}>
              Today&apos;s Deals on Home &amp; Kitchen Appliances
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.92rem', marginTop: '4px' }}>
              Save up to 18% on Kenwood, Starx, Philips, and National best-selling models.
            </p>
          </div>
          <Link to="/offers" className="btn btn-secondary">
            Explore All Deals <ArrowRight size={16} />
          </Link>
        </div>

        <div className="products-grid">
          {deals.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* 4. BEST SELLERS */}
      <section className="container" style={{ paddingTop: '52px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            marginBottom: '22px',
            gap: '12px',
          }}
        >
          <div>
            <h2 style={{ fontSize: '1.65rem' }}>
              <Award size={22} style={{ display: 'inline', verticalAlign: '-4px', color: 'var(--secondary)' }} />{' '}
              Best Selling Appliances
            </h2>
            <p style={{ color: 'var(--on-surface-variant)', fontSize: '0.92rem' }}>
              Most ordered electronics by households across Pakistan
            </p>
          </div>
          <Link to="/shop?filter=best-sellers" className="btn btn-outline btn-sm">
            View All <ArrowRight size={14} />
          </Link>
        </div>

        <div className="products-grid">
          {bestSellers.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* 5. NEW ARRIVALS */}
      <section className="container" style={{ paddingTop: '52px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            marginBottom: '22px',
            gap: '12px',
          }}
        >
          <div>
            <h2 style={{ fontSize: '1.65rem' }}>New Arrivals</h2>
            <p style={{ color: 'var(--on-surface-variant)', fontSize: '0.92rem' }}>
              Fresh 2026 models added to our showroom inventory
            </p>
          </div>
          <Link to="/shop?filter=new-arrivals" className="btn btn-outline btn-sm">
            View All <ArrowRight size={14} />
          </Link>
        </div>

        <div className="products-grid">
          {newArrivals.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* 6. FEATURED BRANDS */}
      <section className="container" style={{ paddingTop: '52px' }}>
        <div
          style={{
            background: 'var(--surface-lowest)',
            border: '1px solid var(--outline-variant)',
            borderRadius: 'var(--radius-lg)',
            padding: '28px',
          }}
        >
          <h3 style={{ fontSize: '1.25rem', marginBottom: '18px', textAlign: 'center' }}>
            Featured Official Brands
          </h3>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '12px',
            }}
          >
            {BRANDS.map((brand) => (
              <Link
                key={brand}
                to={`/shop?brand=${encodeURIComponent(brand)}`}
                style={{
                  padding: '10px 20px',
                  borderRadius: 'var(--radius-default)',
                  background: 'var(--surface-low)',
                  border: '1px solid var(--outline-variant)',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  color: 'var(--primary)',
                }}
              >
                {brand}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
