// UI: A line item in POS cart.

'use client';

import { Minus, Plus, Trash2 } from 'lucide-react';
import { CartItem as ICartItem } from '@/types';
import { usePOSCart } from '@/hooks/usePOSCart';
import { formatCurrency } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface POSCartItemProps {
  item: ICartItem;
  onSelect?: () => void;
  isSelected?: boolean;
}

export function POSCartItem({ item, onSelect, isSelected }: POSCartItemProps) {
  const { updateQuantity, removeItem } = usePOSCart();
  const product = item.product;
  const productId = product.id || (product as any)._id;

  return (
    <div 
      className={`flex items-center gap-3 p-3 border-b hover:bg-muted/50 cursor-pointer ${isSelected ? 'bg-muted' : ''}`}
      onClick={onSelect}
    >
      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-sm truncate">{product.name}</h4>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-muted-foreground text-xs">
            {formatCurrency(product.price)} x {item.quantity}
          </span>
        </div>
      </div>
      
      <div className="font-semibold text-right min-w-[70px]">
        {formatCurrency(product.price * item.quantity)}
      </div>

      <div className="flex flex-col gap-1 items-end">
        <div className="flex items-center bg-background rounded-md border h-8">
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-full w-8 rounded-none rounded-l-md" 
            onClick={(e) => { e.stopPropagation(); updateQuantity(productId, item.quantity - 1); }}
          >
            <Minus className="h-3 w-3" />
          </Button>
          <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-full w-8 rounded-none rounded-r-md" 
            onClick={(e) => { e.stopPropagation(); updateQuantity(productId, item.quantity + 1); }}
          >
            <Plus className="h-3 w-3" />
          </Button>
        </div>
      </div>
    </div>
  );
}
