import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, Search, RotateCcw, Star } from 'lucide-react';
import { CATEGORIES, BRANDS, PRODUCTS, formatPKR } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [selectedBrand, setSelectedBrand] = useState(searchParams.get('brand') || '');
  const [maxPrice, setMaxPrice] = useState(35000);
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState('featured');
  const [specialFilter, setSpecialFilter] = useState(searchParams.get('filter') || '');

  useEffect(() => {
    setSearchQuery(searchParams.get('q') || '');
    setSelectedCategory(searchParams.get('category') || '');
    setSelectedBrand(searchParams.get('brand') || '');
    setSpecialFilter(searchParams.get('filter') || '');
  }, [searchParams]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedBrand('');
    setMaxPrice(35000);
    setMinRating(0);
    setInStockOnly(false);
    setSortBy('featured');
    setSpecialFilter('');
    setSearchParams({});
  };

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q)
      );
    }

    if (selectedCategory) {
      list = list.filter((p) => p.categoryId === selectedCategory);
    }

    if (selectedBrand) {
      list = list.filter((p) => p.brand === selectedBrand);
    }

    if (specialFilter === 'best-sellers') {
      list = list.filter((p) => p.bestSeller);
    } else if (specialFilter === 'new-arrivals') {
      list = list.filter((p) => p.newArrival);
    }

    list = list.filter((p) => p.price <= maxPrice);

    if (minRating > 0) {
      list = list.filter((p) => p.rating >= minRating);
    }

    if (inStockOnly) {
      list = list.filter((p) => p.inStock);
    }

    switch (sortBy) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        list.sort((a, b) => Number(b.newArrival) - Number(a.newArrival));
        break;
      case 'best-selling':
        list.sort((a, b) => Number(b.bestSeller) - Number(a.bestSeller));
        break;
      default:
        break;
    }

    return list;
  }, [searchQuery, selectedCategory, selectedBrand, maxPrice, minRating, inStockOnly, sortBy, specialFilter]);

  return (
    <div className="container" style={{ paddingTop: '32px' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '24px',
          flexWrap: 'wrap',
          gap: '16px',
        }}
      >
        <div>
          <h1 style={{ fontSize: '1.9rem' }}>
            {specialFilter === 'best-sellers'
              ? 'Best Selling Electronics'
              : specialFilter === 'new-arrivals'
              ? 'New Arrivals'
              : 'All Electronics Products'}
          </h1>
          <p style={{ color: 'var(--on-surface-variant)', fontSize: '0.92rem' }}>
            Showing <strong>{filteredProducts.length}</strong> genuine appliances
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <label htmlFor="sort-select" style={{ fontSize: '0.85rem', fontWeight: 600 }}>
            Sort by:
          </label>
          <select
            id="sort-select"
            className="form-control"
            style={{ width: 'auto', minWidth: '200px' }}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="newest">Newest Products</option>
            <option value="best-selling">Best Selling</option>
          </select>
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '24px',
          alignItems: 'start',
        }}
      >
        {/* Filter Sidebar */}
        <aside
          style={{
            background: 'var(--surface-lowest)',
            border: '1px solid var(--outline-variant)',
            borderRadius: 'var(--radius-md)',
            padding: '20px',
            maxWidth: '300px',
            width: '100%',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingBottom: '12px',
              marginBottom: '16px',
              borderBottom: '1px solid var(--surface-low)',
            }}
          >
            <span style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)' }}>
              <SlidersHorizontal size={16} /> Filters
            </span>
            <button
              type="button"
              onClick={resetFilters}
              style={{ fontSize: '0.78rem', color: 'var(--secondary)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '4px' }}
            >
              <RotateCcw size={12} /> Reset
            </button>
          </div>

          {/* Search */}
          <div className="form-group">
            <label className="form-label">Search Products</label>
            <div style={{ position: 'relative' }}>
              <input
                type="search"
                className="form-control"
                placeholder="Kettle, Tandoor, Philips..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ paddingLeft: '34px' }}
              />
              <Search
                size={15}
                style={{ position: 'absolute', left: '11px', top: '50%', transform: 'translateY(-50%)', color: 'var(--outline)' }}
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="form-group">
            <label className="form-label">Category</label>
            <select
              className="form-control"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Brand Filter */}
          <div className="form-group">
            <label className="form-label">Brand</label>
            <select
              className="form-control"
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
            >
              <option value="">All Brands</option>
              {BRANDS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          {/* Price Range */}
          <div className="form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', fontWeight: 600 }}>
              <span>Max Price</span>
              <span className="mono" style={{ color: 'var(--secondary)' }}>{formatPKR(maxPrice)}</span>
            </div>
            <input
              type="range"
              min="2500"
              max="35000"
              step="500"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              style={{ width: '100%', accentColor: 'var(--secondary)' }}
            />
          </div>

          {/* Ratings */}
          <div className="form-group">
            <label className="form-label">Minimum Rating</label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.84rem' }}>
              {[0, 4.5, 4.8].map((r) => (
                <label key={r} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                  <input
                    type="radio"
                    name="rating-filter"
                    checked={minRating === r}
                    onChange={() => setMinRating(r)}
                  />
                  {r === 0 ? (
                    <span>All Ratings</span>
                  ) : (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <Star size={13} fill="#F59E0B" color="#F59E0B" /> {r}+ Stars
                    </span>
                  )}
                </label>
              ))}
            </div>
          </div>

          {/* Availability */}
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.86rem', fontWeight: 600, cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
            />
            In Stock Only
          </label>
        </aside>

        {/* Product Grid */}
        <div style={{ gridColumn: 'span 3' }}>
          {filteredProducts.length > 0 ? (
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div
              style={{
                background: 'var(--surface-lowest)',
                border: '1px solid var(--outline-variant)',
                borderRadius: 'var(--radius-md)',
                padding: '48px 24px',
                textAlign: 'center',
              }}
            >
              <h3 style={{ marginBottom: '8px' }}>No matching appliances found</h3>
              <p style={{ color: 'var(--on-surface-variant)', marginBottom: '18px' }}>
                Try clearing your search or adjusting the price and brand filters.
              </p>
              <button type="button" className="btn btn-primary" onClick={resetFilters}>
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
