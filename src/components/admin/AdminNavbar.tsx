// src/components/admin/AdminNavbar.tsx
'use client';
import { useRouter, usePathname } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import Image from 'next/image';
import { LogOut, Home } from 'lucide-react';
import Link from 'next/link';

export default function AdminNavbar() {
  const router = useRouter();
  const pathname = usePathname();
  const supabase = createClient();

  async function handleSignOut() {
    await supabase.auth.signOut();
    router.replace('/admin/login');
  }

  return (
    <header className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center">
            <Image src="/logo-mark.png" alt="" width={256} height={256} className="w-8 h-8" />
          </div>
          <div className="hidden sm:block">
            <span className="font-display font-bold text-white text-sm">MakerSprout3D</span>
            <span className="block text-xs text-gray-400">Admin Dashboard</span>
          </div>
        </div>

        {/* Sections */}
        <nav className="flex items-center gap-1 rounded-xl bg-gray-800 p-1" aria-label="Admin sections">
          {[
            { href: '/admin', label: 'Products' },
            { href: '/admin/orders', label: 'Orders' },
          ].map((tab) => (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={pathname === tab.href ? 'page' : undefined}
              className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors ${
                pathname === tab.href ? 'bg-gray-950 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              {tab.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Link
            href="/"
            id="admin-view-site-btn"
            target="_blank"
            className="flex items-center gap-1.5 text-gray-400 hover:text-white text-sm px-3 py-2 rounded-lg hover:bg-gray-800 transition-colors"
          >
            <Home className="w-4 h-4" />
            <span className="hidden sm:inline">View Site</span>
          </Link>
          <button
            id="admin-sign-out-btn"
            onClick={handleSignOut}
            className="flex items-center gap-1.5 text-gray-400 hover:text-secondary-400 text-sm px-3 py-2 rounded-lg hover:bg-gray-800 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </div>
    </header>
  );
}
