// UI: Card component for a single product displayed in grids or lists. Includes image, title, price, and add to cart button.

'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart } from 'lucide-react';
import { Product } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/hooks/useCart';
import { formatCurrency } from '@/lib/utils';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
  tenantSlug: string;
}

export function ProductCard({ product, tenantSlug }: ProductCardProps) {
  const addItem = useCart(state => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    toast.success(`${product.name} added to cart!`);
  };

  const isOutOfStock = product.stock <= 0;

  return (
    <Card className="group overflow-hidden rounded-xl border-border/50 bg-background hover:shadow-lg transition-all">
      <Link href={`/store/${tenantSlug}/products/${product.id || (product as any)._id}`}>
        <div className="relative aspect-square overflow-hidden bg-muted">
          {product.images && product.images[0] ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-muted-foreground">
              No Image
            </div>
          )}
          {product.compareAtPrice && product.compareAtPrice > product.price && (
            <Badge className="absolute left-2 top-2 bg-destructive text-destructive-foreground">Sale</Badge>
          )}
          {isOutOfStock && (
            <Badge className="absolute left-2 top-2 bg-secondary text-secondary-foreground">Out of Stock</Badge>
          )}
        </div>
      </Link>
      
      <CardContent className="p-4">
        <div className="flex flex-col gap-1">
          <Link href={`/store/${tenantSlug}/products/${product.id || (product as any)._id}`}>
            <h3 className="font-semibold line-clamp-1 group-hover:text-primary transition-colors">
              {product.name}
            </h3>
          </Link>
          <div className="flex items-center gap-2">
            <span className="font-bold">{formatCurrency(product.price)}</span>
            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <span className="text-sm text-muted-foreground line-through">
                {formatCurrency(product.compareAtPrice)}
              </span>
            )}
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="p-4 pt-0">
        <Button 
          className="w-full gap-2 transition-all" 
          variant={isOutOfStock ? "secondary" : "default"}
          disabled={isOutOfStock}
          onClick={handleAddToCart}
        >
          <ShoppingCart className="h-4 w-4" />
          {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
        </Button>
      </CardFooter>
    </Card>
  );
}
