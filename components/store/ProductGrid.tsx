// UI: Responsive grid layout wrapper for displaying lists of ProductCard components.

import React from 'react';
import { cn } from '@/lib/utils';
import { Product } from '@/types';
import { ProductCard } from './ProductCard';

interface ProductGridProps extends React.HTMLAttributes<HTMLDivElement> {
  products: Product[];
  tenantSlug: string;
}

export function ProductGrid({ products, tenantSlug, className, ...props }: ProductGridProps) {
  if (!products || products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center border rounded-xl border-dashed">
        <p className="text-lg font-medium text-muted-foreground">No products found.</p>
        <p className="text-sm text-muted-foreground mt-1">Try adjusting your filters or search query.</p>
      </div>
    );
  }

  return (
    <div 
      className={cn(
        "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6",
        className
      )} 
      {...props}
    >
      {products.map((product) => (
        <ProductCard 
          key={product.id || (product as any)._id} 
          product={product} 
          tenantSlug={tenantSlug} 
        />
      ))}
    </div>
  );
}
