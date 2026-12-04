// src/components/storefront/HeroSection.tsx
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, Star, ArrowRight } from 'lucide-react';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex items-center gradient-hero overflow-hidden pt-20"
      aria-label="Hero — Welcome to MakerSprout3D"
    >
      {/* Decorative blobs */}
      <div
        className="absolute top-20 left-10 w-64 h-64 bg-primary-200 rounded-full opacity-30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-20 right-10 w-80 h-80 bg-secondary-200 rounded-full opacity-30 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <div className="text-center lg:text-left animate-fade-in">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white border border-primary-200 rounded-full px-4 py-1.5 mb-6 shadow-sm">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
                Handcrafted 3D Prints
              </span>
            </div>

            {/* Heading */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
              Where{' '}
              <span className="text-primary-500">Imagination</span>
              {' '}Meets{' '}
              <span className="text-secondary-500">3D Print</span>
            </h1>

            <p className="text-lg text-gray-600 mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Discover our unique collection of 3D printed toys, home décor, and
              entertainment pieces — each crafted with precision and a whole lot of love.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <a
                href="#toys"
                id="hero-shop-now-btn"
                className="flex items-center justify-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-semibold px-6 py-3.5 rounded-2xl shadow-lg shadow-primary-200 hover:shadow-xl hover:shadow-primary-200 transition-all active:scale-95"
              >
                <ShoppingBag className="w-5 h-5" />
                Shop Now
              </a>
              <Link
                href="https://www.etsy.com/shop/MakerSprout3D"
                target="_blank"
                rel="noopener noreferrer"
                id="hero-etsy-btn"
                className="flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-800 font-semibold px-6 py-3.5 rounded-2xl border-2 border-gray-200 hover:border-secondary-300 transition-all active:scale-95"
              >
                Visit Our Etsy
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-6 mt-10 justify-center lg:justify-start">
              {[
                { value: '500+', label: 'Products' },
                { value: '4.9★', label: 'Rating' },
                { value: '1K+', label: 'Happy Makers' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="font-display text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-xs text-gray-500 font-medium">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Hero image */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-lg float-animation">
              {/* Glow ring */}
              <div
                className="absolute inset-4 bg-primary-200 rounded-3xl opacity-40 blur-2xl"
                aria-hidden="true"
              />
              <Image
                src="/hero-banner.jpg"
                alt="3D printed toys and decor — castle, geometric vase, dinosaur, rocket ship"
                width={600}
                height={450}
                priority
                fetchPriority="high"
                className="relative rounded-3xl shadow-2xl object-cover w-full"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              {/* Floating tag */}
              <div className="absolute -bottom-4 -left-4 glass rounded-2xl px-4 py-3 shadow-lg">
                <p className="text-xs text-gray-500 font-medium">Best Seller</p>
                <p className="text-sm font-bold text-gray-900">Fantasy Castle</p>
                <p className="text-primary-600 font-semibold text-sm">$24.99</p>
              </div>
              <div className="absolute -top-4 -right-4 glass rounded-2xl px-4 py-3 shadow-lg">
                <p className="text-xs text-gray-500 font-medium">New Drop</p>
                <p className="text-sm font-bold text-gray-900">Lattice Vase</p>
                <p className="text-secondary-500 font-semibold text-sm">$18.99</p>
              </div>
            </div>
          </div>
        </div>

        {/* Category quick-links */}
        <div className="mt-16 grid grid-cols-3 gap-4">
          {[
            { label: 'Toys', href: '#toys', emoji: '🎮', color: 'primary' },
            { label: 'Decor', href: '#decor', emoji: '🏺', color: 'secondary' },
            { label: 'Entertainment', href: '#entertainment', emoji: '🎲', color: 'primary' },
          ].map((cat) => (
            <a
              key={cat.label}
              href={cat.href}
              className={`
                flex flex-col items-center gap-2 p-4 sm:p-6
                bg-white hover:bg-primary-50 rounded-2xl shadow-card hover:shadow-card-hover
                border border-gray-100 hover:border-primary-200
                transition-all group cursor-pointer
              `}
            >
              <span className="text-3xl sm:text-4xl group-hover:scale-110 transition-transform">{cat.emoji}</span>
              <span className="font-semibold text-sm sm:text-base text-gray-800">{cat.label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
