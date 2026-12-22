import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Banknote, Landmark, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPKR } from '../data/products';

export default function CheckoutPage() {
  const { cart, cartSubtotal, placeOrder, notify } = useStore();
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: 'Lahore',
  });
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [errors, setErrors] = useState({});
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const shipping = cartSubtotal >= 15000 || cartSubtotal === 0 ? 0 : 250;
  const total = cartSubtotal + shipping;

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required.';
    if (!/^03\d{2}-?\d{7}$|^\+92\d{10}$/.test(form.phone.replace(/\s+/g, ''))) {
      next.phone = 'Enter a valid Pakistani phone number (e.g. 0300-1234567).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (form.address.trim().length < 10) {
      next.address = 'Please provide your complete street and house address.';
    }
    if (!form.city.trim()) next.city = 'City is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      notify('Please fix the highlighted checkout fields.', 'error');
      return;
    }
    const order = placeOrder(form, paymentMethod);
    setConfirmedOrder(order);
  };

  if (confirmedOrder) {
    return (
      <div className="container" style={{ paddingTop: '48px' }}>
        <div
          style={{
            background: 'var(--surface-lowest)',
            border: '1px solid var(--outline-variant)',
            borderRadius: 'var(--radius-lg)',
            padding: '44px 28px',
            maxWidth: '620px',
            margin: '0 auto',
            textAlign: 'center',
          }}
        >
          <CheckCircle2 size={54} color="var(--success)" style={{ margin: '0 auto 14px' }} />
          <h1 style={{ fontSize: '1.8rem', marginBottom: '8px' }}>Order Confirmed!</h1>
          <p style={{ color: 'var(--on-surface-variant)', marginBottom: '18px' }}>
            Thank you, <strong>{confirmedOrder.customer.fullName}</strong>. Your order{' '}
            <span className="mono" style={{ fontWeight: 700, color: 'var(--secondary)' }}>
              {confirmedOrder.id}
            </span>{' '}
            has been received.
          </p>
          <div
            style={{
              background: 'var(--surface-low)',
              borderRadius: 'var(--radius-md)',
              padding: '16px',
              textAlign: 'left',
              fontSize: '0.9rem',
              marginBottom: '22px',
            }}
          >
            <div><strong>Payment Method:</strong> {confirmedOrder.paymentMethod}</div>
            <div><strong>Delivery City:</strong> {confirmedOrder.customer.city}</div>
            <div><strong>Total Amount:</strong> <span className="mono">{formatPKR(confirmedOrder.total)}</span></div>
          </div>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/orders" className="btn btn-primary">View My Orders</Link>
            <Link to="/shop" className="btn btn-outline">Continue Shopping</Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="container" style={{ paddingTop: '48px', textAlign: 'center' }}>
        <h2>Your cart is empty</h2>
        <p style={{ color: 'var(--on-surface-variant)', margin: '8px 0 18px' }}>
          Add appliances to your cart before proceeding to checkout.
        </p>
        <Link to="/shop" className="btn btn-primary">Browse Products</Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '32px' }}>
      <h1 style={{ fontSize: '1.85rem', marginBottom: '22px' }}>Checkout</h1>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px',
          alignItems: 'start',
        }}
      >
        <form
          onSubmit={handleSubmit}
          style={{
            gridColumn: 'span 2',
            background: 'var(--surface-lowest)',
            border: '1px solid var(--outline-variant)',
            borderRadius: 'var(--radius-md)',
            padding: '24px',
          }}
        >
          <h3 style={{ fontSize: '1.15rem', marginBottom: '16px' }}>Customer &amp; Delivery Details</h3>

          <div className="form-group">
            <label className="form-label">Customer Full Name *</label>
            <input
              type="text"
              className="form-control"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              placeholder="e.g. Muhammad Ali"
            />
            {errors.fullName && <span className="form-error">{errors.fullName}</span>}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
            <div className="form-group">
              <label className="form-label">Phone Number *</label>
              <input
                type="tel"
                className="form-control"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="0300-1234567"
              />
              {errors.phone && <span className="form-error">{errors.phone}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Email Address *</label>
              <input
                type="email"
                className="form-control"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="name@example.com"
              />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Complete Delivery Address *</label>
            <textarea
              rows={3}
              className="form-control"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder="House #, Street #, Block / Sector, Nearest Landmark"
            />
            {errors.address && <span className="form-error">{errors.address}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">City *</label>
            <select
              className="form-control"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
            >
              <option value="Lahore">Lahore</option>
              <option value="Karachi">Karachi</option>
              <option value="Islamabad">Islamabad</option>
              <option value="Rawalpindi">Rawalpindi</option>
              <option value="Faisalabad">Faisalabad</option>
              <option value="Multan">Multan</option>
              <option value="Peshawar">Peshawar</option>
              <option value="Other">Other City</option>
            </select>
            {errors.city && <span className="form-error">{errors.city}</span>}
          </div>

          <h3 style={{ fontSize: '1.1rem', margin: '18px 0 12px' }}>Payment Method</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
            <label
              style={{
                border: paymentMethod === 'Cash on Delivery' ? '2px solid var(--secondary)' : '1px solid var(--outline-variant)',
                background: paymentMethod === 'Cash on Delivery' ? 'var(--secondary-container)' : 'var(--surface-lowest)',
                borderRadius: 'var(--radius-default)',
                padding: '14px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                cursor: 'pointer',
              }}
            >
              <input
                type="radio"
                name="payment"
                checked={paymentMethod === 'Cash on Delivery'}
                onChange={() => setPaymentMethod('Cash on Delivery')}
              />
              <Banknote size={20} color="var(--secondary)" />
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Cash on Delivery</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--on-surface-variant)' }}>Pay upon doorstep delivery</div>
              </div>
            </label>

            <label
              style={{
                border: paymentMethod === 'Bank Transfer' ? '2px solid var(--secondary)' : '1px solid var(--outline-variant)',
                background: paymentMethod === 'Bank Transfer' ? 'var(--secondary-container)' : 'var(--surface-lowest)',
                borderRadius: 'var(--radius-default)',
                padding: '14px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                cursor: 'pointer',
              }}
            >
              <input
                type="radio"
                name="payment"
                checked={paymentMethod === 'Bank Transfer'}
                onChange={() => setPaymentMethod('Bank Transfer')}
              />
              <Landmark size={20} color="var(--secondary)" />
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Bank Transfer</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--on-surface-variant)' }}>Meezan / HBL / IBFT</div>
              </div>
            </label>
          </div>

          <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: '22px' }}>
            <ShieldCheck size={18} /> Confirm &amp; Place Order ({formatPKR(total)})
          </button>
        </form>

        {/* Order Summary */}
        <aside
          style={{
            background: 'var(--surface-lowest)',
            border: '1px solid var(--outline-variant)',
            borderRadius: 'var(--radius-md)',
            padding: '22px',
          }}
        >
          <h3 style={{ fontSize: '1.15rem', marginBottom: '14px' }}>Order Summary</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '14px' }}>
            {cart.map((item) => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', gap: '10px' }}>
                <span>{item.name} &times; {item.qty}</span>
                <span className="mono" style={{ fontWeight: 600 }}>{formatPKR(item.price * item.qty)}</span>
              </div>
            ))}
          </div>

          <div style={{ borderTop: '1px solid var(--outline-variant)', paddingTop: '12px', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--on-surface-variant)' }}>Subtotal</span>
              <strong className="mono">{formatPKR(cartSubtotal)}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--on-surface-variant)' }}>Shipping</span>
              <strong className="mono">{shipping === 0 ? 'FREE' : formatPKR(shipping)}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.1rem', paddingTop: '8px', borderTop: '1px solid var(--surface-low)' }}>
              <strong>Total</strong>
              <strong className="mono" style={{ color: 'var(--secondary)' }}>{formatPKR(total)}</strong>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
