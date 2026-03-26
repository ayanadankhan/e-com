import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { POSSessionBar } from '@/components/pos/POSSessionBar';

export default async function POSLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const session = await auth();

  if (!session?.user) {
    redirect('/login');
  }

  // Authorize: Roles that can use POS
  if (session.user.role === 'CUSTOMER') {
    redirect('/unauthorized');
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-background text-foreground">
      <POSSessionBar />
      <main className="flex-1 overflow-hidden" suppressHydrationWarning>
        {children}
      </main>
    </div>
  );
}
