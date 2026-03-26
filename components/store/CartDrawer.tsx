// UI: Slide-out cart panel (sheet) showing items, subtotal, and checkout button.

'use client';

import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { formatCurrency } from '@/lib/utils';
import { CartItem } from './CartItem';
import { useTenant } from '@/hooks/useTenant';

export function CartDrawer() {
  const { items, getTotal, getItemCount } = useCart();
  const { slug } = useTenant();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="relative group">
          <ShoppingCart className="h-5 w-5 transition-transform group-hover:scale-110" />
          {getItemCount() > 0 && (
            <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground animate-in zoom-in">
              {getItemCount()}
            </span>
          )}
          <span className="sr-only">Open cart</span>
        </Button>
      </SheetTrigger>
      <SheetContent className="flex w-full flex-col sm:max-w-lg">
        <SheetHeader className="px-1">
          <SheetTitle>Your Cart ({getItemCount()})</SheetTitle>
        </SheetHeader>
        
        {items.length > 0 ? (
          <>
            <ScrollArea className="flex-1 -mx-4 px-4 overflow-y-auto mt-4">
              <div className="space-y-4 pr-4">
                {items.map((item) => (
                  <div key={item.product.id || (item.product as any)._id}>
                    <CartItem item={item} tenantSlug={slug || ''} />
                    <Separator className="mt-4" />
                  </div>
                ))}
              </div>
            </ScrollArea>
            
            <div className="space-y-4 pt-6">
              <Separator />
              <div className="flex items-center justify-between text-lg font-semibold">
                <span>Subtotal</span>
                <span>{formatCurrency(getTotal())}</span>
              </div>
              <p className="text-sm text-muted-foreground text-center">
                Shipping and taxes calculated at checkout.
              </p>
              <SheetFooter className="mt-4 sm:justify-center">
                <SheetTrigger asChild>
                  <Link href={`/store/${slug}/cart`} className="w-full">
                    <Button variant="outline" className="w-full">
                      View Cart
                    </Button>
                  </Link>
                </SheetTrigger>
                <SheetTrigger asChild>
                  <Link href={`/store/${slug}/checkout`} className="w-full">
                    <Button className="w-full mt-2 sm:mt-0">
                      Checkout
                    </Button>
                  </Link>
                </SheetTrigger>
              </SheetFooter>
            </div>
          </>
        ) : (
          <div className="flex h-full flex-col items-center justify-center space-y-4">
            <ShoppingCart className="h-16 w-16 text-muted-foreground opacity-20" />
            <div className="text-xl font-medium text-muted-foreground">Your cart is empty</div>
            <SheetTrigger asChild>
              <Link href={`/store/${slug}/products`}>
                <Button variant="default" className="mt-4">
                  Continue Shopping
                </Button>
              </Link>
            </SheetTrigger>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
