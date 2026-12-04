// src/lib/productImage.ts
// Picks the image for a product: its own photo if it has one, otherwise the
// closest matching stock photo from /public so cards never look broken.
import type { Product } from '@/types/database';

const byKeyword: [RegExp, string][] = [
  [/castle/i, '/product-castle.jpg'],
  [/vase/i, '/product-vase.jpg'],
];

const byCategory: Record<string, string> = {
  toys: '/product-toys.jpg',
  decor: '/product-decor.jpg',
  entertainment: '/product-entertainment.jpg',
};

export function productImage(product: Pick<Product, 'image_url' | 'name' | 'category'>): string {
  if (product.image_url) return product.image_url;
  const match = byKeyword.find(([re]) => re.test(product.name));
  if (match) return match[1];
  return byCategory[product.category] ?? '/hero-banner.jpg';
}
