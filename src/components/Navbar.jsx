import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Zap,
  Search,
  Heart,
  ShoppingCart,
  User,
  Menu,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPKR } from '../data/products';

export default function Navbar() {
  const {
    products,
    cartCount,
    wishlist,
    user,
    mobileMenuOpen,
    setMobileMenuOpen,
  } = useStore();

  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef(null);
  const navigate = useNavigate();

  const suggestions = query.trim()
    ? products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(query.toLowerCase()) ||
            p.brand.toLowerCase().includes(query.toLowerCase()) ||
            p.category.toLowerCase().includes(query.toLowerCase())
        )
        .slice(0, 6)
    : [];

  useEffect(() => {
    function handleOutside(e) {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    setShowSuggestions(false);
    if (trimmed.toLowerCase() === '/admin') {
      setQuery('');
      navigate('/admin');
      return;
    }
    navigate(`/shop?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <header className="store-header">
      <div className="header-inner">
        <div className="header-left">
          <button
            type="button"
            className="icon-action-btn mobile-menu-btn"
            aria-label="Toggle Menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <Link to="/" className="brand-link">
            <span className="brand-badge">
              <Zap size={20} strokeWidth={2.4} />
            </span>
            <div className="brand-text">
              <span className="brand-name">Al_syed Electronics</span>
              <span className="brand-sub">Electronics Store</span>
            </div>
          </Link>
        </div>

        {/* Search Bar + Suggestions */}
        <div className="header-search-wrap" ref={searchRef}>
          <form className="header-search-form" onSubmit={handleSearchSubmit}>
            <input
              type="search"
              className="header-search-input"
              placeholder="Search kettles, tandoor, microwave, hair dryer..."
              value={query}
              onFocus={() => setShowSuggestions(true)}
              onChange={(e) => {
                setQuery(e.target.value);
                setShowSuggestions(true);
              }}
              aria-label="Search products"
            />
            <button type="submit" className="search-submit-btn" aria-label="Search">
              <Search size={18} />
            </button>
          </form>

          {showSuggestions && query.trim().length > 0 && query.trim().toLowerCase() !== '/admin' && (
            <div className="search-suggestions">
              {suggestions.length > 0 ? (
                suggestions.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="suggestion-item"
                    onClick={() => {
                      setShowSuggestions(false);
                      setQuery('');
                      navigate(`/product/${item.id}`);
                    }}
                  >
                    <img src={item.image} alt={item.name} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: '0.86rem', color: 'var(--primary)' }}>
                        {item.name}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--on-surface-variant)' }}>
                        {item.brand} &bull; {item.category}
                      </div>
                    </div>
                    <span className="mono" style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--secondary)' }}>
                      {formatPKR(item.price)}
                    </span>
                  </button>
                ))
              ) : (
                <div style={{ padding: '14px', fontSize: '0.84rem', color: 'var(--on-surface-variant)', textAlign: 'center' }}>
                  No products found for &ldquo;{query}&rdquo;
                </div>
              )}
            </div>
          )}
        </div>

        {/* Primary Navigation */}
        <nav className="header-nav" aria-label="Primary Navigation">
          <NavLink to="/" end className={({ isActive }) => `header-nav-link ${isActive ? 'active' : ''}`}>
            Home
          </NavLink>
          <NavLink to="/shop" className={({ isActive }) => `header-nav-link ${isActive ? 'active' : ''}`}>
            Shop
          </NavLink>
          <NavLink to="/categories" className={({ isActive }) => `header-nav-link ${isActive ? 'active' : ''}`}>
            Categories
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => `header-nav-link ${isActive ? 'active' : ''}`}>
            About Us
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => `header-nav-link ${isActive ? 'active' : ''}`}>
            Contact
          </NavLink>
        </nav>

        {/* Action Icons */}
        <div className="header-actions">
          <Link
            to="/account"
            className="icon-action-btn"
            title={user ? user.name : 'Account / Login'}
            aria-label="Account"
          >
            <User size={18} />
          </Link>

          <Link to="/wishlist" className="icon-action-btn" title="Wishlist" aria-label="Wishlist">
            <Heart size={18} />
            {wishlist.length > 0 && <span className="count-pill">{wishlist.length}</span>}
          </Link>

          <Link to="/cart" className="icon-action-btn" title="Shopping Cart" aria-label="Shopping Cart">
            <ShoppingCart size={18} />
            {cartCount > 0 && <span className="count-pill">{cartCount}</span>}
          </Link>
        </div>
      </div>

      {/* Mobile Top Search Bar (visible <= 768px) */}
      <form className="mobile-top-search" onSubmit={handleSearchSubmit}>
        <input
          type="search"
          className="form-control"
          placeholder="Search kettles, tandoor, microwave..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Mobile top search"
        />
        <button type="submit" className="btn btn-secondary btn-sm" aria-label="Search">
          <Search size={16} />
        </button>
      </form>
    </header>
  );
}
