// src/components/storefront/ProductModal.tsx
'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { X, ShoppingBag, ExternalLink, Package, Star } from 'lucide-react';
import type { Product } from '@/types/database';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

const categoryColors: Record<string, string> = {
  toys: 'text-primary-600 bg-primary-50',
  decor: 'text-amber-600 bg-amber-50',
  entertainment: 'text-secondary-600 bg-secondary-50',
};

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (product) {
      dialog.showModal();
    } else {
      dialog.close();
    }
  }, [product]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => onClose();
    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  const placeholderMap: Record<string, string> = {
    toys: '/product-toys.jpg',
    decor: '/product-decor.jpg',
    entertainment: '/product-entertainment.jpg',
  };

  if (!product) return <dialog ref={dialogRef} className="hidden" aria-hidden="true" />;

  const imageSrc = product.image_url || placeholderMap[product.category] || '/hero-banner.jpg';

  const etsySearchUrl = `https://www.etsy.com/shop/MakerSprout3D?search_query=${encodeURIComponent(product.name)}`;

  return (
    <dialog
      ref={dialogRef}
      id="product-detail-modal"
      className="w-full max-w-2xl mx-auto rounded-3xl overflow-hidden shadow-2xl p-0 animate-scale-in"
      aria-labelledby="modal-product-name"
      aria-describedby="modal-product-description"
    >
      <div className="bg-white max-h-[90svh] overflow-y-auto">
        {/* Header image */}
        <div className="relative aspect-video w-full bg-gray-100">
          <Image
            src={imageSrc}
            alt={product.name}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 672px) 100vw, 672px"
          />
          {/* Close button */}
          <button
            id="modal-close-btn"
            onClick={onClose}
            className="absolute top-4 right-4 glass w-10 h-10 rounded-full flex items-center justify-center shadow-md hover:bg-white transition-colors"
            aria-label="Close product details"
          >
            <X className="w-5 h-5 text-gray-700" />
          </button>
          {product.is_featured && (
            <div className="absolute bottom-4 left-4 flex items-center gap-1.5 gradient-badge-green text-white text-sm font-bold px-3 py-1.5 rounded-full shadow">
              <Star className="w-4 h-4 fill-white" />
              Featured Product
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8">
          {/* Category & availability */}
          <div className="flex items-center gap-2 mb-3">
            <span className={`capitalize text-xs font-bold px-3 py-1 rounded-full ${categoryColors[product.category] ?? 'bg-gray-100 text-gray-600'}`}>
              {product.category}
            </span>
            <span className={`text-xs font-bold px-3 py-1 rounded-full ${product.is_available ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
              {product.is_available ? '✓ In Stock' : '✗ Unavailable'}
            </span>
          </div>

          {/* Name & price */}
          <h2
            id="modal-product-name"
            className="font-display text-2xl sm:text-3xl font-extrabold text-gray-900 mb-2"
          >
            {product.name}
          </h2>
          <p className="font-display text-3xl font-extrabold text-primary-600 mb-4">
            ${product.price.toFixed(2)}
          </p>

          {/* Description */}
          <p
            id="modal-product-description"
            className="text-gray-600 leading-relaxed mb-6"
          >
            {product.description}
          </p>

          {/* Stock info */}
          {product.stock_quantity > 0 && (
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-6 bg-gray-50 rounded-xl px-4 py-3">
              <Package className="w-4 h-4 text-gray-400 flex-shrink-0" />
              <span>
                {product.stock_quantity <= 5
                  ? <strong className="text-secondary-600">{product.stock_quantity} remaining — order soon!</strong>
                  : <span><strong>{product.stock_quantity}</strong> available</span>
                }
              </span>
            </div>
          )}

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={etsySearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="modal-buy-on-etsy-btn"
              className="flex-1 flex items-center justify-center gap-2 bg-[#F56400] hover:bg-[#d95600] text-white font-bold px-6 py-3.5 rounded-2xl shadow-lg transition-all hover:shadow-xl active:scale-95"
            >
              <ShoppingBag className="w-5 h-5" />
              Buy on Etsy
            </a>
            <a
              href="https://www.facebook.com/MakerSprout3D"
              target="_blank"
              rel="noopener noreferrer"
              id="modal-contact-btn"
              className="flex-1 flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-800 font-semibold px-6 py-3.5 rounded-2xl border-2 border-gray-200 hover:border-primary-300 transition-all active:scale-95"
            >
              <ExternalLink className="w-4 h-4" />
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </dialog>
  );
}
