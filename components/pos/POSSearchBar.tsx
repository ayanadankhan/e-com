// UI: Product search and barcode scan input for POS.

'use client';

import { useState } from 'react';
import { Search, Barcode } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useDebounce } from '@/hooks/useDebounce';
import { useEffect } from 'react';

interface POSSearchBarProps {
  onSearch: (query: string) => void;
}

export function POSSearchBar({ onSearch }: POSSearchBarProps) {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    onSearch(debouncedQuery);
  }, [debouncedQuery, onSearch]);

  return (
    <div className="relative w-full p-3 bg-card border-b">
      <div className="relative flex items-center w-full">
        <Search className="absolute left-3 h-5 w-5 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search items or scan barcode..."
          className="pl-10 pr-10 h-14 text-lg rounded-xl bg-background border-2 focus-visible:ring-primary focus-visible:border-primary"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus // Ideal for barcode scanner setup
        />
        <div className="absolute right-3 p-1 bg-muted rounded-md pointer-events-none">
          <Barcode className="h-5 w-5 text-muted-foreground" />
        </div>
      </div>
    </div>
  );
}
