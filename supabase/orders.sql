-- MakerSprout3D — Orders + stock (run after setup.sql)
-- Paid orders are written by the Stripe webhook using the service role key.
-- Only the admin account can read or update them from the dashboard.

-- ─── 1. Orders table ─────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.orders (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  stripe_session_id  TEXT NOT NULL UNIQUE,
  created_at         TIMESTAMPTZ NOT NULL DEFAULT now(),
  status             TEXT NOT NULL DEFAULT 'paid' CHECK (status IN ('paid', 'fulfilled', 'cancelled')),
  fulfillment        TEXT NOT NULL CHECK (fulfillment IN ('ship', 'pickup')),
  customer_name      TEXT,
  customer_email     TEXT,
  customer_phone     TEXT,
  shipping_address   JSONB,
  items              JSONB NOT NULL DEFAULT '[]'::jsonb,
  subtotal_cents     INTEGER NOT NULL DEFAULT 0,
  shipping_cents     INTEGER NOT NULL DEFAULT 0,
  total_cents        INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS orders_created_at_idx ON public.orders (created_at DESC);

ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admin can read orders"
  ON public.orders FOR SELECT
  USING ((auth.jwt() ->> 'email') = 'makersprout3d@gmail.com');

CREATE POLICY "Admin can update orders"
  ON public.orders FOR UPDATE
  USING ((auth.jwt() ->> 'email') = 'makersprout3d@gmail.com')
  WITH CHECK ((auth.jwt() ->> 'email') = 'makersprout3d@gmail.com');

-- Table privileges (newer Supabase projects don't grant these automatically)
GRANT SELECT, UPDATE ON public.orders TO authenticated;
GRANT ALL ON public.orders TO service_role;

-- ─── 2. Lower stock after a paid order ───────────────────────────────
-- Callable only by the server (service role), never by visitors.
CREATE OR REPLACE FUNCTION public.decrement_stock(p_product_id UUID, p_qty INTEGER)
RETURNS VOID
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  UPDATE public.products
  SET stock_quantity = GREATEST(stock_quantity - p_qty, 0),
      is_available   = (stock_quantity - p_qty) > 0
  WHERE id = p_product_id AND p_qty > 0;
$$;

REVOKE ALL ON FUNCTION public.decrement_stock(UUID, INTEGER) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.decrement_stock(UUID, INTEGER) TO service_role;
