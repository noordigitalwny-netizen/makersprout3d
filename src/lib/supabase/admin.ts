// src/lib/supabase/admin.ts
// Server-only Supabase client using the service role key. It bypasses
// row-level security, so use it only in trusted server code (the Stripe
// webhook) and never import it from a 'use client' file.
import { createClient } from '@supabase/supabase-js';

export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error('Supabase service role is not configured');
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}
