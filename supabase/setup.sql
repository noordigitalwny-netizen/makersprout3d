-- MakerSprout3D — Supabase Database Setup Script
-- Run this in your Supabase SQL Editor: https://app.supabase.com -> SQL Editor

-- ─── 1. Create product_category enum ────────────────────────────────
CREATE TYPE product_category AS ENUM ('toys', 'decor', 'entertainment');

-- ─── 2. Create products table ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS products (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name            TEXT NOT NULL,
  description     TEXT NOT NULL DEFAULT '',
  price           NUMERIC(10, 2) NOT NULL CHECK (price > 0),
  category        product_category NOT NULL DEFAULT 'toys',
  image_url       TEXT,
  is_featured     BOOLEAN NOT NULL DEFAULT false,
  is_available    BOOLEAN NOT NULL DEFAULT true,
  stock_quantity  INTEGER NOT NULL DEFAULT 0 CHECK (stock_quantity >= 0),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ─── 3. Auto-update updated_at on row changes ─────────────────────────
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_products_updated_at
  BEFORE UPDATE ON products
  FOR EACH ROW
  EXECUTE PROCEDURE update_updated_at_column();

-- ─── 3b. Table privileges (newer Supabase projects don't grant these automatically) ──
-- RLS below still decides which rows each role can actually read or change.
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON public.products TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.products TO authenticated;

-- ─── 4. Row Level Security ─────────────────────────────────────────────
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Public: read all available products (storefront)
CREATE POLICY "Public can read products"
  ON products FOR SELECT
  USING (true);

-- Admin: only the admin account (makersprout3d@gmail.com) can write.
-- Change this email here if the admin account changes.
CREATE POLICY "Admin can insert products"
  ON products FOR INSERT
  WITH CHECK ((auth.jwt() ->> 'email') = 'makersprout3d@gmail.com');

CREATE POLICY "Admin can update products"
  ON products FOR UPDATE
  USING ((auth.jwt() ->> 'email') = 'makersprout3d@gmail.com')
  WITH CHECK ((auth.jwt() ->> 'email') = 'makersprout3d@gmail.com');

CREATE POLICY "Admin can delete products"
  ON products FOR DELETE
  USING ((auth.jwt() ->> 'email') = 'makersprout3d@gmail.com');

-- ─── 5. Storage bucket for product images ────────────────────────────
INSERT INTO storage.buckets (id, name, public)
VALUES ('products', 'products', true)
ON CONFLICT (id) DO NOTHING;

-- Allow public to read product images
CREATE POLICY "Public can view product images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'products');

-- Only the admin account can upload/delete product images
CREATE POLICY "Admin can upload product images"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'products' AND (auth.jwt() ->> 'email') = 'makersprout3d@gmail.com');

CREATE POLICY "Admin can delete product images"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'products' AND (auth.jwt() ->> 'email') = 'makersprout3d@gmail.com');

-- ─── 6. Seed sample products ──────────────────────────────────────────
INSERT INTO products (name, description, price, category, image_url, is_featured, is_available, stock_quantity) VALUES
  (
    'Fantasy Castle',
    'A beautifully detailed 3D printed miniature castle with towers, drawbridge, and surrounding walls. Perfect as a display piece or imaginative toy for kids.',
    24.99, 'toys', null, true, true, 8
  ),
  (
    'Dragon Hatchling',
    'An adorable baby dragon figurine with articulated wings. Available in green, red, or blue. A favorite among collectors and kids alike!',
    16.99, 'toys', null, false, true, 12
  ),
  (
    'Space Rocket',
    'A colorful 3D printed rocket ship toy with removable top and surprise compartment inside. Great for kids aged 3+.',
    12.99, 'toys', null, false, true, 20
  ),
  (
    'Lattice Vase — Coral',
    'An elegant geometric lattice vase in coral/salmon tones. Perfect for dried flowers and a stunning statement piece in any room.',
    18.99, 'decor', null, true, true, 15
  ),
  (
    'Geometric Planter',
    'A modern low-poly style planter with built-in drainage hole. Designed for succulents and small indoor plants. Made from eco-friendly PLA.',
    14.99, 'decor', null, false, true, 25
  ),
  (
    'Hex Wall Art',
    'A set of 6 interlocking hexagonal wall panels in matte white. Create your own pattern — minimalist and modern.',
    29.99, 'decor', null, false, true, 10
  ),
  (
    'Adventure Dice Tower',
    'A castle-styled dice tower for tabletop RPG sessions. Rolls dice smoothly and quietly. Includes a catch tray.',
    32.99, 'entertainment', null, true, true, 5
  ),
  (
    'RPG Miniature Set (6-pack)',
    'Six 28mm scale fantasy miniatures — warrior, mage, rogue, cleric, ranger, and paladin. Hand-finished and ready to paint.',
    45.99, 'entertainment', null, false, true, 3
  ),
  (
    'Modular Dungeon Tiles',
    'A set of 20 interlocking 1-inch grid dungeon tiles for tabletop RPGs. Stone texture, compatible with all major dungeon-tile systems.',
    38.99, 'entertainment', null, false, true, 7
  );

-- ─── 7. Create admin user (do this via Supabase Auth dashboard) ───────
-- Go to: Authentication > Users > Add User
-- Email: makersprout3d@gmail.com (must match the policies above), strong password.
-- The middleware will protect /admin routes to authenticated users only.

-- Done! Your MakerSprout3D database is ready.
