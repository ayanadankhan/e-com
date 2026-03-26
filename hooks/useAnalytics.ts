'use client';

import { useState, useEffect } from 'react';

export function useAnalytics(tenantId?: string) {
  const [data, setData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchAnalytics() {
      if (!tenantId) return;
      try {
        const res = await fetch(`/api/analytics?tenantId=${tenantId}`);
        const result = await res.json();
        if (result.success) {
          setData(result.data);
        }
      } catch (error) {
        console.error('Failed to fetch analytics', error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchAnalytics();
  }, [tenantId]);

  return { data, isLoading };
}
