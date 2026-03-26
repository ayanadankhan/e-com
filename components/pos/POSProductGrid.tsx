// UI: Touchscreen-friendly product grid for POS.

'use client';

import { Product } from '@/types';
import { usePOSCart } from '@/hooks/usePOSCart';
import { formatCurrency } from '@/lib/utils';
import { Card } from '@/components/ui/card';
import Image from 'next/image';

interface POSProductGridProps {
  products: Product[];
}

export function POSProductGrid({ products }: POSProductGridProps) {
  const { addItem } = usePOSCart();

  if (!products.length) {
    return (
      <div className="flex h-full items-center justify-center p-8 text-center border-2 border-dashed rounded-lg m-4">
        <p className="text-muted-foreground text-lg">No products found in this category.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 p-4 auto-rows-max">
      {products.map((product) => {
        const productId = product.id || (product as any)._id;
        return (
          <Card 
            key={productId}
            className="overflow-hidden cursor-pointer hover:ring-2 hover:ring-primary transition-all active:scale-95 bg-card flex flex-col h-[180px]"
            onClick={() => addItem(product)}
          >
            <div className="relative h-2/3 w-full bg-muted">
              {product.images?.[0] ? (
                <Image src={product.images[0]} alt={product.name} fill className="object-cover" />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-xs text-muted-foreground">
                  No Image
                </div>
              )}
            </div>
            <div className="p-2 flex h-1/3 flex-col justify-between">
              <h3 className="font-semibold text-xs leading-tight line-clamp-2">{product.name}</h3>
              <p className="font-bold text-sm text-primary">{formatCurrency(product.price)}</p>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
