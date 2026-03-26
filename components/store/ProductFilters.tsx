// UI: Sidebar for product listing. Contains category checkboxes, price range slider, and in-stock toggle.

'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Category } from '@/types';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useTenant } from '@/hooks/useTenant';

interface ProductFiltersProps {
  categories: Category[];
}

export function ProductFilters({ categories }: ProductFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { slug } = useTenant();

  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [inStock, setInStock] = useState(false);

  const applyFilters = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('minPrice', priceRange[0].toString());
    params.set('maxPrice', priceRange[1].toString());
    if (inStock) {
      params.set('inStock', 'true');
    } else {
      params.delete('inStock');
    }
    router.push(`/store/${slug}/products?${params.toString()}`);
  };

  const handleCategoryChange = (categorySlug: string, checked: boolean) => {
    const params = new URLSearchParams(searchParams.toString());
    if (checked) {
      params.set('category', categorySlug);
    } else {
      params.delete('category');
    }
    router.push(`/store/${slug}/products?${params.toString()}`);
  };

  const activeCategory = searchParams.get('category');

  return (
    <div className="w-full space-y-8">
      <div>
        <h3 className="text-lg font-semibold mb-4">Categories</h3>
        <ScrollArea className="h-[200px] pr-4">
          <div className="space-y-3">
            {categories.map((category) => (
              <div key={category.id || (category as any)._id} className="flex items-center space-x-2">
                <Checkbox 
                  id={`cat-${category.slug}`} 
                  checked={activeCategory === category.slug}
                  onCheckedChange={(c) => handleCategoryChange(category.slug, c as boolean)}
                />
                <Label htmlFor={`cat-${category.slug}`} className="cursor-pointer text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  {category.name}
                  <span className="text-muted-foreground ml-1 text-xs">({category.productCount})</span>
                </Label>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Price Range</h3>
          <span className="text-sm text-muted-foreground">${priceRange[0]} - ${priceRange[1]}</span>
        </div>
        <Slider
          defaultValue={[0, 1000]}
          max={2000}
          step={10}
          value={priceRange}
          onValueChange={setPriceRange}
          onValueCommit={applyFilters}
          className="mb-6"
        />
      </div>

      <div className="flex items-center space-x-2">
        <Switch 
          id="in-stock" 
          checked={inStock} 
          onCheckedChange={(c) => {
            setInStock(c);
            setTimeout(applyFilters, 100);
          }} 
        />
        <Label htmlFor="in-stock">In Stock Only</Label>
      </div>

      <Button className="w-full mt-4" variant="outline" onClick={() => router.push(`/store/${slug}/products`)}>
        Clear Filters
      </Button>
    </div>
  );
}
