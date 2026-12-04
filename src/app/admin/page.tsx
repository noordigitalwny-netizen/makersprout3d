// src/app/admin/page.tsx
// Server Component wrapper — forces dynamic rendering for the admin dashboard
export const dynamic = 'force-dynamic';

import AdminDashboard from '@/components/admin/AdminDashboard';

export default function AdminPage() {
  return <AdminDashboard />;
}
