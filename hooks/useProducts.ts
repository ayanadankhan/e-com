'use client';

import { useState, useEffect } from 'react';
import { Product } from '@/types';

export function useProducts({ tenantId, categoryId, search }: { tenantId?: string, categoryId?: string, search?: string } = {}) {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function fetchProducts() {
      if (!tenantId) return;
      
      try {
        setIsLoading(true);
        let url = `/api/products?tenantId=${tenantId}`;
        if (categoryId) url += `&categoryId=${categoryId}`;
        if (search) url += `&search=${encodeURIComponent(search)}`;
        
        const res = await fetch(url);
        const data = await res.json();
        
        if (data.success) {
          setProducts(data.products || []);
        } else {
          throw new Error(data.error || 'Failed to fetch products');
        }
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Unknown error'));
      } finally {
        setIsLoading(false);
      }
    }

    fetchProducts();
  }, [tenantId, categoryId, search]);

  return { products, isLoading, error };
}
