// src/components/storefront/ProductModal.tsx
'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { X, ShoppingBag, MessageCircle } from 'lucide-react';
import { useCart } from '@/components/cart/CartProvider';
import type { Product } from '@/types/database';
import { productImage } from '@/lib/productImage';
import { SOCIAL } from '@/lib/shop';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

const categoryLabel: Record<string, string> = {
  toys: 'Toys',
  decor: 'Decor',
  entertainment: 'Games',
};

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cart = useCart();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (product && !dialog.open) dialog.showModal();
    if (!product && dialog.open) dialog.close();
  }, [product]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => onClose();
    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  // A tap on the dimmed backdrop lands on the <dialog> itself
  const onBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) dialogRef.current?.close();
  };

  const inCart = product ? cart.items.find((i) => i.id === product.id)?.qty ?? 0 : 0;
  const canBuy = !!product && product.is_available && product.stock_quantity > 0;

  function addToCart() {
    if (!product) return;
    cart.add({
      id: product.id,
      name: product.name,
      price: product.price,
      image: productImage(product),
      stock: product.stock_quantity,
    });
    dialogRef.current?.close();
    cart.open();
  }

  return (
    <dialog
      ref={dialogRef}
      onClick={onBackdropClick}
      aria-labelledby="modal-product-name"
      className="m-0 mt-auto w-full sm:m-auto sm:w-[min(36rem,calc(100%-2rem))]"
    >
      {product && (
        <div className="animate-sheet flex max-h-[92svh] flex-col overflow-hidden rounded-t-[1.75rem] bg-white sm:animate-fade-in sm:rounded-[1.75rem]">
          {/* Grab handle (mobile) */}
          <div className="flex justify-center pt-2.5 sm:hidden" aria-hidden="true">
            <span className="h-1.5 w-10 rounded-full bg-line" />
          </div>

          <div className="overflow-y-auto overscroll-contain">
            <div className="relative mx-3 mt-2 aspect-[4/3] overflow-hidden rounded-2xl bg-bed sm:mx-4 sm:mt-4">
              <Image
                src={productImage(product)}
                alt={product.name}
                fill
                sizes="(max-width: 640px) 100vw, 576px"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="absolute top-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-ink shadow-card"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="px-5 pt-5 pb-4 sm:px-6">
              <p className="text-sm font-semibold text-sprout">
                {categoryLabel[product.category] ?? product.category}
              </p>
              <h2
                id="modal-product-name"
                className="mt-1 font-display text-2xl font-extrabold text-ink sm:text-3xl"
              >
                {product.name}
              </h2>
              <p className="mt-2 font-display text-2xl font-extrabold text-ink">
                ${product.price.toFixed(2)}
              </p>

              <p className="mt-4 leading-relaxed text-ink-soft">{product.description}</p>

              <p className="mt-4 text-sm font-semibold">
                {!product.is_available ? (
                  <span className="text-ink-soft">Sold out right now. Message us to ask about a reprint.</span>
                ) : product.stock_quantity > 0 && product.stock_quantity <= 5 ? (
                  <span className="text-coral-ink">Only {product.stock_quantity} left</span>
                ) : (
                  <span className="text-sprout">In stock</span>
                )}
              </p>
            </div>
          </div>

          {/* Actions stay visible at the bottom of the sheet */}
          <div className="flex gap-3 border-t border-line bg-white px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-6 sm:pb-5">
            <a
              href={SOCIAL.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full border-2 border-ink px-4 font-bold text-ink hover:bg-bed"
              aria-label="Message us on Facebook"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span className="hidden sm:inline">Message us</span>
            </a>
            <button
              type="button"
              onClick={addToCart}
              disabled={!canBuy || inCart >= product.stock_quantity}
              className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-sprout px-5 font-bold text-white hover:bg-sprout-dark active:scale-[0.98] disabled:bg-line disabled:text-ink-soft"
            >
              <ShoppingBag className="h-5 w-5" aria-hidden="true" />
              {!canBuy ? 'Sold out' : inCart >= product.stock_quantity ? 'All in your cart' : 'Add to cart'}
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
