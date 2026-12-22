import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  Home,
  ShoppingBag,
  Grid,
  Award,
  Sparkles,
  Tag,
  Heart,
  Package,
  Headphones,
  ChevronLeft,
  ChevronRight,
  Search,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Sidebar() {
  const {
    wishlist,
    orders,
    sidebarCollapsed,
    setSidebarCollapsed,
    mobileMenuOpen,
    setMobileMenuOpen,
  } = useStore();

  const [mobileQuery, setMobileQuery] = useState('');
  const navigate = useNavigate();

  const closeMobile = () => setMobileMenuOpen(false);

  const handleMobileSearch = (e) => {
    e.preventDefault();
    const trimmed = mobileQuery.trim();
    closeMobile();
    if (trimmed.toLowerCase() === '/admin') {
      setMobileQuery('');
      navigate('/admin');
      return;
    }
    navigate(`/shop?q=${encodeURIComponent(trimmed)}`);
  };

  const navItems = [
    { to: '/', label: 'Dashboard / Home', icon: Home, end: true },
    { to: '/shop', label: 'All Products', icon: ShoppingBag },
    { to: '/categories', label: 'Categories', icon: Grid },
    { to: '/shop?filter=best-sellers', label: 'Best Sellers', icon: Award },
    { to: '/shop?filter=new-arrivals', label: 'New Arrivals', icon: Sparkles },
    { to: '/offers', label: 'Special Offers', icon: Tag, badge: 'Deals' },
    { to: '/wishlist', label: 'Wishlist', icon: Heart, badge: wishlist.length || null },
    { to: '/orders', label: 'My Orders', icon: Package, badge: orders.length || null },
    { to: '/contact', label: 'Contact & Support', icon: Headphones },
  ];

  return (
    <>
      <div
        className={`sidebar-mobile-backdrop ${mobileMenuOpen ? 'active' : ''}`}
        onClick={closeMobile}
        aria-hidden="true"
      />

      <aside
        className={`store-sidebar ${sidebarCollapsed ? 'collapsed' : ''} ${
          mobileMenuOpen ? 'mobile-open' : ''
        }`}
        aria-label="Store Sidebar"
      >
        <div className="sidebar-top-row">
          <span className="sidebar-section-heading">Store Menu</span>
          <button
            type="button"
            className="sidebar-collapse-btn"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            title={sidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
            aria-label="Toggle Sidebar"
          >
            {sidebarCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>

        <form className="mobile-drawer-search" onSubmit={handleMobileSearch}>
          <input
            type="search"
            className="form-control"
            placeholder="Search products..."
            value={mobileQuery}
            onChange={(e) => setMobileQuery(e.target.value)}
            aria-label="Mobile search"
          />
          <button type="submit" className="btn btn-primary btn-sm" aria-label="Search">
            <Search size={16} />
          </button>
        </form>

        <nav className="sidebar-menu">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={closeMobile}
                className={({ isActive }) =>
                  `sidebar-link ${isActive && !item.to.includes('?') ? 'active' : ''}`
                }
              >
                <Icon size={18} strokeWidth={2} style={{ flexShrink: 0 }} />
                <span className="sidebar-label">{item.label}</span>
                {item.badge ? (
                  <span className="sidebar-badge sidebar-label">{item.badge}</span>
                ) : null}
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-promo-box">
          <div style={{ fontSize: '0.72rem', fontWeight: 700, opacity: 0.85, textTransform: 'uppercase' }}>
            Flash Savings
          </div>
          <div style={{ fontSize: '0.95rem', fontWeight: 700, margin: '4px 0 8px' }}>
            Free Delivery Above PKR 15,000
          </div>
          <Link to="/offers" onClick={closeMobile} className="btn btn-secondary btn-sm btn-block">
            View Today&apos;s Deals
          </Link>
        </div>
      </aside>
    </>
  );
}
