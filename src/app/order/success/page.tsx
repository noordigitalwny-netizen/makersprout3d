// src/app/order/success/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';
import ClearCartOnMount from '@/components/cart/ClearCartOnMount';
import { getStripe } from '@/lib/stripe';
import { formatMoney } from '@/lib/shop';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Order confirmed', robots: { index: false } };

interface Summary {
  paid: boolean;
  email: string | null;
  total: number;
  pickup: boolean;
}

async function getSummary(sessionId: string | undefined): Promise<Summary | null> {
  if (!sessionId || !sessionId.startsWith('cs_') || !process.env.STRIPE_SECRET_KEY) return null;
  try {
    const s = await getStripe().checkout.sessions.retrieve(sessionId);
    return {
      paid: s.payment_status === 'paid',
      email: s.customer_details?.email ?? null,
      total: s.amount_total ?? 0,
      pickup: s.metadata?.fulfillment === 'pickup',
    };
  } catch {
    return null;
  }
}

export default async function OrderSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { session_id } = await searchParams;
  const summary = await getSummary(typeof session_id === 'string' ? session_id : undefined);

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-xl px-4 py-14 sm:px-6 sm:py-20">
        {summary?.paid && <ClearCartOnMount />}
        <CheckCircle2 className="h-12 w-12 text-sprout" aria-hidden="true" />
        <h1 className="mt-4 font-display text-4xl font-extrabold text-ink">
          {summary?.paid === false ? 'Payment processing' : 'Thank you for your order!'}
        </h1>

        {summary ? (
          <div className="mt-4 space-y-3 text-lg leading-relaxed text-ink-soft">
            <p>
              {summary.paid
                ? `We received your payment of ${formatMoney(summary.total)}.`
                : 'Your payment is still processing. We’ll email you once it clears.'}
              {summary.email && <> A receipt is on its way to <strong className="text-ink">{summary.email}</strong>.</>}
            </p>
            <p>
              {summary.pickup
                ? 'We’ll message you at the phone number you gave to set a pickup time.'
                : 'We’ll print, check and pack your order, then email you when it ships.'}
            </p>
          </div>
        ) : (
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            Your order went through. Check your email for the receipt from Stripe.
          </p>
        )}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center rounded-full bg-ink px-6 font-bold text-white hover:bg-sprout-dark"
          >
            Keep shopping
          </Link>
          <a
            href="https://www.facebook.com/MakerSprout3D"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center rounded-full border-2 border-ink px-6 font-bold text-ink hover:bg-bed"
          >
            Questions? Message us
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
