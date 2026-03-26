'use client';

import { useParams } from 'next/navigation';
import { useEffect } from 'react';
import { useCart } from './useCart';

export function useTenant() {
  const params = useParams();
  const slug = params?.slug as string | undefined;
  
  const setTenantSlug = useCart(state => state.setTenantSlug);
  
  useEffect(() => {
    if (slug) {
      setTenantSlug(slug);
    }
  }, [slug, setTenantSlug]);

  return { slug };
}
