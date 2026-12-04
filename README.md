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
│   │   └── SocialBar.tsx   # Floating Facebook/Instagram/Etsy bar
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

1. Push to GitHub
2. Import your repo at [vercel.com/new](https://vercel.com/new)
3. Add all environment variables from `.env.local.example` in Vercel's dashboard
4. Deploy!

Vercel auto-detects Next.js — no extra configuration needed beyond `vercel.json`.

---

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| Primary | `#22c55e` (green-500) | Buttons, badges, CTAs |
| Secondary | `#f94b4b` (coral-500) | Highlights, sale tags |
| Surface | `#f8fafc` | Page background |
| Glass | `rgba(255,255,255,0.85)` | Navbar, cards on hero |

---

## 📱 Social Media Integration

Update your real social links in `.env.local`:
- `NEXT_PUBLIC_FACEBOOK_URL` — Facebook page
- `NEXT_PUBLIC_INSTAGRAM_URL` — Instagram profile
- `NEXT_PUBLIC_ETSY_URL` — Etsy shop

These appear in the floating social bar, navbar, and footer.

---

## 📄 License

MIT © MakerSprout3D
