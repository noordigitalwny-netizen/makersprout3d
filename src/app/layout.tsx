// src/app/layout.tsx
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { CartProvider } from "@/components/cart/CartProvider";
import CartSheet from "@/components/cart/CartSheet";
import { SOCIAL } from "@/lib/shop";

// Tells search engines which social accounts belong to this shop
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "MakerSprout3D",
  url: "https://makersprout3d.vercel.app",
  logo: "https://makersprout3d.vercel.app/logo.png",
  sameAs: [SOCIAL.facebook, SOCIAL.instagram],
};

// Self-hosted variable fonts (SIL OFL, see ./fonts/OFL-LICENSES.txt)
const display = localFont({
  src: "./fonts/BricolageGrotesque-latin.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
  display: "swap",
});

const body = localFont({
  src: "./fonts/Figtree-latin.woff2",
  variable: "--font-figtree",
  weight: "300 900",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase: new URL('https://makersprout3d.vercel.app'),
  title: {
    default: "MakerSprout3D — 3D Printed Toys, Decor & Entertainment",
    template: "%s | MakerSprout3D",
  },
  description:
    "Discover handcrafted 3D printed toys, home décor, and entertainment pieces. Unique, high-quality prints made with care. Shop our Toys, Décor, and Entertainment collections.",
  keywords: [
    "3D printed toys", "3D printed decor", "3D printed gifts",
    "custom 3D prints", "MakerSprout3D", "tabletop games",
    "3D printing shop", "unique gifts",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://makersprout3d.vercel.app",
    siteName: "MakerSprout3D",
    title: "MakerSprout3D — 3D Printed Toys, Decor & Entertainment",
    description:
      "Handcrafted 3D printed toys, home décor, and entertainment. Unique pieces made with love.",
    images: [
      {
        url: "/hero-banner.jpg",
        width: 1200,
        height: 630,
        alt: "MakerSprout3D 3D Printed Products",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MakerSprout3D — 3D Printed Toys, Decor & Entertainment",
    description: "Handcrafted 3D printed toys, home décor, and entertainment.",
    images: ["/hero-banner.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <CartProvider>
          {children}
          <CartSheet />
        </CartProvider>
      </body>
    </html>
  );
}
