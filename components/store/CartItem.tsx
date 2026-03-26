// UI: A single row in a cart list showing the product, quantity controls, and total price.

'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { CartItem as ICartItem } from '@/types';
import { useCart } from '@/hooks/useCart';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/utils';

interface CartItemProps {
  item: ICartItem;
  tenantSlug: string;
  readOnly?: boolean;
}

export function CartItem({ item, tenantSlug, readOnly = false }: CartItemProps) {
  const { updateQuantity, removeItem } = useCart();
  const product = item.product;
  const productId = product.id || (product as any)._id;

  const handleDecrease = () => {
    if (item.quantity > 1) {
      updateQuantity(productId, item.quantity - 1);
    } else {
      removeItem(productId);
    }
  };

  const handleIncrease = () => {
    if (item.quantity < product.stock) {
      updateQuantity(productId, item.quantity + 1);
    }
  };

  return (
    <div className="flex py-4 items-center gap-4">
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md border bg-muted">
        {product.images?.[0] ? (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover"
          />
        ) : (
          <div className="h-full w-full flex items-center justify-center bg-secondary text-xs text-muted-foreground p-1 text-center">
            No Image
          </div>
        )}
      </div>
      
      <div className="flex flex-1 flex-col justify-between">
        <div className="flex justify-between gap-2">
          <Link href={`/store/${tenantSlug}/products/${productId}`} className="font-medium hover:text-primary transition-colors line-clamp-2 text-sm">
            {product.name}
          </Link>
          <span className="font-semibold text-sm whitespace-nowrap">
            {formatCurrency(product.price * item.quantity)}
          </span>
        </div>
        
        <div className="text-muted-foreground text-xs mb-2">
          {formatCurrency(product.price)} each
        </div>

        {!readOnly && (
          <div className="flex items-center justify-between">
            <div className="flex items-center rounded-md border">
              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-r-none" onClick={handleDecrease}>
                <Minus className="h-3 w-3" />
              </Button>
              <div className="flex h-8 w-8 items-center justify-center text-sm font-medium">
                {item.quantity}
              </div>
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8 rounded-l-none" 
                onClick={handleIncrease}
                disabled={item.quantity >= product.stock}
              >
                <Plus className="h-3 w-3" />
              </Button>
            </div>
            
            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10" onClick={() => removeItem(productId)}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        )}
        
        {readOnly && (
          <div className="text-sm font-medium">
            Qty: {item.quantity}
          </div>
        )}
      </div>
    </div>
  );
}
