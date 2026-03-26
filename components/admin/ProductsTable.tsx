// UI: Products list table for Admin Dashboard with basic columns. (Will upgrade to Tanstack Table later).

'use client';

import { Product } from '@/types';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Edit, Image as ImageIcon, MoreHorizontal, Trash } from 'lucide-react';
import Link from 'next/link';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import Image from 'next/image';

interface ProductsTableProps {
  products: Product[];
  tenantSlug: string;
}

export function ProductsTable({ products, tenantSlug }: ProductsTableProps) {
  return (
    <div className="rounded-md border">
      <div className="w-full overflow-auto">
        <table className="w-full caption-bottom text-sm">
          <thead className="[&_tr]:border-b">
            <tr className="border-b transition-colors hover:bg-muted/50">
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground w-[40px]"></th>
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground w-[60px]">Image</th>
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Name</th>
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">SKU</th>
              <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">Price</th>
              <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">Stock</th>
              <th className="h-12 px-4 text-center align-middle font-medium text-muted-foreground">Status</th>
              <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground w-[80px]">Actions</th>
            </tr>
          </thead>
          <tbody className="[&_tr:last-child]:border-0">
            {products.map((product) => {
              const productId = product.id || (product as any)._id;
              
              return (
              <tr key={productId} className="border-b transition-colors hover:bg-muted/50">
                <td className="p-4 align-middle">
                  <input type="checkbox" className="rounded border-gray-300" />
                </td>
                <td className="p-4 align-middle">
                  <div className="h-10 w-10 relative rounded-md border bg-muted overflow-hidden flex items-center justify-center">
                    {product.images?.[0] ? (
                      <Image src={product.images[0]} alt={product.name} fill className="object-cover" />
                    ) : (
                      <ImageIcon className="h-4 w-4 text-muted-foreground" />
                    )}
                  </div>
                </td>
                <td className="p-4 align-middle font-medium">
                  {product.name}
                </td>
                <td className="p-4 align-middle text-muted-foreground">{product.sku}</td>
                <td className="p-4 align-middle text-right">{formatCurrency(product.price)}</td>
                <td className="p-4 align-middle text-right">
                  <Badge variant={product.stock > 10 ? "outline" : product.stock > 0 ? "secondary" : "destructive"}>
                    {product.stock} in stock
                  </Badge>
                </td>
                <td className="p-4 align-middle text-center">
                  <Switch checked={product.isActive} />
                </td>
                <td className="p-4 align-middle text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                        <Link href={`/admin/${tenantSlug}/products/${productId}`}>
                          <Edit className="mr-2 h-4 w-4" /> Edit
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive focus:text-destructive">
                        <Trash className="mr-2 h-4 w-4" /> Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            )})}
            {products.length === 0 && (
              <tr>
                <td colSpan={8} className="h-24 text-center text-muted-foreground">
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
