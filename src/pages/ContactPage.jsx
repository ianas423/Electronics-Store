import React, { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ContactPage() {
  const { notify } = useStore();
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      notify('Please fill in your name, email, and message.', 'error');
      return;
    }
    notify('Thank you! Your inquiry has been sent to Al_syed Electronics.', 'success');
    setForm({ name: '', phone: '', email: '', message: '' });
  };

  return (
    <div className="container" style={{ paddingTop: '32px' }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.9rem' }}>Contact &amp; Support</h1>
        <p style={{ color: 'var(--on-surface-variant)' }}>
          Reach out for bulk orders, warranty assistance, or instant WhatsApp inquiries
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px',
        }}
      >
        <form
          onSubmit={handleSubmit}
          style={{
            background: 'var(--surface-lowest)',
            border: '1px solid var(--outline-variant)',
            borderRadius: 'var(--radius-md)',
            padding: '24px',
          }}
        >
          <h3 style={{ fontSize: '1.2rem', marginBottom: '16px' }}>Send Us a Message</h3>

          <div className="form-group">
            <label className="form-label">Full Name *</label>
            <input
              type="text"
              className="form-control"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your full name"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Phone / WhatsApp</label>
            <input
              type="tel"
              className="form-control"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="0300-1234567"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address *</label>
            <input
              type="email"
              className="form-control"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Message *</label>
            <textarea
              rows={4}
              className="form-control"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="How can we help you?"
            />
          </div>

          <button type="submit" className="btn btn-primary btn-block">
            <Send size={16} /> Send Message
          </button>
        </form>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div
            style={{
              background: 'var(--surface-lowest)',
              border: '1px solid var(--outline-variant)',
              borderRadius: 'var(--radius-md)',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            }}
          >
            <h3 style={{ fontSize: '1.2rem' }}>Store Contact Details</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Phone size={18} color="var(--secondary)" />
              <span><strong>Phone:</strong> +92 300 4567890</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Mail size={18} color="var(--secondary)" />
              <span><strong>Email:</strong> sales@alsyedelectronics.pk</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
              <MapPin size={18} color="var(--secondary)" style={{ marginTop: '3px' }} />
              <span><strong>Store Location:</strong> Shop #14, Hall Road Electronics Market, Lahore, Pakistan</span>
            </div>

            <a
              href="https://wa.me/923004567890?text=Assalam-o-Alaikum%20Al_syed%20Electronics"
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp"
              style={{ alignSelf: 'flex-start', marginTop: '6px' }}
            >
              <MessageCircle size={17} /> Chat on WhatsApp
            </a>
          </div>

          <div
            style={{
              background: 'var(--surface-lowest)',
              border: '1px solid var(--outline-variant)',
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
              minHeight: '240px',
            }}
          >
            <iframe
              title="Al_syed Electronics Location Map"
              src="https://maps.google.com/maps?q=Hall%20Road%20Lahore%20Pakistan&t=&z=14&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="250"
              style={{ border: 0, display: 'block' }}
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
