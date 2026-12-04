// src/components/admin/OrdersPanel.tsx
// Paid orders from Stripe, newest first. Mark them done once shipped or picked up.
'use client';
import { useCallback, useEffect, useState } from 'react';
import { Truck, Store, CheckCircle2, Circle, Loader, AlertTriangle, RefreshCw, Phone, Mail } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { formatMoney } from '@/lib/shop';

interface OrderItem {
  name: string;
  qty: number;
  unit_cents: number;
  total_cents: number;
}

interface Address {
  line1?: string | null;
  line2?: string | null;
  city?: string | null;
  state?: string | null;
  postal_code?: string | null;
}

interface Order {
  id: string;
  created_at: string;
  status: 'paid' | 'fulfilled' | 'cancelled';
  fulfillment: 'ship' | 'pickup';
  customer_name: string | null;
  customer_email: string | null;
  customer_phone: string | null;
  shipping_address: Address | null;
  items: OrderItem[];
  total_cents: number;
  shipping_cents: number;
}

type View = 'open' | 'done' | 'all';

export default function OrdersPanel() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [view, setView] = useState<View>('open');
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    const supabase = createClient();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data, error: e } = await (supabase.from('orders' as any) as any)
      .select('*')
      .order('created_at', { ascending: false })
      .limit(200);
    if (e) setError(`Could not load orders: ${e.message}`);
    else setOrders((data ?? []) as Order[]);
    setLoading(false);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, [load]);

  async function toggleDone(order: Order) {
    setBusyId(order.id);
    const next = order.status === 'fulfilled' ? 'paid' : 'fulfilled';
    const supabase = createClient();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error: e } = await (supabase.from('orders' as any) as any).update({ status: next }).eq('id', order.id);
    if (e) setError(`Could not update the order: ${e.message}`);
    else setOrders((prev) => prev.map((o) => (o.id === order.id ? { ...o, status: next } : o)));
    setBusyId(null);
  }

  const shown = orders.filter((o) =>
    view === 'all' ? true : view === 'open' ? o.status === 'paid' : o.status === 'fulfilled'
  );
  const openCount = orders.filter((o) => o.status === 'paid').length;

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-white sm:text-3xl">Orders</h1>
          <p className="mt-1 text-sm text-gray-400">
            {openCount === 0 ? 'Nothing waiting to ship.' : `${openCount} to ship or hand over.`}
          </p>
        </div>
        <button
          type="button"
          onClick={load}
          className="inline-flex items-center gap-2 rounded-xl bg-gray-800 px-3 py-2 text-sm font-semibold text-gray-200 hover:bg-gray-700"
        >
          <RefreshCw className="h-4 w-4" />
          Refresh
        </button>
      </div>

      <div className="mb-5 inline-flex rounded-xl bg-gray-900 p-1" role="tablist" aria-label="Filter orders">
        {([
          ['open', 'To do'],
          ['done', 'Done'],
          ['all', 'All'],
        ] as const).map(([v, label]) => (
          <button
            key={v}
            type="button"
            role="tab"
            aria-selected={view === v}
            onClick={() => setView(v)}
            className={`rounded-lg px-4 py-1.5 text-sm font-semibold ${
              view === v ? 'bg-gray-700 text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {error && (
        <div role="alert" className="mb-5 flex items-start gap-3 rounded-2xl border border-red-800 bg-red-950 p-4 text-sm text-red-300">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
          <p>{error}</p>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-16 text-gray-400">
          <Loader className="h-6 w-6 animate-spin" />
        </div>
      ) : shown.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-700 px-6 py-14 text-center text-gray-400">
          {orders.length === 0
            ? 'No orders yet. Paid orders from the shop show up here automatically.'
            : 'No orders in this list.'}
        </div>
      ) : (
        <ul className="space-y-4">
          {shown.map((o) => {
            const a = o.shipping_address;
            const done = o.status === 'fulfilled';
            return (
              <li
                key={o.id}
                className={`rounded-2xl border p-4 sm:p-5 ${done ? 'border-gray-800 bg-gray-900/50' : 'border-gray-700 bg-gray-900'}`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-bold text-white">{o.customer_name || 'Customer'}</p>
                    <p className="text-xs text-gray-400">
                      {new Date(o.created_at).toLocaleString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        hour: 'numeric',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-extrabold text-white">{formatMoney(o.total_cents)}</p>
                    <p className="inline-flex items-center gap-1 text-xs font-semibold text-gray-300">
                      {o.fulfillment === 'pickup' ? <Store className="h-3.5 w-3.5" /> : <Truck className="h-3.5 w-3.5" />}
                      {o.fulfillment === 'pickup' ? 'Local pickup' : 'Ship'}
                    </p>
                  </div>
                </div>

                <ul className="mt-3 space-y-1 border-t border-gray-800 pt-3 text-sm text-gray-200">
                  {o.items.map((it, i) => (
                    <li key={i} className="flex justify-between gap-3">
                      <span>
                        {it.qty} × {it.name}
                      </span>
                      <span className="tabular-nums text-gray-400">{formatMoney(it.total_cents)}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-3 grid gap-3 border-t border-gray-800 pt-3 text-sm sm:grid-cols-2">
                  <div className="space-y-1 text-gray-300">
                    {o.customer_email && (
                      <a href={`mailto:${o.customer_email}`} className="flex items-center gap-2 hover:text-white">
                        <Mail className="h-4 w-4 text-gray-500" /> {o.customer_email}
                      </a>
                    )}
                    {o.customer_phone && (
                      <a href={`tel:${o.customer_phone}`} className="flex items-center gap-2 hover:text-white">
                        <Phone className="h-4 w-4 text-gray-500" /> {o.customer_phone}
                      </a>
                    )}
                  </div>
                  {o.fulfillment === 'ship' && a && (
                    <address className="not-italic leading-snug text-gray-300">
                      {o.customer_name && <span className="block">{o.customer_name}</span>}
                      {a.line1}
                      {a.line2 && <>, {a.line2}</>}
                      <br />
                      {a.city}, {a.state} {a.postal_code}
                    </address>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => toggleDone(o)}
                  disabled={busyId === o.id}
                  className={`mt-4 inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-colors disabled:opacity-50 ${
                    done ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' : 'gradient-badge-green text-white hover:opacity-90'
                  }`}
                >
                  {busyId === o.id ? (
                    <Loader className="h-4 w-4 animate-spin" />
                  ) : done ? (
                    <Circle className="h-4 w-4" />
                  ) : (
                    <CheckCircle2 className="h-4 w-4" />
                  )}
                  {done ? 'Move back to To do' : o.fulfillment === 'pickup' ? 'Mark picked up' : 'Mark shipped'}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}
