// UI: Right panel cart in POS view.

'use client';

import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { usePOSCart } from '@/hooks/usePOSCart';
import { formatCurrency } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { POSCartItem } from './POSCartItem';
import { POSPaymentModal } from './POSPaymentModal';

export function POSCartPanel() {
  const { items, clearCart, getSubtotal, getTax, getTotal, discount } = usePOSCart();
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);

  const subtotal = getSubtotal();
  const tax = getTax();
  const total = getTotal();

  return (
    <div className="flex flex-col h-full bg-background border-l">
      {/* List Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <h2 className="font-semibold text-lg flex items-center gap-2">
          Current Sale
          <span className="bg-primary/10 text-primary text-xs px-2 py-0.5 rounded-full">
            {items.reduce((acc, item) => acc + item.quantity, 0)} items
          </span>
        </h2>
        <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive/90 hover:bg-destructive/10" onClick={clearCart} title="Clear Sale">
          <Trash2 className="h-5 w-5" />
        </Button>
      </div>

      {/* Cart Items */}
      <ScrollArea className="flex-1">
        {items.length === 0 ? (
          <div className="flex h-full items-center justify-center p-8 text-muted-foreground flex-col gap-2">
            <span className="text-4xl text-muted-foreground/30">🛒</span>
            <p>Scan barcode or tap products to add</p>
          </div>
        ) : (
          <div className="pb-20 md:pb-0">
            {items.map((item) => {
              const id = item.product.id || (item.product as any)._id;
              return (
                <POSCartItem 
                  key={id} 
                  item={item} 
                  isSelected={selectedItemId === id}
                  onSelect={() => setSelectedItemId(id)}
                />
              );
            })}
          </div>
        )}
      </ScrollArea>

      {/* Summary Footer */}
      <div className="bg-card border-t p-4 space-y-3">
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>Subtotal</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>
        {discount > 0 && (
          <div className="flex justify-between text-sm text-destructive">
            <span>Discount</span>
            <span>-{formatCurrency(discount)}</span>
          </div>
        )}
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>Tax</span>
          <span>{formatCurrency(tax)}</span>
        </div>
        
        <div className="pt-3 border-t flex justify-between items-center bg-card">
          <span className="text-lg font-bold">Total</span>
          <span className="text-3xl font-bold text-primary">{formatCurrency(total)}</span>
        </div>

        <Button 
          className="w-full h-16 text-xl font-bold rounded-xl mt-4" 
          size="lg"
          disabled={items.length === 0}
          onClick={() => setPaymentModalOpen(true)}
        >
          Charge {formatCurrency(total)}
        </Button>
      </div>

      <POSPaymentModal 
        open={paymentModalOpen} 
        onOpenChange={setPaymentModalOpen} 
        amount={total} 
      />
    </div>
  );
}
