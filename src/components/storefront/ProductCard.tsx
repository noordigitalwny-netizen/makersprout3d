// src/components/storefront/ProductCard.tsx
'use client';
import Image from 'next/image';
import type { Product } from '@/types/database';
import { productImage } from '@/lib/productImage';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
}

export default function ProductCard({ product, onSelect }: ProductCardProps) {
  const lowStock = product.is_available && product.stock_quantity > 0 && product.stock_quantity <= 5;

  return (
    <button
      type="button"
      onClick={() => onSelect(product)}
      className="group flex h-full w-full flex-col text-left"
      aria-label={`${product.name}, $${product.price.toFixed(2)}. View details`}
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-bed">
        <Image
          src={productImage(product)}
          alt=""
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className={`object-cover transition-transform duration-500 group-hover:scale-[1.04] ${
            product.is_available ? '' : 'opacity-50 grayscale'
          }`}
        />
        {product.is_featured && product.is_available && (
          <span className="absolute top-2 left-2 rounded-full bg-butter px-2.5 py-1 text-xs font-bold text-ink">
            Featured
          </span>
        )}
        {!product.is_available && (
          <span className="absolute top-2 left-2 rounded-full bg-ink px-2.5 py-1 text-xs font-bold text-white">
            Sold out
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col pt-3">
        <h3 className="line-clamp-2 text-[0.95rem] leading-snug font-semibold text-ink sm:text-base">
          {product.name}
        </h3>
        <p className="mt-1 font-display text-lg font-extrabold text-ink">
          ${product.price.toFixed(2)}
        </p>
        {lowStock && (
          <p className="text-xs font-semibold text-coral-ink">Only {product.stock_quantity} left</p>
        )}
      </div>
    </button>
  );
}
