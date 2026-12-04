// src/app/page.tsx
// Main storefront homepage — Server Component for data fetching
import { createClient } from '@/lib/supabase/server';
import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';
import SocialBar from '@/components/ui/SocialBar';
import HeroSection from '@/components/storefront/HeroSection';
import ProductGrid from '@/components/storefront/ProductGrid';
import AboutSection from '@/components/storefront/AboutSection';
import type { Product } from '@/types/database';

// Static seed products — shown when Supabase env vars aren't configured yet
const SEED_PRODUCTS: Product[] = [
  {
    id: 'seed-1',
    name: 'Fantasy Castle',
    description: 'A detailed 3D printed miniature castle with towers, drawbridge, and surrounding walls. Perfect display piece or kids\' toy.',
    price: 24.99,
    category: 'toys',
    image_url: '/product-castle.jpg',
    is_featured: true,
    is_available: true,
    stock_quantity: 8,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'seed-2',
    name: 'Lattice Vase',
    description: 'Elegant coral-colored geometric lattice vase. A stunning centerpiece for any room, designed to hold dried flowers.',
    price: 18.99,
    category: 'decor',
    image_url: '/product-vase.jpg',
    is_featured: true,
    is_available: true,
    stock_quantity: 15,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'seed-3',
    name: 'Adventure Dice Tower',
    description: 'A castle-themed dice tower for your tabletop RPG sessions. Rolls dice smoothly and looks amazing on the table.',
    price: 32.99,
    category: 'entertainment',
    image_url: '/product-entertainment.jpg',
    is_featured: false,
    is_available: true,
    stock_quantity: 5,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'seed-4',
    name: 'Dragon Hatchling',
    description: 'An adorable 3D printed baby dragon figurine with articulated wings. Comes in multiple color options.',
    price: 16.99,
    category: 'toys',
    image_url: '/product-toys.jpg',
    is_featured: false,
    is_available: true,
    stock_quantity: 12,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'seed-5',
    name: 'Geometric Planter',
    description: 'Modern low-poly planter with drainage hole. Perfect for succulents and small plants. Eco-friendly PLA.',
    price: 14.99,
    category: 'decor',
    image_url: '/product-decor.jpg',
    is_featured: false,
    is_available: true,
    stock_quantity: 20,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'seed-6',
    name: 'RPG Miniature Set',
    description: 'A set of 6 hand-painted 28mm scale fantasy miniatures — warrior, mage, rogue, cleric, ranger, and paladin.',
    price: 45.99,
    category: 'entertainment',
    image_url: '/product-entertainment.jpg',
    is_featured: true,
    is_available: true,
    stock_quantity: 3,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

async function getProducts(): Promise<Product[]> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('is_featured', { ascending: false })
      .order('created_at', { ascending: false });

    if (error || !data) {
      console.warn('Supabase products fetch failed, using seed data:', error?.message);
      return SEED_PRODUCTS;
    }

    return data.length > 0 ? data : SEED_PRODUCTS;
  } catch {
    return SEED_PRODUCTS;
  }
}

export const revalidate = 60; // ISR: revalidate every 60 seconds

export default async function HomePage() {
  const products = await getProducts();

  return (
    <>
      <Navbar />
      <main id="main-content">
        <HeroSection />

        <ProductGrid
          products={products}
          category="toys"
          title="Toys & Figurines"
          subtitle="Bring your imagination to life with our whimsical 3D printed toys."
          emoji="🎮"
        />

        <div className="bg-white">
          <ProductGrid
            products={products}
            category="decor"
            title="Home Décor"
            subtitle="Elevate your space with unique geometric and artistic pieces."
            emoji="🏺"
          />
        </div>

        <ProductGrid
          products={products}
          category="entertainment"
          title="Entertainment"
          subtitle="Level up your game night with dice towers, minis, and more."
          emoji="🎲"
        />

        <AboutSection />
      </main>

      <Footer />
      <SocialBar />
    </>
  );
}
