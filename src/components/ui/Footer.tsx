// src/components/ui/Footer.tsx
import { Mail, ShoppingBag } from 'lucide-react';
import SproutMark from './SproutMark';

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
  return <ShoppingBag className={className} aria-hidden="true" />;
}

const footerSocialLinks = [
  { href: 'https://www.facebook.com/MakerSprout3D', icon: <FacebookIcon className="w-5 h-5" />, label: 'Facebook', id: 'footer-facebook' },
  { href: 'https://www.instagram.com/MakerSprout3D', icon: <InstagramIcon className="w-5 h-5" />, label: 'Instagram', id: 'footer-instagram' },
  { href: 'https://www.etsy.com/shop/MakerSprout3D', icon: <EtsyIcon className="w-5 h-5" />, label: 'Etsy', id: 'footer-etsy' },
];

export default function Footer() {
  const linkClass =
    'inline-flex min-h-11 items-center gap-2.5 text-[0.95rem] text-white/75 transition-colors hover:text-white';
  return (
    <footer className="bg-ink pt-12 pb-8 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2">
              <SproutMark className="h-8 w-8" />
              <span className="font-display text-xl font-extrabold">
                MakerSprout<span className="text-coral">3D</span>
              </span>
            </div>
            <p className="mt-3 max-w-xs text-[0.95rem] leading-relaxed text-white/70">
              3D printed toys, décor and game pieces, printed layer by layer.
            </p>
            <div className="mt-5 flex gap-2">
              {footerSocialLinks.map((social) => (
                <a
                  key={social.id}
                  id={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-sprout"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-base font-bold">Shop</h3>
            <ul className="mt-2">
              {[
                { label: 'Toys & figures', href: '#toys' },
                { label: 'Home décor', href: '#decor' },
                { label: 'Tabletop & games', href: '#entertainment' },
              ].map((link) => (
                <li key={link.label}>
                  <a href={link.href} className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-bold">Get in touch</h3>
            <ul className="mt-2">
              <li>
                <a href="https://www.etsy.com/shop/MakerSprout3D" target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <EtsyIcon className="h-4 w-4" />
                  Order on Etsy
                </a>
              </li>
              <li>
                <a href="https://www.facebook.com/MakerSprout3D" target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <FacebookIcon className="h-4 w-4" />
                  Message on Facebook
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/MakerSprout3D" target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <InstagramIcon className="h-4 w-4" />
                  DM on Instagram
                </a>
              </li>
              <li>
                <a href="mailto:hello@makersprout3d.com" className={linkClass}>
                  <Mail className="h-4 w-4" />
                  hello@makersprout3d.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-10 border-t border-white/15 pt-6 text-sm text-white/55">
          © {new Date().getFullYear()} MakerSprout3D
        </p>
      </div>
    </footer>
  );
}
