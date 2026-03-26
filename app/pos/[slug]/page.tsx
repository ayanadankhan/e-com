'use client';

import { useState, useEffect } from 'react';
import { useTenant } from '@/hooks/useTenant';
import { POSProductGrid } from '@/components/pos/POSProductGrid';
import { POSCartPanel } from '@/components/pos/POSCartPanel';
import { POSSearchBar } from '@/components/pos/POSSearchBar';
import { POSCategoryFilter } from '@/components/pos/POSCategoryFilter';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function POSTerminalPage() {
  const { slug } = useTenant();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Demo state for products and categories (typically fetched)
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, use SWR/React Query to fetch
    const fetchData = async () => {
      if (!slug) return;
      
      try {
        const [catsRes, prodsRes] = await Promise.all([
          fetch(`/api/categories?tenantSlug=${slug}`),
          fetch(`/api/products?tenantSlug=${slug}`)
        ]);
        
        const cats = await catsRes.json();
        const prods = await prodsRes.json();
        
        if (cats.success) setCategories(cats.categories || []);
        if (prods.success) setProducts(prods.products || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, [slug]);

  // Filter logic
  const filteredProducts = products.filter(p => {
    const matchCat = activeCategory ? p.categoryId === activeCategory : true;
    const matchSearch = searchQuery 
      ? p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.sku.toLowerCase().includes(searchQuery.toLowerCase())
      : true;
    return matchCat && matchSearch;
  });

  if (loading && products.length === 0) {
    return <div className="flex items-center justify-center w-full h-full"><p className="text-xl">Initializing Terminal...</p></div>;
  }

  return (
    <div className="flex h-[calc(100vh-64px)] w-full overflow-hidden">
      {/* Left Area (Products) */}
      <div className="flex flex-col flex-1 h-full min-w-0 bg-muted/20">
        <POSSearchBar onSearch={setSearchQuery} />
        <POSCategoryFilter 
          categories={categories} 
          activeId={activeCategory} 
          onSelect={setActiveCategory} 
        />
        <ScrollArea className="flex-1">
          <POSProductGrid products={filteredProducts} />
        </ScrollArea>
      </div>
      
      {/* Right Area (Cart) */}
      <div className="w-[400px] shrink-0 h-full border-l shadow-xl z-20">
        <POSCartPanel />
      </div>
    </div>
  );
}
