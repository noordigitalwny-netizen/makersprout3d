# MakerSprout3D

> A modern, mobile-first e-commerce web application for 3D printed toys, décor, and entertainment. Built with **Next.js 15 App Router**, **TypeScript**, **Tailwind CSS**, and **Supabase**.

---

## 🚀 Quick Start

### 1. Prerequisites
- Node.js 18+
- A [Supabase](https://supabase.com) account (free tier works great)
- A [Vercel](https://vercel.com) account for deployment

### 2. Clone & Install
```bash
git clone https://github.com/YOUR_USERNAME/makersprout3d.git
cd makersprout3d
npm install
```

### 3. Configure Environment Variables
```bash
cp .env.local.example .env.local
```
Fill in your Supabase credentials in `.env.local`:
- `NEXT_PUBLIC_SUPABASE_URL` — From Supabase: Settings → API → Project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — From Supabase: Settings → API → anon key
- `SUPABASE_SERVICE_ROLE_KEY` — From Supabase: Settings → API → service_role key *(keep secret!)*

Update social media links with your real profile URLs.

### 4. Set Up Supabase Database
1. Go to your Supabase project → **SQL Editor**
2. Paste and run the contents of `supabase/setup.sql`
3. This creates the `products` table, RLS policies, storage bucket, and seed data

### 5. Create Admin User
1. Supabase Dashboard → **Authentication** → **Users** → **Add User**
2. Enter your admin email and a strong password
3. This user can now log in at `/admin`

### 6. Run Locally
```bash
npm run dev
```
Visit [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout + SEO metadata
│   ├── page.tsx            # Homepage (Server Component, ISR)
│   ├── globals.css         # Global styles + custom utilities
│   └── admin/
│       ├── layout.tsx      # Admin layout (dark theme)
│       ├── page.tsx        # Admin dashboard (CRUD)
│       └── login/
│           └── page.tsx    # Admin login
├── components/
│   ├── ui/
│   │   ├── Navbar.tsx      # Glassmorphic responsive navbar
│   │   ├── Footer.tsx      # Footer with social links
│   │   └── SocialBar.tsx   # Floating Facebook/Instagram bar (desktop)
│   ├── storefront/
│   │   ├── HeroSection.tsx # Animated hero with product showcase
│   │   ├── ProductGrid.tsx # Category product grid
│   │   ├── ProductCard.tsx # Individual product card
│   │   ├── ProductModal.tsx # Product detail dialog
│   │   └── AboutSection.tsx # Features/about section
│   └── admin/
│       ├── AdminNavbar.tsx # Admin top bar
│       └── ProductForm.tsx # Add/Edit product form
├── lib/
│   └── supabase/
│       ├── client.ts       # Browser Supabase client
│       └── server.ts       # Server Supabase client
├── types/
│   └── database.ts         # TypeScript types for DB schema
└── middleware.ts            # Auth session refresh + route protection
supabase/
└── setup.sql               # Database setup + seed script
```

---

## 🔐 Admin Portal

Access at `/admin` — protected by Supabase Auth middleware.

**Features:**
- Dashboard with stats (total products, featured, low stock, inventory value)
- Add / Edit / Delete products
- Search and filter by category
- Toggle featured/available status
- Stock quantity management

---

## ☁️ Deploying to Vercel

1. Push to GitHub and import the repo at [vercel.com/new](https://vercel.com/new)
2. Add every variable from `.env.local.example` under Project → Settings → Environment Variables
3. Deploy

## 🗄️ Database setup (Supabase SQL editor)

Run these once, in order:

1. `supabase/setup.sql` — products table, photo bucket, admin-only write rules, sample products
2. `supabase/orders.sql` — orders table and the stock function used after payment

The admin account is `makersprout3d@gmail.com`; the rules in both files use that email.
Create it under Authentication → Users → Add user.

## 🛒 Checkout (Stripe)

- The cart lives in the shopper's browser. Checkout runs on Stripe's hosted page.
- `/api/checkout` re-prices every item from the database and checks stock.
- Shipping: US only, $5.99 flat, free from $50, or free local pickup.
  Change these in `src/lib/shop.ts`.
- `/api/stripe/webhook` saves paid orders and lowers stock. In Stripe, add a webhook
  endpoint for `https://YOUR_DOMAIN/api/stripe/webhook` with the events
  `checkout.session.completed` and `checkout.session.async_payment_succeeded`.
- Orders appear in the admin under **Orders**.

## 🖼️ Product photos

In the admin, edit a product and tap **Upload photo**. Photos are resized in the
browser and stored in the Supabase `products` bucket.

---

## 📄 License

MIT © MakerSprout3D
