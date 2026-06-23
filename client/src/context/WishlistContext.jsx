import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('prabhu_wishlist') || '[]'); } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('prabhu_wishlist', JSON.stringify(items));
  }, [items]);

  const addItem = useCallback((product) => {
    setItems(prev => {
      if (prev.find(i => i.id === product.id)) return prev;
      return [...prev, {
        id: product.id,
        name: product.name,
        slug: product.slug,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.images?.[0] || product.image,
        category: product.category,
      }];
    });
  }, []);

  const removeItem = useCallback((productId) => {
    setItems(prev => prev.filter(i => i.id !== productId));
  }, []);

  const isInWishlist = useCallback((productId) => {
    return items.some(i => i.id === productId);
  }, [items]);

  const toggleItem = useCallback((product) => {
    if (isInWishlist(product.id)) removeItem(product.id);
    else addItem(product);
  }, [isInWishlist, addItem, removeItem]);

  const value = { items, addItem, removeItem, isInWishlist, toggleItem, count: items.length };

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
}
