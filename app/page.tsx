import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';

export default async function HomePage() {
  const session = await auth();

  // If logged in, redirect to their tenant admin or POS based on role
  if ((session?.user as any)?.tenantId) {
    // In a real app we would lookup the tenant slug
    // For now we'll redirect to a generic loading/router page or assume login handles it
    redirect('/login');
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-24 text-center">
      <h1 className="text-5xl font-extrabold tracking-tight sm:text-[5rem] mb-6">
        Salemore <span className="text-primary">Commerce</span>
      </h1>
      <p className="text-xl text-muted-foreground mb-8 max-w-2xl">
        The all-in-one multi-tenant commerce platform. Run your online store, manage inventory, and point of sale from an integrated dashboard.
      </p>
      <div className="flex gap-4">
        <a 
          href="/login" 
          className="rounded-full bg-primary text-primary-foreground px-8 py-3 font-semibold hover:bg-primary/90 transition"
        >
          Sign In
        </a>
        <a 
          href="/register" 
          className="rounded-full bg-secondary text-secondary-foreground px-8 py-3 font-semibold hover:bg-secondary/80 transition"
        >
          Create Store
        </a>
      </div>
    </div>
  );
}
