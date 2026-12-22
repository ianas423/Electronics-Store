import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Package,
  Layers,
  CheckCircle2,
  ShoppingBag,
  Plus,
  Search,
  Edit3,
  Trash2,
  Store,
  Lock,
  Eye,
  EyeOff,
  LogOut,
  UploadCloud,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES, BRANDS, formatPKR } from '../data/products';

const EMPTY_FORM = {
  id: null,
  name: '',
  brand: 'Kenwood',
  categoryId: 'electric-kettles',
  price: '',
  oldPrice: '',
  stockCount: '15',
  image: 'images/products/kettle_front.jpg',
  gallery: ['images/products/kettle_front.jpg'],
  shortDesc: '',
  inStock: true,
};

function compressImageToDataUrl(file, maxWidth = 720, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = reject;
      img.src = ev.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function AdminDashboardPage() {
  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    orders,
    updateOrderStatus,
    adminAuthenticated,
    loginAdmin,
    lockAdmin,
    logoutAdmin,
    notify,
  } = useStore();

  const [tab, setTab] = useState('catalog');
  const [search, setSearch] = useState('');
  const [form, setForm] = useState(EMPTY_FORM);
  const [adminUser, setAdminUser] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Auto-lock Admin Panel immediately whenever the user leaves /admin
  useEffect(() => {
    return () => {
      lockAdmin();
    };
  }, []);

  if (!adminAuthenticated) {
    return (
      <div className="container" style={{ paddingTop: '56px', paddingBottom: '48px' }}>
        <div
          style={{
            maxWidth: '440px',
            margin: '0 auto',
            background: 'var(--surface-lowest)',
            border: '1px solid var(--outline-variant)',
            borderRadius: 'var(--radius-lg)',
            padding: '32px',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: '22px' }}>
            <div
              style={{
                width: '54px',
                height: '54px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--primary)',
                color: '#FFFFFF',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '12px',
              }}
            >
              <Lock size={24} />
            </div>
            <h1 style={{ fontSize: '1.55rem', marginBottom: '6px' }}>Admin Panel Login</h1>
            <p style={{ fontSize: '0.88rem', color: 'var(--on-surface-variant)' }}>
              Enter your Al_syed Electronics administrator credentials to manage products &amp; orders.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setLoginError('');
              const ok = loginAdmin(adminUser, adminPass);
              if (ok) {
                setAdminUser('');
                setAdminPass('');
              } else {
                setLoginError('Invalid username or password. Please try again.');
              }
            }}
          >
            <div className="form-group">
              <label className="form-label">Admin Username / Email</label>
              <input
                type="text"
                className="form-control"
                value={adminUser}
                onChange={(e) => setAdminUser(e.target.value)}
                placeholder="Enter admin username"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Admin Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPass ? 'text' : 'password'}
                  className="form-control"
                  value={adminPass}
                  onChange={(e) => setAdminPass(e.target.value)}
                  placeholder="Enter admin password"
                  style={{ paddingRight: '42px' }}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  aria-label="Toggle password visibility"
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--on-surface-variant)',
                  }}
                >
                  {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            {loginError && (
              <div
                style={{
                  background: 'var(--error-bg)',
                  color: 'var(--error)',
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-default)',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  marginBottom: '12px',
                }}
              >
                {loginError}
              </div>
            )}

            <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: '8px' }}>
              <Lock size={16} /> Unlock Admin Panel
            </button>
          </form>
        </div>
      </div>
    );
  }

  const inStockCount = products.filter((p) => p.inStock).length;

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  );

  const startEdit = (product) => {
    const prodGallery =
      Array.isArray(product.gallery) && product.gallery.length > 0
        ? product.gallery
        : [product.image];
    setForm({
      id: product.id,
      name: product.name,
      brand: product.brand,
      categoryId: product.categoryId,
      price: String(product.price),
      oldPrice: String(product.oldPrice || ''),
      stockCount: String(product.stockCount ?? 10),
      image: prodGallery[0],
      gallery: prodGallery,
      shortDesc: product.shortDesc || '',
      inStock: product.inStock,
    });
    setTab('catalog');
  };

  const resetForm = () => setForm(EMPTY_FORM);

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    try {
      const compressed = await Promise.all(files.map((f) => compressImageToDataUrl(f)));
      setForm((prev) => {
        const merged = [...(prev.gallery || []), ...compressed].slice(0, 5);
        return {
          ...prev,
          image: merged[0],
          gallery: merged,
        };
      });
      notify(`Uploaded ${compressed.length} photo(s) successfully!`, 'success');
    } catch {
      notify('Could not read one of the selected image files.', 'error');
    }
    e.target.value = '';
  };

  const removeGalleryImage = (idx) => {
    setForm((prev) => {
      const next = (prev.gallery || []).filter((_, i) => i !== idx);
      return {
        ...prev,
        gallery: next,
        image: next[0] || '',
      };
    });
  };

  const setAsMainImage = (idx) => {
    setForm((prev) => {
      const list = [...(prev.gallery || [])];
      const [chosen] = list.splice(idx, 1);
      const next = [chosen, ...list];
      return {
        ...prev,
        gallery: next,
        image: chosen,
      };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.price) {
      notify('Please enter product name and price in PKR.', 'error');
      return;
    }

    const catObj = CATEGORIES.find((c) => c.id === form.categoryId) || CATEGORIES[0];
    const priceNum = Number(form.price);
    const oldPriceNum = Number(form.oldPrice) || Math.round(priceNum * 1.15);
    const discount =
      oldPriceNum > priceNum
        ? Math.round(((oldPriceNum - priceNum) / oldPriceNum) * 100)
        : 0;

    const finalGallery =
      form.gallery && form.gallery.length > 0
        ? form.gallery
        : [form.image || 'images/products/kettle_front.jpg'];

    const payload = {
      name: form.name.trim(),
      brand: form.brand,
      categoryId: catObj.id,
      category: catObj.name,
      price: priceNum,
      oldPrice: oldPriceNum,
      discount,
      stockCount: Number(form.stockCount) || 0,
      inStock: form.inStock && Number(form.stockCount) > 0,
      image: finalGallery[0],
      gallery: finalGallery,
      shortDesc: form.shortDesc.trim() || `Original ${form.brand} ${form.name.trim()} with official warranty.`,
    };

    if (form.id) {
      updateProduct(form.id, payload);
    } else {
      addProduct(payload);
    }
    resetForm();
  };

  return (
    <div className="container" style={{ paddingTop: '32px' }}>
      {/* Top Bar */}
      <div className="section-header" style={{ marginBottom: '26px' }}>
        <div>
          <span className="badge badge-blue" style={{ marginBottom: '8px' }}>
            Catalog Manager &bull; Admin Panel
          </span>
          <h1 className="section-title" style={{ fontSize: '1.9rem' }}>
            Product &amp; Inventory Management
          </h1>
          <p className="section-subtitle">
            Manage Al_syed Electronics products, PKR pricing, stock levels, and customer orders
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <Link to="/" className="btn btn-outline btn-sm">
            <Store size={15} /> View Storefront
          </Link>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => {
              resetForm();
              setTab('catalog');
            }}
          >
            <Plus size={15} /> Add New Product
          </button>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            style={{ color: 'var(--error)' }}
            onClick={logoutAdmin}
          >
            <LogOut size={15} /> Lock / Logout
          </button>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: '18px',
          marginBottom: '28px',
        }}
      >
        <div
          style={{
            background: 'var(--surface-lowest)',
            border: '1px solid var(--outline-variant)',
            borderRadius: 'var(--radius-md)',
            padding: '20px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--on-surface-variant)', fontSize: '0.84rem', fontWeight: 600 }}>
            <span>Total Products</span>
            <Package size={18} color="var(--secondary)" />
          </div>
          <div style={{ fontSize: '1.85rem', fontWeight: 700, margin: '6px 0 2px', color: 'var(--primary)' }}>
            {products.length}
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--on-surface-variant)' }}>Active catalog items</div>
        </div>

        <div
          style={{
            background: 'var(--surface-lowest)',
            border: '1px solid var(--outline-variant)',
            borderRadius: 'var(--radius-md)',
            padding: '20px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--on-surface-variant)', fontSize: '0.84rem', fontWeight: 600 }}>
            <span>Categories</span>
            <Layers size={18} color="var(--secondary)" />
          </div>
          <div style={{ fontSize: '1.85rem', fontWeight: 700, margin: '6px 0 2px', color: 'var(--primary)' }}>
            {CATEGORIES.length}
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--on-surface-variant)' }}>Storefront departments</div>
        </div>

        <div
          style={{
            background: 'var(--surface-lowest)',
            border: '1px solid var(--outline-variant)',
            borderRadius: 'var(--radius-md)',
            padding: '20px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--on-surface-variant)', fontSize: '0.84rem', fontWeight: 600 }}>
            <span>In Stock</span>
            <CheckCircle2 size={18} color="var(--success)" />
          </div>
          <div style={{ fontSize: '1.85rem', fontWeight: 700, margin: '6px 0 2px', color: 'var(--success)' }}>
            {inStockCount}
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--on-surface-variant)' }}>Ready for delivery</div>
        </div>

        <div
          style={{
            background: 'var(--surface-lowest)',
            border: '1px solid var(--outline-variant)',
            borderRadius: 'var(--radius-md)',
            padding: '20px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--on-surface-variant)', fontSize: '0.84rem', fontWeight: 600 }}>
            <span>Customer Orders</span>
            <ShoppingBag size={18} color="var(--secondary)" />
          </div>
          <div style={{ fontSize: '1.85rem', fontWeight: 700, margin: '6px 0 2px', color: 'var(--primary)' }}>
            {orders.length}
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--on-surface-variant)' }}>COD &amp; Bank Transfer</div>
        </div>
      </div>

      {/* Tab Switcher */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '22px' }}>
        <button
          type="button"
          className={`btn btn-sm ${tab === 'catalog' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setTab('catalog')}
        >
          Product Catalog ({products.length})
        </button>
        <button
          type="button"
          className={`btn btn-sm ${tab === 'orders' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setTab('orders')}
        >
          Customer Orders ({orders.length})
        </button>
      </div>

      {tab === 'catalog' ? (
        <div className="checkout-layout">
          {/* Inventory Table */}
          <div
            style={{
              background: 'var(--surface-lowest)',
              border: '1px solid var(--outline-variant)',
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                padding: '16px 20px',
                borderBottom: '1px solid var(--outline-variant)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '12px',
                flexWrap: 'wrap',
              }}
            >
              <h2 style={{ fontSize: '1.15rem' }}>Catalog Inventory</h2>
              <div style={{ position: 'relative', minWidth: '230px' }}>
                <input
                  type="search"
                  className="form-control"
                  placeholder="Filter products..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  style={{ paddingLeft: '34px' }}
                />
                <Search
                  size={15}
                  style={{ position: 'absolute', left: '11px', top: '50%', transform: 'translateY(-50%)', color: 'var(--outline)' }}
                />
              </div>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
                <thead style={{ background: 'var(--surface-low)', borderBottom: '1px solid var(--outline-variant)' }}>
                  <tr>
                    <th style={{ padding: '12px 16px' }}>Product</th>
                    <th style={{ padding: '12px 16px' }}>Category</th>
                    <th style={{ padding: '12px 16px' }}>Price</th>
                    <th style={{ padding: '12px 16px' }}>Stock</th>
                    <th style={{ padding: '12px 16px', textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map((p) => (
                    <tr key={p.id} style={{ borderBottom: '1px solid var(--surface-low)' }}>
                      <td style={{ padding: '12px 16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <img
                            src={p.image}
                            alt={p.name}
                            style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '6px' }}
                          />
                          <div>
                            <div style={{ fontWeight: 700, color: 'var(--primary)' }}>{p.name}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--on-surface-variant)' }}>{p.brand}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: '12px 16px' }}>{p.category}</td>
                      <td className="mono" style={{ padding: '12px 16px', fontWeight: 700 }}>
                        {formatPKR(p.price)}
                      </td>
                      <td style={{ padding: '12px 16px' }}>
                        {p.inStock ? (
                          <span className="badge badge-success">In Stock ({p.stockCount})</span>
                        ) : (
                          <span className="badge badge-error">Out of Stock</span>
                        )}
                      </td>
                      <td style={{ padding: '12px 16px', textAlign: 'right' }}>
                        <div style={{ display: 'inline-flex', gap: '8px' }}>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => startEdit(p)}
                            title="Edit Product"
                          >
                            <Edit3 size={14} />
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            style={{ color: 'var(--error)' }}
                            onClick={() => {
                              if (window.confirm(`Delete "${p.name}"?`)) {
                                deleteProduct(p.id);
                              }
                            }}
                            title="Delete Product"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Add / Edit Product Form */}
          <form onSubmit={handleSubmit} className="summary-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', paddingBottom: '12px', borderBottom: '1px solid var(--surface-low)' }}>
              <h2 style={{ fontSize: '1.15rem' }}>{form.id ? 'Edit Product' : 'Add New Product'}</h2>
              {form.id && (
                <button type="button" onClick={resetForm} style={{ fontSize: '0.8rem', color: 'var(--secondary)', fontWeight: 600 }}>
                  Cancel Edit
                </button>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Product Name *</label>
              <input
                type="text"
                className="form-control"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Kenwood Electric Kettle 1.8L"
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div className="form-group">
                <label className="form-label">Brand</label>
                <select
                  className="form-control"
                  value={form.brand}
                  onChange={(e) => setForm({ ...form, brand: e.target.value })}
                >
                  {BRANDS.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Category</label>
                <select
                  className="form-control"
                  value={form.categoryId}
                  onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div className="form-group">
                <label className="form-label">Price (PKR) *</label>
                <input
                  type="number"
                  className="form-control"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  placeholder="5850"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Old Price (PKR)</label>
                <input
                  type="number"
                  className="form-control"
                  value={form.oldPrice}
                  onChange={(e) => setForm({ ...form, oldPrice: e.target.value })}
                  placeholder="6900"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Stock Count</label>
              <input
                type="number"
                className="form-control"
                value={form.stockCount}
                onChange={(e) => setForm({ ...form, stockCount: e.target.value })}
              />
            </div>

            {/* Real Multi-Image Uploader */}
            <div className="form-group">
              <label className="form-label">Product Images (Upload up to 5 photos)</label>
              <label
                style={{
                  border: '2px dashed var(--outline-variant)',
                  borderRadius: 'var(--radius-md)',
                  padding: '18px 14px',
                  background: 'var(--surface-low)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '6px',
                  cursor: 'pointer',
                  textAlign: 'center',
                }}
              >
                <UploadCloud size={26} color="var(--secondary)" />
                <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--primary)' }}>
                  Click to Upload Product Photos
                </span>
                <span style={{ fontSize: '0.75rem', color: 'var(--on-surface-variant)' }}>
                  JPG, PNG, WEBP &bull; Multiple selection supported ({(form.gallery || []).length}/5)
                </span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  style={{ display: 'none' }}
                />
              </label>

              {form.gallery && form.gallery.length > 0 && (
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(5, 1fr)',
                    gap: '8px',
                    marginTop: '10px',
                  }}
                >
                  {form.gallery.map((imgSrc, idx) => (
                    <div
                      key={idx}
                      style={{
                        position: 'relative',
                        aspectRatio: '1 / 1',
                        borderRadius: '8px',
                        overflow: 'hidden',
                        border: idx === 0 ? '2px solid var(--secondary)' : '1px solid var(--outline-variant)',
                      }}
                    >
                      <img
                        src={imgSrc}
                        alt={`Preview ${idx + 1}`}
                        onClick={() => setAsMainImage(idx)}
                        title={idx === 0 ? 'Main photo' : 'Click to set as main photo'}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', cursor: 'pointer' }}
                      />
                      <button
                        type="button"
                        onClick={() => removeGalleryImage(idx)}
                        title="Remove image"
                        style={{
                          position: 'absolute',
                          top: '2px',
                          right: '2px',
                          width: '18px',
                          height: '18px',
                          borderRadius: '50%',
                          background: 'rgba(0,0,0,0.72)',
                          color: '#FFFFFF',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <X size={11} />
                      </button>
                      {idx === 0 && (
                        <span
                          style={{
                            position: 'absolute',
                            bottom: 0,
                            left: 0,
                            right: 0,
                            background: 'var(--secondary)',
                            color: '#FFFFFF',
                            fontSize: '0.62rem',
                            fontWeight: 700,
                            textAlign: 'center',
                            padding: '1px 0',
                          }}
                        >
                          MAIN
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea
                rows={3}
                className="form-control"
                value={form.shortDesc}
                onChange={(e) => setForm({ ...form, shortDesc: e.target.value })}
                placeholder="Key specifications & warranty..."
              />
            </div>

            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.86rem', fontWeight: 600, marginBottom: '16px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={form.inStock}
                onChange={(e) => setForm({ ...form, inStock: e.target.checked })}
              />
              Available In Stock
            </label>

            <button type="submit" className="btn btn-primary btn-block">
              {form.id ? 'Save Product Changes' : 'Add Product to Store'}
            </button>
          </form>
        </div>
      ) : (
        /* Orders Tab */
        <div
          style={{
            background: 'var(--surface-lowest)',
            border: '1px solid var(--outline-variant)',
            borderRadius: 'var(--radius-md)',
            overflow: 'hidden',
          }}
        >
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
              <thead style={{ background: 'var(--surface-low)', borderBottom: '1px solid var(--outline-variant)' }}>
                <tr>
                  <th style={{ padding: '14px 16px' }}>Order ID</th>
                  <th style={{ padding: '14px 16px' }}>Customer</th>
                  <th style={{ padding: '14px 16px' }}>Payment</th>
                  <th style={{ padding: '14px 16px' }}>Total</th>
                  <th style={{ padding: '14px 16px' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id} style={{ borderBottom: '1px solid var(--surface-low)' }}>
                    <td className="mono" style={{ padding: '14px 16px', fontWeight: 700 }}>{o.id}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <strong>{o.customer?.fullName}</strong>
                      <div style={{ fontSize: '0.78rem', color: 'var(--on-surface-variant)' }}>
                        {o.customer?.city} &bull; {o.customer?.phone}
                      </div>
                    </td>
                    <td style={{ padding: '14px 16px' }}>{o.paymentMethod}</td>
                    <td className="mono" style={{ padding: '14px 16px', fontWeight: 700 }}>{formatPKR(o.total)}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <select
                        className="form-control"
                        style={{ width: 'auto', padding: '6px 10px' }}
                        value={o.status}
                        onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                      >
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
