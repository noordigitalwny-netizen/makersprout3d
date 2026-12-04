// src/components/cart/CartProvider.tsx
// Cart state for the storefront. Saved in this browser (localStorage) so it
// survives refreshes. Prices here are for display only; checkout re-prices
// every item on the server from the database.
'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { SHOP, toCents, type Fulfillment } from '@/lib/shop';

export interface CartItem {
  id: string;
  name: string;
  priceCents: number;
  image: string;
  qty: number;
  maxQty: number;
}

interface CartContextValue {
  items: CartItem[];
  count: number;
  subtotalCents: number;
  fulfillment: Fulfillment;
  setFulfillment: (f: Fulfillment) => void;
  add: (item: { id: string; name: string; price: number; image: string; stock: number }) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = 'ms3d-cart-v1';

function load(): { items: CartItem[]; fulfillment: Fulfillment } {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { items: [], fulfillment: 'ship' };
    const parsed = JSON.parse(raw);
    const items = Array.isArray(parsed.items) ? parsed.items.filter((i: CartItem) => i && i.id && i.qty > 0) : [];
    return { items, fulfillment: parsed.fulfillment === 'pickup' ? 'pickup' : 'ship' };
  } catch {
    return { items: [], fulfillment: 'ship' };
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [fulfillment, setFulfillment] = useState<Fulfillment>('ship');
  const [isOpen, setIsOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Read the saved cart once, after the first render (localStorage is browser-only)
  useEffect(() => {
    const saved = load();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setItems(saved.items);
    setFulfillment(saved.fulfillment);
    setLoaded(true);
    // Coming back from a cancelled Stripe checkout: reopen the cart
    const url = new URL(window.location.href);
    if (url.searchParams.get('cart') === 'open') {
      setIsOpen(true);
      url.searchParams.delete('cart');
      window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    }
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, fulfillment }));
    } catch {
      // Private mode or storage full: the cart still works for this visit
    }
  }, [items, fulfillment, loaded]);

  const add = useCallback<CartContextValue['add']>((p) => {
    const maxQty = Math.max(1, Math.min(SHOP.maxQtyPerItem, p.stock || SHOP.maxQtyPerItem));
    setItems((prev) => {
      const existing = prev.find((i) => i.id === p.id);
      if (existing) {
        return prev.map((i) => (i.id === p.id ? { ...i, qty: Math.min(i.qty + 1, maxQty), maxQty } : i));
      }
      return [...prev, { id: p.id, name: p.name, priceCents: toCents(p.price), image: p.image, qty: 1, maxQty }];
    });
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setItems((prev) =>
      prev.flatMap((i) => {
        if (i.id !== id) return [i];
        const next = Math.min(Math.max(0, Math.round(qty)), i.maxQty);
        return next === 0 ? [] : [{ ...i, qty: next }];
      })
    );
  }, []);

  const remove = useCallback((id: string) => setItems((prev) => prev.filter((i) => i.id !== id)), []);
  const clear = useCallback(() => setItems([]), []);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((n, i) => n + i.qty, 0);
    const subtotalCents = items.reduce((n, i) => n + i.qty * i.priceCents, 0);
    return { items, count, subtotalCents, fulfillment, setFulfillment, add, setQty, remove, clear, isOpen, open, close };
  }, [items, fulfillment, add, setQty, remove, clear, isOpen, open, close]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}
