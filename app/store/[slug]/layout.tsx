import { StorefrontHeader } from '@/components/store/StorefrontHeader';
import { StorefrontFooter } from '@/components/store/StorefrontFooter';
import connectDB from '@/lib/db';
import { Tenant } from '@/models/Tenant';
import { notFound } from 'next/navigation';

export default async function StoreLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  
  await connectDB();
  const tenant = await Tenant.findOne({ slug });

  if (!tenant) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <StorefrontHeader storeName={tenant.name || 'Store'} />
      <main className="flex-1">
        {children}
      </main>
      <StorefrontFooter storeName={tenant.name || 'Store'} />
    </div>
  );
}
