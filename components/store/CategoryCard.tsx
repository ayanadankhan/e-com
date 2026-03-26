// UI: Browse category card with category image and name. Used in the home page or categories page.

import Link from 'next/link';
import Image from 'next/image';
import { Category } from '@/types';
import { Card, CardContent } from '@/components/ui/card';

interface CategoryCardProps {
  category: Category;
  tenantSlug: string;
}

export function CategoryCard({ category, tenantSlug }: CategoryCardProps) {
  return (
    <Link href={`/store/${tenantSlug}/products?category=${category.slug}`}>
      <Card className="group overflow-hidden rounded-xl bg-background hover:ring-2 hover:ring-primary transition-all">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
          {category.image ? (
            <Image
              src={category.image}
              alt={category.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-muted-foreground bg-primary/10">
              {category.name.substring(0, 2).toUpperCase()}
            </div>
          )}
          <div className="absolute inset-0 bg-black/40 transition-opacity group-hover:bg-black/50" />
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
            <h3 className="text-xl font-bold text-white tracking-tight">{category.name}</h3>
            {category.productCount > 0 && (
              <p className="text-sm text-white/80 mt-1">{category.productCount} Products</p>
            )}
          </div>
        </div>
      </Card>
    </Link>
  );
}
