// src/app/admin/orders/page.tsx
// Server Component wrapper — forces dynamic rendering for the orders list
export const dynamic = 'force-dynamic';

import AdminNavbar from '@/components/admin/AdminNavbar';
import OrdersPanel from '@/components/admin/OrdersPanel';

export default function AdminOrdersPage() {
  return (
    <>
      <AdminNavbar />
      <OrdersPanel />
    </>
  );
}
