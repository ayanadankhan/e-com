// UI: Categories list table for Admin Dashboard

'use client';

import { Button } from '@/components/ui/button';
import { Edit, Image as ImageIcon, MoreHorizontal, Trash } from 'lucide-react';
import Link from 'next/link';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import Image from 'next/image';

interface Category {
  id?: string;
  _id?: string;
  name: string;
  slug: string;
  image?: string;
  productCount?: number;
}

interface CategoriesTableProps {
  categories: Category[];
  tenantSlug: string;
}

export function CategoriesTable({ categories, tenantSlug }: CategoriesTableProps) {
  return (
    <div className="rounded-md border bg-card">
      <div className="w-full overflow-auto">
        <table className="w-full caption-bottom text-sm">
          <thead className="[&_tr]:border-b">
            <tr className="border-b transition-colors hover:bg-muted/50">
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground w-[40px]"></th>
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground w-[60px]">Image</th>
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Name</th>
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Slug</th>
              <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">Products</th>
              <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground w-[80px]">Actions</th>
            </tr>
          </thead>
          <tbody className="[&_tr:last-child]:border-0">
            {categories.map((category) => {
              const categoryId = category.id || (category as any)._id;
              
              return (
              <tr key={categoryId} className="border-b transition-colors hover:bg-muted/50">
                <td className="p-4 align-middle">
                  <input type="checkbox" className="rounded border-gray-300" />
                </td>
                <td className="p-4 align-middle">
                  <div className="h-10 w-10 relative rounded-md border bg-muted overflow-hidden flex items-center justify-center">
                    {category.image ? (
                      <Image src={category.image} alt={category.name} fill className="object-cover" />
                    ) : (
                      <ImageIcon className="h-4 w-4 text-muted-foreground" />
                    )}
                  </div>
                </td>
                <td className="p-4 align-middle font-medium">
                  {category.name}
                </td>
                <td className="p-4 align-middle text-muted-foreground">{category.slug}</td>
                <td className="p-4 align-middle text-right">
                  {category.productCount || 0}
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
                        <Link href={`/admin/${tenantSlug}/categories/${categoryId}`}>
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
            {categories.length === 0 && (
              <tr>
                <td colSpan={6} className="h-24 text-center text-muted-foreground">
                  No categories found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
