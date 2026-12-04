// src/components/cart/ClearCartOnMount.tsx
'use client';
import { useEffect } from 'react';
import { useCart } from './CartProvider';

/** Empties the cart once a paid order lands on the confirmation page. */
export default function ClearCartOnMount() {
  const { clear } = useCart();
  useEffect(() => {
    clear();
  }, [clear]);
  return null;
}
