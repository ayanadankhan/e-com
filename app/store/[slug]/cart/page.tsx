'use client';

import { useCart } from '@/hooks/useCart';
import { useTenant } from '@/hooks/useTenant';
import { CartItem } from '@/components/store/CartItem';
import { OrderSummaryCard } from '@/components/store/OrderSummaryCard';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function CartPage() {
  const { items, getItemCount } = useCart();
  const { slug } = useTenant();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 flex flex-col items-center justify-center text-center">
        <h1 className="text-4xl font-bold tracking-tight mb-4">Your Cart is Empty</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Looks like you haven't added anything to your cart yet.
        </p>
        <Link href={`/store/${slug}/products`}>
          <Button size="lg" className="rounded-xl h-14 text-lg">
            Continue Shopping
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 pb-24 md:pb-8 min-h-screen">
      <h1 className="text-3xl font-bold tracking-tight mb-8">Your Cart ({getItemCount()} items)</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8">
          <div className="bg-card border rounded-2xl p-6 shadow-sm space-y-4">
            {items.map((item) => {
              const productId = item.product.id || (item.product as any)._id;
              return (
                <div key={productId}>
                  <CartItem item={item} tenantSlug={slug || 'demo'} />
                  <Separator className="my-4" />
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-4 h-fit lg:sticky lg:top-8">
          <OrderSummaryCard tenantSlug={slug || 'demo'} showCheckoutButton={true} />
        </div>
      </div>
    </div>
  );
}
