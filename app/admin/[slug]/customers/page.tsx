import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import { CustomersTable } from '@/components/admin/CustomersTable';

export default async function AdminCustomersPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Customers</h2>
          <p className="text-muted-foreground">Manage your clientele across all channels.</p>
        </div>
        <Button variant="outline" className="gap-2">
          <Download className="h-4 w-4" /> Export
        </Button>
      </div>

      <div className="bg-card rounded-xl border mt-6">
        <CustomersTable customers={[]} tenantSlug={slug} />
      </div>
    </div>
  );
}
