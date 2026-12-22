import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Phone, Mail, MapPin, Facebook, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="store-footer">
      <div className="footer-grid">
        <div>
          <Link to="/" className="brand-link" style={{ marginBottom: '14px' }}>
            <span className="brand-badge">
              <Zap size={20} />
            </span>
            <div className="brand-text">
              <span className="brand-name">Al_syed Electronics</span>
              <span className="brand-sub">Reliable Home &amp; Kitchen Appliances</span>
            </div>
          </Link>
          <p style={{ fontSize: '0.86rem', color: 'rgba(255,255,255,0.72)', lineHeight: 1.65 }}>
            Your trusted destination in Pakistan for genuine electric kettles, electric tandoors,
            microwave ovens, hair dryers, and smart home electronics with official warranty.
          </p>
          <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
            <a href="#facebook" className="icon-action-btn" aria-label="Facebook">
              <Facebook size={16} />
            </a>
            <a href="#instagram" className="icon-action-btn" aria-label="Instagram">
              <Instagram size={16} />
            </a>
            <a href="#youtube" className="icon-action-btn" aria-label="YouTube">
              <Youtube size={16} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/shop">All Products</Link></li>
            <li><Link to="/offers">Today&apos;s Deals</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact Store</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="footer-heading">Categories</h4>
          <ul className="footer-links">
            <li><Link to="/shop?category=electric-kettles">Electric Kettles</Link></li>
            <li><Link to="/shop?category=electric-tandoors">Electric Tandoors</Link></li>
            <li><Link to="/shop?category=hair-dryers">Hair Dryers</Link></li>
            <li><Link to="/shop?category=microwave-ovens">Microwave Ovens</Link></li>
            <li><Link to="/shop?category=kitchen-appliances">Kitchen Appliances</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="footer-heading">Customer Support</h4>
          <ul className="footer-links">
            <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Phone size={15} /> <span>+92 300 4567890</span>
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Mail size={15} /> <span>sales@alsyedelectronics.pk</span>
            </li>
            <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
              <MapPin size={15} style={{ marginTop: '3px', flexShrink: 0 }} />
              <span>Hall Road Electronics Market, Lahore, Pakistan</span>
            </li>
            <li><Link to="/orders">Track My Orders</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <span>&copy; {new Date().getFullYear()} Al_syed Electronics. All rights reserved.</span>
        <span>Cash on Delivery &amp; Bank Transfer Available Nationwide</span>
      </div>
    </footer>
  );
}
