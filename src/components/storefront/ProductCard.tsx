// src/components/storefront/ProductCard.tsx
'use client';
import Image from 'next/image';
import { ShoppingCart, Tag, Star } from 'lucide-react';
import type { Product } from '@/types/database';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
}

const categoryColors: Record<string, string> = {
  toys: 'bg-primary-100 text-primary-700',
  decor: 'bg-amber-100 text-amber-700',
  entertainment: 'bg-secondary-100 text-secondary-700',
};

export default function ProductCard({ product, onSelect }: ProductCardProps) {
  const placeholderMap: Record<string, string> = {
    toys: '/product-toys.jpg',
    decor: '/product-decor.jpg',
    entertainment: '/product-entertainment.jpg',
  };

  const imageSrc = product.image_url || placeholderMap[product.category] || '/hero-banner.jpg';

  return (
    <article
      className="product-card bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover border border-gray-100 cursor-pointer group"
      onClick={() => onSelect(product)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onSelect(product)}
      aria-label={`View details for ${product.name}`}
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        <Image
          src={imageSrc}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.is_featured && (
            <span className="inline-flex items-center gap-1 gradient-badge-green text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
              <Star className="w-3 h-3 fill-white" />
              Featured
            </span>
          )}
          {!product.is_available && (
            <span className="bg-gray-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
              Sold Out
            </span>
          )}
        </div>
        {/* Category badge */}
        <span className={`absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${categoryColors[product.category] ?? 'bg-gray-100 text-gray-700'}`}>
          {product.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-display text-base font-bold text-gray-900 mb-1 line-clamp-1">
          {product.name}
        </h3>
        <p className="text-sm text-gray-500 line-clamp-2 mb-3 leading-relaxed">
          {product.description}
        </p>

        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="font-display text-xl font-extrabold text-primary-600">
              ${product.price.toFixed(2)}
            </p>
            {product.stock_quantity > 0 && product.stock_quantity <= 5 && (
              <p className="text-xs text-secondary-500 font-medium flex items-center gap-1">
                <Tag className="w-3 h-3" />
                Only {product.stock_quantity} left!
              </p>
            )}
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); onSelect(product); }}
            disabled={!product.is_available}
            className="flex items-center gap-1.5 bg-primary-500 hover:bg-primary-600 disabled:bg-gray-300 text-white text-sm font-semibold px-3 py-2 rounded-xl transition-all active:scale-95 disabled:cursor-not-allowed whitespace-nowrap"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="hidden sm:inline">Details</span>
          </button>
        </div>
      </div>
    </article>
  );
}
