// src/app/admin/login/page.tsx
// Server Component wrapper — forces dynamic rendering for the login page
export const dynamic = 'force-dynamic';

import AdminLoginForm from '@/components/admin/AdminLoginForm';

export default function AdminLoginPage() {
  return <AdminLoginForm />;
}
