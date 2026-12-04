// src/lib/shop.ts
// Shop-wide settings shared by the cart (browser) and checkout (server).
// Change the numbers here to change shipping; prices are in cents.

export const SHOP = {
  currency: 'usd',
  shipCountries: ['US'] as const,
  shippingFlatCents: 599, // standard shipping
  freeShippingMinCents: 5000, // free standard shipping at or above this subtotal
  shippingEstimateDays: { min: 3, max: 7 },
  maxQtyPerItem: 10,
  contactUrl: 'https://www.facebook.com/MakerSprout3D',
} as const;

export type Fulfillment = 'ship' | 'pickup';

export function shippingCents(subtotalCents: number, fulfillment: Fulfillment): number {
  if (fulfillment === 'pickup') return 0;
  return subtotalCents >= SHOP.freeShippingMinCents ? 0 : SHOP.shippingFlatCents;
}

export function toCents(dollars: number): number {
  return Math.round(dollars * 100);
}

export function formatMoney(cents: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
}
