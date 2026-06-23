import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('prabhu_cart') || '[]'); } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('prabhu_cart', JSON.stringify(items));
  }, [items]);

  const addItem = useCallback((product, variant = null, qty = 1) => {
    setItems(prev => {
      const key = `${product.id}-${variant?.id || 'default'}`;
      const existing = prev.find(i => i.key === key);
      if (existing) {
        return prev.map(i => i.key === key ? { ...i, quantity: i.quantity + qty } : i);
      }
      return [...prev, {
        key,
        productId: product.id,
        name: product.name,
        slug: product.slug,
        price: variant?.price || product.price,
        originalPrice: variant?.originalPrice || product.originalPrice,
        image: product.images?.[0] || product.image,
        variant: variant ? { id: variant.id, name: variant.name } : null,
        quantity: qty,
      }];
    });
  }, []);

  const removeItem = useCallback((key) => {
    setItems(prev => prev.filter(i => i.key !== key));
  }, []);

  const updateQuantity = useCallback((key, qty) => {
    if (qty < 1) return;
    setItems(prev => prev.map(i => i.key === key ? { ...i, quantity: qty } : i));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const itemCount = items.reduce((s, i) => s + i.quantity, 0);
  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const savings = items.reduce((s, i) => s + ((i.originalPrice || i.price) - i.price) * i.quantity, 0);

  const value = { items, addItem, removeItem, updateQuantity, clearCart, itemCount, subtotal, savings };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
