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
  emoji: string;
}

export default function ProductGrid({
  products,
  category,
  title,
  subtitle,
  emoji,
}: ProductGridProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleSelect = useCallback((p: Product) => setSelectedProduct(p), []);
  const handleClose = useCallback(() => setSelectedProduct(null), []);

  const categoryProducts = products.filter((p) => p.category === category);

  return (
    <section
      id={category}
      className="py-20 px-4 sm:px-6 lg:px-8"
      aria-labelledby={`${category}-heading`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12">
          <span className="text-4xl mb-4 block">{emoji}</span>
          <h2
            id={`${category}-heading`}
            className="font-display text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3"
          >
            {title}
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">{subtitle}</p>
          <div className="mt-4 w-16 h-1.5 gradient-badge-green rounded-full mx-auto" aria-hidden="true" />
        </div>

        {/* Product grid */}
        {categoryProducts.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-5xl mb-4">{emoji}</p>
            <p className="text-gray-500 text-lg font-medium">
              New products coming soon!
            </p>
            <p className="text-gray-400 text-sm mt-1">
              Follow us on social media for updates.
            </p>
          </div>
        ) : (
          <ul
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            role="list"
            aria-label={`${title} products`}
          >
            {categoryProducts.map((product) => (
              <li key={product.id} className="animate-fade-in">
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
