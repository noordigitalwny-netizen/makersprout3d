// src/components/storefront/ProductGrid.tsx
'use client';
import { useState, useCallback } from 'react';
import ProductCard from './ProductCard';
import ProductModal from './ProductModal';
import type { Product, ProductCategory } from '@/types/database';

interface ProductGridProps {
  products: Product[];
  category: ProductCategory;
  title: string;
  subtitle: string;
  /** Alternate sections sit on the pale "print bed" background */
  tone?: 'white' | 'bed';
}

export default function ProductGrid({
  products,
  category,
  title,
  subtitle,
  tone = 'white',
}: ProductGridProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const handleSelect = useCallback((p: Product) => setSelectedProduct(p), []);
  const handleClose = useCallback(() => setSelectedProduct(null), []);

  const categoryProducts = products.filter((p) => p.category === category);

  return (
    <section
      id={category}
      className={`py-12 sm:py-16 ${tone === 'bed' ? 'bg-bed' : 'bg-white'}`}
      aria-labelledby={`${category}-heading`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6 flex items-end justify-between gap-4 sm:mb-8">
          <div>
            <h2
              id={`${category}-heading`}
              className="font-display text-3xl font-extrabold text-ink sm:text-4xl"
            >
              {title}
            </h2>
            <p className="mt-1.5 max-w-md text-ink-soft">{subtitle}</p>
          </div>
          {categoryProducts.length > 0 && (
            <p className="shrink-0 pb-1 text-sm font-semibold text-ink-soft">
              {categoryProducts.length} {categoryProducts.length === 1 ? 'item' : 'items'}
            </p>
          )}
        </div>

        {categoryProducts.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-line px-6 py-10 text-center">
            <p className="font-semibold text-ink">Nothing here yet</p>
            <p className="mt-1 text-sm text-ink-soft">
              New pieces are on the printer. Follow us on Instagram or Facebook to see them first.
            </p>
          </div>
        ) : (
          <ul className="grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4">
            {categoryProducts.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} onSelect={handleSelect} />
              </li>
            ))}
          </ul>
        )}
      </div>

      <ProductModal product={selectedProduct} onClose={handleClose} />
    </section>
  );
}
