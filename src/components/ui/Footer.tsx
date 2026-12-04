// src/components/ui/Footer.tsx
import Link from 'next/link';
import { Leaf, Mail } from 'lucide-react';

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

function EtsyIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M9.44 4.07c0-.4.05-.87.17-1.38.12-.5.35-.97.68-1.38.33-.42.78-.77 1.34-1.05.56-.28 1.24-.4 2.04-.4h2.24v2.52h-1.68c-.28 0-.5.05-.64.14-.13.1-.2.28-.2.56v1.62h2.52l-.36 2.52h-2.16V17H10.8V7.12H9.44V4.07zM5.16 17V7.12H1.64V4.6h3.52V2.04C5.16.8 5.56 0 6.37 0H9.2v2.52H7.36c-.24 0-.42.06-.52.17-.1.12-.15.28-.15.5V4.6h2.52L8.85 7.12H6.68V17H5.16z" />
    </svg>
  );
}

const footerSocialLinks = [
  { href: 'https://www.facebook.com/MakerSprout3D', icon: <FacebookIcon className="w-5 h-5" />, label: 'Facebook', id: 'footer-facebook' },
  { href: 'https://www.instagram.com/MakerSprout3D', icon: <InstagramIcon className="w-5 h-5" />, label: 'Instagram', id: 'footer-instagram' },
  { href: 'https://www.etsy.com/shop/MakerSprout3D', icon: <EtsyIcon className="w-5 h-5" />, label: 'Etsy', id: 'footer-etsy' },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl gradient-badge-green flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="font-display text-xl font-bold text-white">
                Maker<span className="text-primary-400">Sprout</span>
                <span className="text-secondary-400">3D</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
              Handcrafted 3D printed toys, décor, and entertainment — bringing
              imagination to life one layer at a time.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {footerSocialLinks.map((social) => (
                <Link
                  key={social.id}
                  id={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 bg-gray-800 hover:bg-primary-600 rounded-xl flex items-center justify-center transition-all hover:scale-110"
                >
                  {social.icon}
                </Link>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold text-white mb-4">Shop</h3>
            <ul className="space-y-2.5">
              {[
                { label: 'Toys', href: '#toys' },
                { label: 'Decor', href: '#decor' },
                { label: 'Entertainment', href: '#entertainment' },
                { label: 'Featured', href: '#toys' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-primary-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-4">Contact</h3>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="https://www.etsy.com/shop/MakerSprout3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-gray-400 hover:text-primary-400 transition-colors"
                >
                  <EtsyIcon className="w-4 h-4" />
                  Order on Etsy
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/MakerSprout3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-gray-400 hover:text-primary-400 transition-colors"
                >
                  <FacebookIcon className="w-4 h-4" />
                  Message on Facebook
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/MakerSprout3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-gray-400 hover:text-primary-400 transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                  DM on Instagram
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@makersprout3d.com"
                  className="flex items-center gap-2 text-sm text-gray-400 hover:text-primary-400 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  hello@makersprout3d.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} MakerSprout3D. All rights reserved.
          </p>
          <p className="text-xs text-gray-600">
            Made with ♥ and filament
          </p>
        </div>
      </div>
    </footer>
  );
}
