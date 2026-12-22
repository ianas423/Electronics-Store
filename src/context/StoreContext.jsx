import React, { createContext, useContext, useEffect, useState } from 'react';
import { PRODUCTS as INITIAL_PRODUCTS } from '../data/products';

const StoreContext = createContext(null);

const PRODUCTS_KEY = 'alsyed_products_v2';
const CART_KEY = 'alsyed_cart_v1';
const WISHLIST_KEY = 'alsyed_wishlist_v1';
const ORDERS_KEY = 'alsyed_orders_v1';
const USER_KEY = 'alsyed_user_v1';

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(PRODUCTS_KEY));
      return Array.isArray(saved) && saved.length > 0 ? saved : INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(WISHLIST_KEY)) || [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState(() => {
    try {
      return (
        JSON.parse(localStorage.getItem(ORDERS_KEY)) || [
          {
            id: 'ORD-2026-841',
            date: '2026-12-18',
            status: 'Delivered',
            paymentMethod: 'Cash on Delivery',
            total: 17350,
            items: [
              { id: 'kenwood-kettle-18l', name: 'Kenwood Electric Kettle 1.8L', price: 5850, qty: 1 },
              { id: 'starx-tandoor', name: 'Starx Electric Tandoor', price: 11500, qty: 1 },
            ],
            customer: {
              fullName: 'Saad Mahmood',
              city: 'Lahore',
              phone: '0300-1234567',
            },
          },
        ]
      );
    } catch {
      return [];
    }
  });

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(USER_KEY)) || null;
    } catch {
      return null;
    }
  });

  const [adminAuthenticated, setAdminAuthenticated] = useState(false);

  const [toasts, setToasts] = useState([]);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
    else localStorage.removeItem(USER_KEY);
  }, [user]);

  const notify = (message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  // Admin Product CRUD
  const addProduct = (productData) => {
    const galleryList =
      Array.isArray(productData.gallery) && productData.gallery.length > 0
        ? productData.gallery
        : [productData.image];
    const newProd = {
      ...productData,
      id: productData.id || `prod-${Date.now()}`,
      sku: productData.sku || `AS-${Math.floor(1000 + Math.random() * 9000)}`,
      rating: 4.8,
      reviewsCount: 0,
      image: galleryList[0],
      gallery: galleryList,
      specs: productData.specs || { Warranty: '1 Year Official Warranty' },
      reviews: [],
    };
    setProducts((prev) => [newProd, ...prev]);
    notify(`Added "${newProd.name}" to catalog.`, 'success');
    return newProd;
  };

  const updateProduct = (id, updatedFields) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updatedFields } : p))
    );
    notify('Product updated successfully.', 'success');
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    notify('Product deleted from catalog.', 'success');
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
    notify(`Order ${orderId} marked as ${newStatus}.`, 'success');
  };

  const addToCart = (product, qty = 1) => {
    if (!product.inStock) {
      notify(`${product.name} is currently out of stock.`, 'error');
      return;
    }
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...prev, { ...product, qty }];
    });
    notify(`Added "${product.name}" to your cart.`, 'success');
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
    notify('Item removed from cart.', 'success');
  };

  const updateCartQty = (productId, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === productId ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.includes(product.id);
      if (exists) {
        notify(`Removed "${product.name}" from wishlist.`, 'success');
        return prev.filter((id) => id !== product.id);
      }
      notify(`Saved "${product.name}" to wishlist.`, 'success');
      return [...prev, product.id];
    });
  };

  const placeOrder = (customerData, paymentMethod) => {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const shipping = subtotal >= 15000 || subtotal === 0 ? 0 : 250;
    const total = subtotal + shipping;

    const newOrder = {
      id: `ORD-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
      date: new Date().toISOString().split('T')[0],
      status: 'Processing',
      paymentMethod,
      subtotal,
      shipping,
      total,
      items: cart.map((i) => ({ id: i.id, name: i.name, price: i.price, qty: i.qty, image: i.image })),
      customer: customerData,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    notify(`Order ${newOrder.id} placed successfully!`, 'success');
    return newOrder;
  };

  const loginDemo = (name, email) => {
    setUser({ name, email });
    notify(`Welcome back, ${name}!`, 'success');
  };

  const logoutDemo = () => {
    setUser(null);
    notify('Signed out of your account.', 'success');
  };

  const loginAdmin = (username, password) => {
    const cleanUser = (username || '').trim().toLowerCase();
    const cleanPass = (password || '').trim();
    const validUser = cleanUser === 'admin';
    const validPass = cleanPass === 'anas@123';

    if (validUser && validPass) {
      setAdminAuthenticated(true);
      notify('Admin login successful. Welcome to Catalog Manager!', 'success');
      return true;
    }
    notify('Incorrect admin username or password.', 'error');
    return false;
  };

  const lockAdmin = () => {
    setAdminAuthenticated(false);
  };

  const logoutAdmin = () => {
    setAdminAuthenticated(false);
    notify('Locked Admin Panel & signed out.', 'success');
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <StoreContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        updateOrderStatus,
        cart,
        cartCount,
        cartSubtotal,
        wishlist,
        wishlistProducts,
        orders,
        user,
        adminAuthenticated,
        loginAdmin,
        lockAdmin,
        logoutAdmin,
        toasts,
        quickViewProduct,
        setQuickViewProduct,
        sidebarCollapsed,
        setSidebarCollapsed,
        mobileMenuOpen,
        setMobileMenuOpen,
        notify,
        addToCart,
        removeFromCart,
        updateCartQty,
        clearCart,
        toggleWishlist,
        placeOrder,
        loginDemo,
        logoutDemo,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
