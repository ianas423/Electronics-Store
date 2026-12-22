import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, BadgeDollarSign, HeartHandshake, ArrowRight } from 'lucide-react';

export default function AboutPage() {
  const pillars = [
    {
      icon: ShieldCheck,
      title: 'Quality Products',
      desc: 'Every electric kettle, tandoor, microwave oven, and hair dryer is 100% original and tested before dispatch.',
    },
    {
      icon: BadgeDollarSign,
      title: 'Affordable Prices',
      desc: 'Direct market sourcing allows us to offer transparent PKR pricing and regular seasonal discounts.',
    },
    {
      icon: HeartHandshake,
      title: 'Customer Satisfaction',
      desc: 'Dedicated WhatsApp order tracking, easy warranty claims, and Cash on Delivery across Pakistan.',
    },
  ];

  return (
    <div className="container" style={{ paddingTop: '32px' }}>
      <div
        style={{
          background: 'var(--surface-lowest)',
          border: '1px solid var(--outline-variant)',
          borderRadius: 'var(--radius-lg)',
          padding: '36px',
          marginBottom: '32px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '28px',
          alignItems: 'center',
        }}
      >
        <div>
          <span className="badge badge-blue" style={{ marginBottom: '10px' }}>About Al_syed Electronics</span>
          <h1 style={{ fontSize: '2rem', marginBottom: '12px' }}>
            Trusted Home &amp; Kitchen Electronics Showroom
          </h1>
          <p style={{ color: 'var(--on-surface-variant)', lineHeight: 1.7, marginBottom: '14px' }}>
            Al_syed Electronics has been serving families and businesses across Pakistan with reliable
            household appliances from leading brands including Kenwood, Philips, Panasonic, Braun,
            Black+Decker, National, Starx, Boma, and RAF.
          </p>
          <p style={{ color: 'var(--on-surface-variant)', lineHeight: 1.7, marginBottom: '20px' }}>
            <strong>Our Mission:</strong> Make dependable, energy-efficient home and kitchen
            appliances accessible to every household with honest pricing and responsive customer care.
          </p>
          <Link to="/shop" className="btn btn-primary">
            Browse Store Catalog <ArrowRight size={16} />
          </Link>
        </div>

        <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--outline-variant)' }}>
          <img src="/images/image_1.png" alt="Al_syed Electronics Showroom" />
        </div>
      </div>

      <h2 style={{ fontSize: '1.6rem', marginBottom: '18px' }}>Why Choose Us?</h2>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '20px',
        }}
      >
        {pillars.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              style={{
                background: 'var(--surface-lowest)',
                border: '1px solid var(--outline-variant)',
                borderRadius: 'var(--radius-md)',
                padding: '24px',
              }}
            >
              <div
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: 'var(--radius-default)',
                  background: 'var(--secondary-container)',
                  color: 'var(--secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '14px',
                }}
              >
                <Icon size={22} />
              </div>
              <h3 style={{ fontSize: '1.15rem', marginBottom: '8px' }}>{item.title}</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--on-surface-variant)', lineHeight: 1.6 }}>
                {item.desc}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
