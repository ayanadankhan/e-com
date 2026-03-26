import { Button } from '@/components/ui/button';
import { Download, Upload } from 'lucide-react';
import { InventoryTable } from '@/components/admin/InventoryTable';

export default function AdminInventoryPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Inventory</h2>
          <p className="text-muted-foreground">Manage stock levels and receive warnings for low stock.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Upload className="h-4 w-4" /> Import Count
          </Button>
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" /> Export
          </Button>
        </div>
      </div>

      <div className="bg-card rounded-xl border mt-6">
        <InventoryTable products={[]} />
      </div>
    </div>
  );
}
