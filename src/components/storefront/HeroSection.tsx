// src/components/storefront/HeroSection.tsx
import Image from 'next/image';
import { MessageCircle } from 'lucide-react';
import { SOCIAL } from '@/lib/shop';

export default function HeroSection() {
  return (
    <section id="hero" className="overflow-hidden bg-white" aria-labelledby="hero-heading">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 pt-8 pb-12 sm:px-6 sm:pt-12 md:grid-cols-[1.05fr_1fr] md:gap-12 md:pt-16 md:pb-20">
        <div className="animate-rise">
          <h1
            id="hero-heading"
            className="extruded font-display text-[2.6rem] leading-[1.02] font-extrabold sm:text-6xl lg:text-7xl"
          >
            Small things, printed layer by layer.
          </h1>

          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-soft">
            Toys, home décor and tabletop game pieces, 3D printed and checked by hand.
            Order here and we’ll ship it, or pick it up locally.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href="#toys"
              className="inline-flex h-13 items-center justify-center rounded-full bg-ink px-7 text-base font-bold text-white transition-colors hover:bg-sprout-dark active:scale-[0.98]"
            >
              Browse the shop
            </a>
            <a
              href={SOCIAL.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-full border-2 border-ink px-7 text-base font-bold text-ink transition-colors hover:bg-bed active:scale-[0.98]"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Ask about custom orders
            </a>
          </div>
        </div>

        {/* Photo on a "print bed" of layer lines */}
        <div className="relative">
          <div
            className="layer-lines absolute -right-4 -bottom-4 left-6 top-6 rounded-[2rem] bg-bed sm:-right-6 sm:-bottom-6"
            aria-hidden="true"
          />
          <Image
            src="/hero-banner.jpg"
            alt="A 3D printed castle, coral lattice vases and a green dinosaur figure"
            width={1376}
            height={768}
            priority
            fetchPriority="high"
            sizes="(max-width: 768px) 100vw, 50vw"
            className="relative aspect-[4/3] w-full rounded-[2rem] object-cover"
          />
        </div>
      </div>
    </section>
  );
}
