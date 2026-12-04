// src/app/api/checkout/route.ts
// Creates a Stripe Checkout Session from the cart. Prices, names and stock
// always come from the database, never from the browser.
import { NextResponse, type NextRequest } from 'next/server';
import type Stripe from 'stripe';
import { createClient } from '@/lib/supabase/server';
import { getStripe } from '@/lib/stripe';
import { SHOP, shippingCents, toCents, type Fulfillment } from '@/lib/shop';
import { productImage } from '@/lib/productImage';
import type { Product } from '@/types/database';

export const dynamic = 'force-dynamic';

interface CartLine {
  id: string;
  qty: number;
}

function fail(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export async function POST(request: NextRequest) {
  let body: { items?: CartLine[]; fulfillment?: Fulfillment };
  try {
    body = await request.json();
  } catch {
    return fail('Your cart could not be read. Refresh the page and try again.');
  }

  const fulfillment: Fulfillment = body.fulfillment === 'pickup' ? 'pickup' : 'ship';
  const lines = (Array.isArray(body.items) ? body.items : [])
    .filter((l) => l && typeof l.id === 'string' && Number.isInteger(l.qty) && l.qty > 0)
    .slice(0, 50);
  if (lines.length === 0) return fail('Your cart is empty.');

  if (!process.env.STRIPE_SECRET_KEY) {
    return fail('Checkout is not set up yet. Please message us to order.', 503);
  }

  // Look up every product server-side
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .in('id', lines.map((l) => l.id));
  if (error) return fail('We could not check stock right now. Please try again.', 502);

  const products = new Map((data as Product[]).map((p) => [p.id, p]));
  const origin = request.nextUrl.origin;
  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [];
  let subtotalCents = 0;

  for (const line of lines) {
    const p = products.get(line.id);
    if (!p || !p.is_available || p.stock_quantity <= 0) {
      return fail(`${p?.name ?? 'An item in your cart'} is sold out. Remove it from your cart to continue.`, 409);
    }
    if (line.qty > p.stock_quantity) {
      return fail(`Only ${p.stock_quantity} ${p.name} left. Lower the quantity to continue.`, 409);
    }
    const unit = toCents(p.price);
    subtotalCents += unit * line.qty;
    const img = productImage(p);
    lineItems.push({
      quantity: line.qty,
      price_data: {
        currency: SHOP.currency,
        unit_amount: unit,
        product_data: {
          name: p.name,
          images: [img.startsWith('http') ? img : `${origin}${img}`],
          metadata: { product_id: p.id },
        },
      },
    });
  }

  const shipping = shippingCents(subtotalCents, fulfillment);
  const shippingOption: Stripe.Checkout.SessionCreateParams.ShippingOption = {
    shipping_rate_data: {
      type: 'fixed_amount',
      display_name:
        fulfillment === 'pickup'
          ? 'Local pickup (we’ll message you to arrange it)'
          : shipping === 0
            ? 'Free standard shipping'
            : 'Standard shipping',
      fixed_amount: { amount: shipping, currency: SHOP.currency },
      ...(fulfillment === 'ship' && {
        delivery_estimate: {
          minimum: { unit: 'business_day', value: SHOP.shippingEstimateDays.min },
          maximum: { unit: 'business_day', value: SHOP.shippingEstimateDays.max },
        },
      }),
    },
  };

  // Compact cart for the webhook: "id:qty,id:qty" (metadata values max 500 chars)
  const cartMeta = lines.map((l) => `${l.id}:${l.qty}`).join(',');
  if (cartMeta.length > 500) return fail('Your cart has too many different items. Split it into two orders.');

  try {
    const session = await getStripe().checkout.sessions.create({
      mode: 'payment',
      line_items: lineItems,
      shipping_options: [shippingOption],
      ...(fulfillment === 'ship'
        ? { shipping_address_collection: { allowed_countries: [...SHOP.shipCountries] } }
        : {}),
      phone_number_collection: { enabled: true },
      metadata: { fulfillment, cart: cartMeta },
      success_url: `${origin}/order/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/?cart=open`,
    });
    if (!session.url) return fail('Checkout could not start. Please try again.', 502);
    return NextResponse.json({ url: session.url });
  } catch (e) {
    console.error('Stripe checkout error', e);
    return fail('Checkout could not start. Please try again in a minute.', 502);
  }
}
