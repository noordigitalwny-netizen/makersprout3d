// src/components/ui/Navbar.tsx
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ShoppingBag } from 'lucide-react';
import Image from 'next/image';
import { useCart } from '@/components/cart/CartProvider';

const sectionLinks = [
  { href: '#toys', label: 'Toys' },
  { href: '#decor', label: 'Decor' },
  { href: '#entertainment', label: 'Games' },
  { href: '#about', label: 'How we make them' },
];


export default function Navbar() {
  const cart = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the menu with Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85 transition-shadow ${
        scrolled ? 'shadow-[0_1px_0_var(--color-line)]' : ''
      }`}
    >
      <nav
        className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-4 sm:h-16 sm:px-6"
        aria-label="Main"
      >
        <Link href="/" className="flex items-center gap-1.5" aria-label="MakerSprout3D home">
          <Image
            src="/logo-mark.png"
            alt=""
            width={256}
            height={256}
            priority
            className="h-10 w-10 min-[380px]:h-11 min-[380px]:w-11 sm:h-12 sm:w-12"
          />
          <span className="font-display text-base font-extrabold tracking-tight whitespace-nowrap min-[380px]:text-lg sm:text-xl">
            <span className="text-leaf-deep">Maker</span>
            <span className="text-coral">Sprout3D</span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {sectionLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-full px-4 py-2 text-sm font-semibold text-ink-soft transition-colors hover:bg-bed hover:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={cart.open}
            className="relative inline-flex h-10 items-center gap-2 rounded-full bg-sprout px-3 text-sm font-bold whitespace-nowrap text-white transition-colors hover:bg-sprout-dark active:scale-[0.97] min-[380px]:px-4"
            aria-label={`Open cart, ${cart.count} ${cart.count === 1 ? 'item' : 'items'}`}
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="hidden min-[380px]:inline">Cart</span>
            {cart.count > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-xs font-extrabold text-sprout tabular-nums">
                {cart.count}
              </span>
            )}
          </button>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink hover:bg-bed md:hidden"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile category tabs: always visible, scroll sideways if needed */}
      <div className="border-t border-line md:hidden">
        <ul className="no-scrollbar mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-2">
          {sectionLinks.slice(0, 3).map((link) => (
            <li key={link.href} className="shrink-0">
              <a
                href={link.href}
                className="inline-flex h-9 items-center rounded-full border border-line bg-white px-4 text-sm font-semibold text-ink active:bg-bed"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div id="mobile-menu" className="animate-fade-in border-t border-line bg-white md:hidden">
          <ul className="flex flex-col px-4 py-2">
            {sectionLinks.map((link) => (
              <li key={link.href} className="border-b border-line last:border-0">
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-12 items-center text-base font-semibold text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
