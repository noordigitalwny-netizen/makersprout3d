// src/components/ui/Navbar.tsx
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ShoppingBag, Leaf } from 'lucide-react';

const navLinks = [
  { href: '#hero',          label: 'Home' },
  { href: '#toys',          label: 'Toys' },
  { href: '#decor',         label: 'Decor' },
  { href: '#entertainment', label: 'Entertainment' },
  { href: '#about',         label: 'About' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass shadow-md py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 group"
          aria-label="MakerSprout3D home"
        >
          <div className="w-9 h-9 rounded-xl gradient-badge-green flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
            <Leaf className="w-5 h-5 text-white" />
          </div>
          <span className="font-display text-xl font-bold text-gray-900">
            Maker<span className="text-primary-500">Sprout</span>
            <span className="text-secondary-500">3D</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-1" role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:text-primary-600 hover:bg-primary-50 transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="https://www.etsy.com/shop/MakerSprout3D"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-all hover:shadow-lg hover:shadow-primary-200 active:scale-95"
          >
            <ShoppingBag className="w-4 h-4" />
            Shop on Etsy
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          id="mobile-menu-toggle"
          className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden glass border-t border-gray-200 animate-fade-in">
          <ul className="px-4 py-3 flex flex-col gap-1" role="list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3 rounded-lg text-sm font-medium text-gray-700 hover:text-primary-600 hover:bg-primary-50 transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2 border-t border-gray-100">
              <Link
                href="https://www.etsy.com/shop/MakerSprout3D"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-primary-500 text-white text-sm font-semibold px-4 py-3 rounded-xl"
                onClick={() => setMobileOpen(false)}
              >
                <ShoppingBag className="w-4 h-4" />
                Shop on Etsy
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
