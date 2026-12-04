// src/app/api/stripe/webhook/route.ts
// Stripe calls this after a payment. It verifies the signature, saves the
// order and lowers stock. Stripe may send the same event more than once;
// the unique stripe_session_id makes sure each order is handled once.
import { NextResponse } from 'next/server';
import type Stripe from 'stripe';
import { getStripe } from '@/lib/stripe';
import { createAdminClient } from '@/lib/supabase/admin';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const signature = request.headers.get('stripe-signature');
  if (!secret || !signature) {
    return NextResponse.json({ error: 'Webhook not configured' }, { status: 400 });
  }

  const stripe = getStripe();
  const payload = await request.text();
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(payload, signature, secret);
  } catch {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  if (
    event.type === 'checkout.session.completed' ||
    event.type === 'checkout.session.async_payment_succeeded'
  ) {
    const session = event.data.object as Stripe.Checkout.Session;
    if (session.payment_status !== 'paid') {
      // e.g. bank payments that settle later; async_payment_succeeded follows
      return NextResponse.json({ received: true });
    }
    try {
      await recordOrder(stripe, session);
    } catch (e) {
      console.error('Failed to record order', session.id, e);
      // 500 makes Stripe retry later
      return NextResponse.json({ error: 'Could not record order' }, { status: 500 });
    }
  }

  return NextResponse.json({ received: true });
}

async function recordOrder(stripe: Stripe, session: Stripe.Checkout.Session) {
  const supabase = createAdminClient();
  const lineItems = await stripe.checkout.sessions.listLineItems(session.id, { limit: 100 });

  const items = lineItems.data.map((li) => ({
    name: li.description,
    qty: li.quantity ?? 1,
    unit_cents: li.price?.unit_amount ?? 0,
    total_cents: li.amount_total,
  }));

  const shippingDetails = session.collected_information?.shipping_details ?? null;
  const fulfillment = session.metadata?.fulfillment === 'pickup' ? 'pickup' : 'ship';

  const { data: inserted, error } = await supabase
    .from('orders')
    .upsert(
      {
        stripe_session_id: session.id,
        fulfillment,
        customer_name: shippingDetails?.name ?? session.customer_details?.name ?? null,
        customer_email: session.customer_details?.email ?? null,
        customer_phone: session.customer_details?.phone ?? null,
        shipping_address: shippingDetails?.address ?? null,
        items,
        subtotal_cents: session.amount_subtotal ?? 0,
        shipping_cents: session.shipping_cost?.amount_total ?? 0,
        total_cents: session.amount_total ?? 0,
      },
      { onConflict: 'stripe_session_id', ignoreDuplicates: true }
    )
    .select('id');
  if (error) throw error;

  // Duplicate delivery of an order we already saved: stock was already lowered
  if (!inserted || inserted.length === 0) return;

  const cart = (session.metadata?.cart ?? '')
    .split(',')
    .map((pair) => pair.split(':'))
    .filter(([id, qty]) => id && Number(qty) > 0);

  for (const [id, qty] of cart) {
    const { error: stockError } = await supabase.rpc('decrement_stock', {
      p_product_id: id,
      p_qty: Number(qty),
    });
    if (stockError) console.error('Stock update failed', id, stockError);
  }
}
