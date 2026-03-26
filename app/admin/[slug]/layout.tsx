import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminTopbar } from '@/components/admin/AdminTopbar';

export default async function AdminLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const session = await auth();
  const { slug } = await params;

  if (!session?.user) {
    redirect('/login');
  }

  // Authorize: Only SUPER_ADMIN, STORE_OWNER, and CASHIER can access Admin Area
  if (['CUSTOMER'].includes(session.user.role || 'CUSTOMER')) {
    redirect('/unauthorized');
  }

  // Tenant Isolation: Ensure the user belongs to this store
  if (session.user.role !== 'SUPER_ADMIN' && (session.user as any).tenantSlug !== slug) {
    redirect('/unauthorized');
  }

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <AdminSidebar 
        userRole={session.user.role as string} 
        storeName={(session.user as any).tenantName || 'Salemore Admin'} 
      />
      <div className="flex flex-1 flex-col pl-16 md:pl-64 transition-all duration-300">
        <AdminTopbar />
        <main className="flex-1 p-6 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
