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
import { CATEGORIES, BRANDS } from '../data/products';
import { useStore } from '../context/StoreContext';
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
  const { products } = useStore();
  const deals = products.filter((p) => p.featuredDeal).slice(0, 4);
  const bestSellers = products.filter((p) => p.bestSeller).slice(0, 4);
  const newArrivals = products.filter((p) => p.newArrival).slice(0, 4);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-content">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              <span className="badge badge-blue">
                <BadgePercent size={13} /> Up to 18% Off Today
              </span>
              <span className="badge badge-success">
                <ShieldCheck size={13} /> 100% Genuine &amp; Warranty
              </span>
            </div>

            <h1 className="hero-title">
              Upgrade Your Lifestyle with Smart Technology
            </h1>

            <p className="hero-subtitle">
              Discover the Latest Electronics at Amazing Prices. Shop electric kettles, tandoors,
              microwave ovens, hair dryers, and genuine home appliances delivered nationwide.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', paddingTop: '4px' }}>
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
                gap: '22px',
                paddingTop: '14px',
                borderTop: '1px solid var(--surface-low)',
                fontSize: '0.84rem',
                color: 'var(--on-surface-variant)',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
                <Truck size={16} color="var(--secondary)" /> Cash on Delivery Nationwide
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
                <ShieldCheck size={16} color="var(--secondary)" /> Official Brand Warranty
              </span>
            </div>
          </div>

          <div className="hero-image-card">
            <img
              src="images/image_1.png"
              alt="Al_syed Electronics Home & Kitchen Appliances Showcase"
            />
          </div>
        </div>
      </section>

      {/* 2. PRODUCT CATEGORIES */}
      <section className="container section-block">
        <div className="section-header">
          <div>
            <h2 className="section-title">Shop by Category</h2>
            <p className="section-subtitle">
              Explore our curated home, kitchen &amp; personal care electronics
            </p>
          </div>
          <Link to="/categories" className="btn btn-outline btn-sm">
            All Categories <ArrowRight size={14} />
          </Link>
        </div>

        <div className="categories-grid">
          {CATEGORIES.map((cat) => {
            const Icon = ICON_MAP[cat.icon] || Cpu;
            return (
              <Link key={cat.id} to={`/shop?category=${cat.id}`} className="category-pill-card">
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
                  <div style={{ fontWeight: 700, fontSize: '0.94rem', color: 'var(--primary)' }}>
                    {cat.name}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--on-surface-variant)' }}>
                    {cat.count} Products
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. TODAY'S DEALS & LIMITED-TIME OFFERS */}
      <section className="container section-block">
        <div
          style={{
            background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-container) 100%)',
            color: '#FFFFFF',
            borderRadius: 'var(--radius-lg)',
            padding: '32px',
            marginBottom: '26px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '20px',
          }}
        >
          <div>
            <span className="badge badge-warning" style={{ marginBottom: '10px' }}>
              <Clock size={12} /> Limited-Time Offers
            </span>
            <h2 style={{ color: '#FFFFFF', fontSize: '1.7rem', marginBottom: '6px' }}>
              Today&apos;s Deals on Home &amp; Kitchen Appliances
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: '0.94rem' }}>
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
      <section className="container section-block">
        <div className="section-header">
          <div>
            <h2 className="section-title">
              <Award size={22} style={{ display: 'inline', verticalAlign: '-4px', color: 'var(--secondary)' }} />{' '}
              Best Selling Appliances
            </h2>
            <p className="section-subtitle">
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
      <section className="container section-block">
        <div className="section-header">
          <div>
            <h2 className="section-title">New Arrivals</h2>
            <p className="section-subtitle">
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
      <section className="container section-block">
        <div
          style={{
            background: 'var(--surface-lowest)',
            border: '1px solid var(--outline-variant)',
            borderRadius: 'var(--radius-lg)',
            padding: '32px',
          }}
        >
          <h3 style={{ fontSize: '1.25rem', marginBottom: '20px', textAlign: 'center' }}>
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
                className="btn btn-outline btn-sm"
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
