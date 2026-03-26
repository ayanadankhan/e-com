'use client';

import { useState, useEffect, useCallback } from 'react';
import { Order } from '@/types';

export function useOrders(tenantId?: string) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchOrders = useCallback(async () => {
    if (!tenantId) return;
    
    try {
      setIsLoading(true);
      const res = await fetch(`/api/orders?tenantId=${tenantId}`);
      const data = await res.json();
      
      if (data.success) {
        setOrders(data.orders || []);
      } else {
        throw new Error(data.error || 'Failed to fetch orders');
      }
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'));
    } finally {
      setIsLoading(false);
    }
  }, [tenantId]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  return { orders, isLoading, error, refetch: fetchOrders };
}
