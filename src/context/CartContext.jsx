import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { SHIPPING_FEE } from '../data/products';

const CART_STORAGE_KEY = 'rallykit_cart_v1';

function readStoredCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) =>
        item &&
        typeof item.key === 'string' &&
        typeof item.name === 'string' &&
        typeof item.price === 'number' &&
        item.price > 0 &&
        Number.isInteger(item.quantity) &&
        item.quantity >= 1
    );
  } catch {
    return [];
  }
}

export function buildCartItemKey(item) {
  if (item.isCustom) {
    const c = item.customConfig || {};
    return [
      'custom-jersey',
      c.styleId,
      c.colorComboId,
      (c.teamName || '').trim().toUpperCase(),
      (c.playerName || '').trim().toUpperCase(),
      (c.jerseyNumber || '').trim(),
      item.size,
    ].join('::');
  }
  return `${item.productId}::${item.color}::${item.size}`;
}

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => readStoredCart());
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = useCallback((message, detail = '') => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now(), message, detail });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 3400);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast(null);
  }, []);

  const openCart = useCallback(() => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast(null);
    setIsCartOpen(true);
  }, []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const addToCart = useCallback(
    (payload) => {
      const qtyToAdd = Number.isInteger(payload.quantity) && payload.quantity > 0 ? payload.quantity : 1;
      const key = buildCartItemKey(payload);

      setItems((prev) => {
        const existingIndex = prev.findIndex((i) => i.key === key);
        if (existingIndex > -1) {
          return prev.map((entry, idx) =>
            idx === existingIndex
              ? { ...entry, quantity: Math.min(99, entry.quantity + qtyToAdd) }
              : entry
          );
        }
        return [
          ...prev,
          {
            ...payload,
            key,
            quantity: Math.min(99, qtyToAdd),
          },
        ];
      });

      showToast(
        `Added ${payload.name} to bag`,
        `${payload.color} · Size ${payload.size}`
      );
    },
    [showToast]
  );

  const updateQuantity = useCallback((key, delta) => {
    if (!Number.isInteger(delta) || delta === 0) return;
    setItems((prev) =>
      prev.map((item) => {
        if (item.key !== key) return item;
        const nextQty = Math.max(1, Math.min(99, item.quantity + delta));
        return { ...item, quantity: nextQty };
      })
    );
  }, []);

  const removeFromCart = useCallback((key) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const summary = useMemo(() => {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = items.length > 0 ? SHIPPING_FEE : 0;
    const total = subtotal + shipping;
    return { itemCount, subtotal, shipping, total };
  }, [items]);

  const value = useMemo(
    () => ({
      items,
      ...summary,
      isCartOpen,
      openCart,
      closeCart,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toast,
      showToast,
      dismissToast,
    }),
    [
      items,
      summary,
      isCartOpen,
      openCart,
      closeCart,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toast,
      showToast,
      dismissToast,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used inside a CartProvider');
  }
  return ctx;
}
