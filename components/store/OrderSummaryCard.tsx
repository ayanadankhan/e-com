// UI: Order summary block for checkout showing subtotal, tax, shipping, and total.

'use client';

import { useCart } from '@/hooks/useCart';
import { formatCurrency } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';
import { CartItem } from './CartItem';
import { useTenant } from '@/hooks/useTenant';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function OrderSummaryCard({ tenantSlug, showCheckoutButton }: { tenantSlug?: string; showCheckoutButton?: boolean }) {
  const { items, getTotal, getItemCount } = useCart();
  const { slug } = useTenant();

  const subtotal = getTotal();
  const tax = subtotal * 0.1; // 10% example tax
  const shipping = subtotal > 0 ? 15 : 0; // Flat rate $15
  const total = subtotal + tax + shipping;

  return (
    <div className="rounded-xl border bg-card text-card-foreground shadow">
      <div className="p-6">
        <h3 className="text-xl font-bold tracking-tight mb-4">Order Summary</h3>
        
        <div className="space-y-4 mb-6 max-h-[400px] overflow-y-auto pr-2">
          {items.map((item) => (
            <div key={item.product.id || (item.product as any)._id}>
              <CartItem item={item} tenantSlug={slug || ''} readOnly />
              <Separator className="mt-4" />
            </div>
          ))}
          {items.length === 0 && (
            <p className="text-muted-foreground text-sm py-4 text-center">Your cart is empty.</p>
          )}
        </div>
        
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal ({getItemCount()} items)</span>
            <span className="font-medium">{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Shipping</span>
            <span className="font-medium">{formatCurrency(shipping)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Estimated Tax</span>
            <span className="font-medium">{formatCurrency(tax)}</span>
          </div>
          
          <Separator className="my-4" />
          
          <div className="flex justify-between items-center pb-2">
            <span className="text-base font-semibold">Total</span>
            <span className="text-xl font-bold text-primary">{formatCurrency(total)}</span>
          </div>
        </div>
      </div>
      {showCheckoutButton && (
        <div className="p-6 pt-0">
          <Link href={`/store/${slug || tenantSlug}/checkout`}>
            <Button className="w-full text-lg h-12 rounded-xl" size="lg">
              Proceed to Checkout
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}
