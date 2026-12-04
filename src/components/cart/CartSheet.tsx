// src/components/cart/CartSheet.tsx
'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { X, Minus, Plus, Trash2, Truck, Store, Loader, Lock, AlertCircle } from 'lucide-react';
import { useCart } from './CartProvider';
import { SHOP, formatMoney, shippingCents } from '@/lib/shop';

export default function CartSheet() {
  const cart = useCart();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [checkingOut, setCheckingOut] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (cart.isOpen && !d.open) d.showModal();
    if (!cart.isOpen && d.open) d.close();
  }, [cart.isOpen]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    const onClose = () => cart.close();
    d.addEventListener('close', onClose);
    return () => d.removeEventListener('close', onClose);
  }, [cart]);

  const shipping = shippingCents(cart.subtotalCents, cart.fulfillment);
  const total = cart.subtotalCents + shipping;
  const toFree = SHOP.freeShippingMinCents - cart.subtotalCents;

  async function checkout() {
    setError(null);
    setCheckingOut(true);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: cart.items.map((i) => ({ id: i.id, qty: i.qty })),
          fulfillment: cart.fulfillment,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.url) {
        setError(data.error || 'Checkout could not start. Please try again in a minute.');
        setCheckingOut(false);
        return;
      }
      window.location.assign(data.url);
    } catch {
      setError('No connection. Check your internet and try again.');
      setCheckingOut(false);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()}
      aria-labelledby="cart-title"
      className="m-0 mt-auto w-full sm:mt-0 sm:ml-auto sm:h-full sm:w-[26rem]"
    >
      <div className="animate-sheet flex max-h-[92svh] flex-col rounded-t-[1.75rem] bg-white sm:h-full sm:max-h-none sm:animate-fade-in sm:rounded-none">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
          <h2 id="cart-title" className="font-display text-xl font-extrabold text-ink">
            Your cart{cart.count > 0 && <span className="text-ink-soft"> ({cart.count})</span>}
          </h2>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink hover:bg-bed"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {cart.items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-14 text-center">
            <p className="font-display text-lg font-bold text-ink">Your cart is empty</p>
            <p className="mt-1 text-sm text-ink-soft">Tap any product, then “Add to cart”.</p>
            <button
              type="button"
              onClick={() => {
                dialogRef.current?.close();
                document.getElementById('toys')?.scrollIntoView();
              }}
              className="mt-5 inline-flex h-11 items-center rounded-full bg-ink px-6 font-bold text-white"
            >
              Browse the shop
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto overscroll-contain px-5">
              {/* Items */}
              <ul className="divide-y divide-line">
                {cart.items.map((item) => (
                  <li key={item.id} className="flex gap-3 py-4">
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-bed">
                      <Image src={item.image} alt="" fill sizes="80px" className="object-cover" />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <p className="line-clamp-2 font-semibold leading-snug text-ink">{item.name}</p>
                        <p className="shrink-0 font-semibold text-ink">{formatMoney(item.priceCents * item.qty)}</p>
                      </div>
                      <div className="mt-auto flex items-center justify-between pt-2">
                        <div className="inline-flex items-center rounded-full border border-line">
                          <button
                            type="button"
                            onClick={() => cart.setQty(item.id, item.qty - 1)}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-ink hover:bg-bed"
                            aria-label={`Remove one ${item.name}`}
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="w-7 text-center text-sm font-bold tabular-nums" aria-live="polite">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => cart.setQty(item.id, item.qty + 1)}
                            disabled={item.qty >= item.maxQty}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-ink hover:bg-bed disabled:opacity-30"
                            aria-label={`Add one more ${item.name}`}
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => cart.remove(item.id)}
                          className="inline-flex h-9 items-center gap-1 rounded-full px-2 text-sm text-ink-soft hover:text-coral-ink"
                          aria-label={`Remove ${item.name} from cart`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Delivery choice */}
              <fieldset className="mt-2 mb-5">
                <legend className="mb-2 font-display font-bold text-ink">How do you want it?</legend>
                <div className="grid grid-cols-2 gap-2">
                  {([
                    { value: 'ship', label: 'Ship to me', note: 'US addresses', Icon: Truck },
                    { value: 'pickup', label: 'Local pickup', note: 'Free, we’ll message you', Icon: Store },
                  ] as const).map(({ value, label, note, Icon }) => (
                    <label
                      key={value}
                      className={`flex cursor-pointer flex-col gap-1 rounded-2xl border-2 p-3 transition-colors ${
                        cart.fulfillment === value ? 'border-sprout bg-sprout-soft' : 'border-line hover:border-ink-soft'
                      }`}
                    >
                      <input
                        type="radio"
                        name="fulfillment"
                        value={value}
                        checked={cart.fulfillment === value}
                        onChange={() => cart.setFulfillment(value)}
                        className="sr-only"
                      />
                      <Icon className="h-5 w-5 text-sprout" aria-hidden="true" />
                      <span className="text-sm font-bold text-ink">{label}</span>
                      <span className="text-xs text-ink-soft">{note}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>

            {/* Totals + checkout */}
            <div className="border-t border-line px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              {cart.fulfillment === 'ship' && toFree > 0 && (
                <p className="mb-3 rounded-xl bg-bed px-3 py-2 text-sm text-ink">
                  Add <strong>{formatMoney(toFree)}</strong> more for free shipping.
                </p>
              )}
              <dl className="space-y-1 text-sm">
                <div className="flex justify-between text-ink-soft">
                  <dt>Subtotal</dt>
                  <dd className="tabular-nums">{formatMoney(cart.subtotalCents)}</dd>
                </div>
                <div className="flex justify-between text-ink-soft">
                  <dt>{cart.fulfillment === 'pickup' ? 'Pickup' : 'Shipping'}</dt>
                  <dd className="tabular-nums">{shipping === 0 ? 'Free' : formatMoney(shipping)}</dd>
                </div>
                <div className="flex justify-between pt-1 text-base font-bold text-ink">
                  <dt>Total</dt>
                  <dd className="tabular-nums">{formatMoney(total)}</dd>
                </div>
              </dl>

              {error && (
                <p className="mt-3 flex items-start gap-1.5 text-sm text-coral-ink" role="alert">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  {error}
                </p>
              )}

              <button
                type="button"
                onClick={checkout}
                disabled={checkingOut}
                className="mt-4 inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-sprout text-base font-bold text-white hover:bg-sprout-dark disabled:opacity-60"
              >
                {checkingOut ? <Loader className="h-5 w-5 animate-spin" /> : <Lock className="h-4 w-4" />}
                {checkingOut ? 'Opening secure checkout…' : 'Check out'}
              </button>
              <p className="mt-2 text-center text-xs text-ink-soft">Secure card payment by Stripe</p>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
