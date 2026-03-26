// UI: POS category filter row for quick touch navigation.

'use client';

import { Category } from '@/types';
import { Button } from '@/components/ui/button';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

interface POSCategoryFilterProps {
  categories: Category[];
  activeId: string | null;
  onSelect: (id: string | null) => void;
}

export function POSCategoryFilter({ categories, activeId, onSelect }: POSCategoryFilterProps) {
  return (
    <div className="w-full bg-background border-b z-10 sticky top-0">
      <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex p-3 gap-2">
          <Button
            key="all"
            variant={activeId === null ? "default" : "secondary"}
            className="rounded-full px-6 whitespace-nowrap shrink-0"
            onClick={() => onSelect(null)}
          >
            All Items
          </Button>
          
          {categories.map((category) => {
            const catId = category.id || (category as any)._id;
            return (
              <Button
                key={catId}
                variant={activeId === catId ? "default" : "secondary"}
                className="rounded-full px-6 whitespace-nowrap shrink-0"
                onClick={() => onSelect(catId)}
              >
                {category.name}
              </Button>
            );
          })}
        </div>
        <ScrollBar orientation="horizontal" className="hidden" />
      </ScrollArea>
    </div>
  );
}
