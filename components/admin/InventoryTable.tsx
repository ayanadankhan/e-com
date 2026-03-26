// UI: Inventory tracker table with bold low stock warnings.

'use client';

import { Product } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { AlertTriangle, Save } from 'lucide-react';

interface InventoryTableProps {
  products: Product[];
}

export function InventoryTable({ products }: InventoryTableProps) {
  return (
    <div className="rounded-md border">
      <div className="w-full overflow-auto">
        <table className="w-full caption-bottom text-sm">
          <thead className="[&_tr]:border-b">
            <tr className="border-b transition-colors hover:bg-muted/50">
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground w-[300px]">Product Name</th>
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">SKU</th>
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Status</th>
              <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground w-[150px]">Stock Level</th>
              <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground w-[100px]">Update</th>
            </tr>
          </thead>
          <tbody className="[&_tr:last-child]:border-0">
            {products.map((product) => {
              const productId = product.id || (product as any)._id;
              const isLowStock = product.stock > 0 && product.stock <= 5;
              const isOutOfStock = product.stock <= 0;
              
              return (
              <tr key={productId} className="border-b transition-colors hover:bg-muted/50">
                <td className="p-4 align-middle font-medium">
                  {product.name}
                  {isLowStock && <AlertTriangle className="inline ml-2 h-4 w-4 text-amber-500" />}
                  {isOutOfStock && <AlertTriangle className="inline ml-2 h-4 w-4 text-rose-500" />}
                </td>
                <td className="p-4 align-middle text-muted-foreground">{product.sku}</td>
                <td className="p-4 align-middle">
                  {isOutOfStock ? (
                    <Badge variant="destructive">Out of Stock</Badge>
                  ) : isLowStock ? (
                    <Badge variant="outline" className="border-amber-500 text-amber-500">Low Stock</Badge>
                  ) : (
                    <Badge variant="secondary">In Stock</Badge>
                  )}
                </td>
                <td className="p-4 align-middle text-right">
                  <Input type="number" defaultValue={product.stock} className="w-20 text-right ml-auto" />
                </td>
                <td className="p-4 align-middle text-right">
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-primary">
                    <Save className="h-4 w-4" />
                  </Button>
                </td>
              </tr>
            )})}
            {products.length === 0 && (
              <tr>
                <td colSpan={5} className="h-24 text-center text-muted-foreground">
                  No inventory data.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
