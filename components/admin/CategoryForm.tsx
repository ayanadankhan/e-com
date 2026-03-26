// UI: Simple inline Category create/edit form block.

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

interface CategoryFormProps {
  onSuccess?: () => void;
  tenantSlug: string;
  tenantId: string;
}

export function CategoryForm({ onSuccess, tenantSlug, tenantId }: CategoryFormProps) {
  const router = useRouter();
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const res = await fetch('/api/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, slug, tenantId }),
      });
      
      const data = await res.json();
      
      if (!data.success) {
        throw new Error(data.error || 'Failed to create category');
      }
      
      toast.success('Category created successfully');
      setName('');
      setSlug('');
      
      router.refresh();
      if (onSuccess) {
        onSuccess();
      } else {
        router.push(`/admin/${tenantSlug}/categories`);
      }
    } catch (error: any) {
      toast.error(error.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const generateSlug = (val: string) => {
    setName(val);
    setSlug(val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''));
  };

  return (
    <Card className="border-dashed bg-muted/20">
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1 space-y-2 w-full">
            <Label htmlFor="catName">Category Name</Label>
            <Input 
              id="catName" 
              placeholder="e.g. Headphones" 
              value={name}
              onChange={(e) => generateSlug(e.target.value)}
              required
            />
          </div>
          <div className="flex-1 space-y-2 w-full">
            <Label htmlFor="catSlug">Slug</Label>
            <Input 
              id="catSlug" 
              placeholder="e.g. headphones" 
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              required
            />
          </div>
          <Button type="submit" disabled={loading} className="w-full md:w-auto">
            {loading ? 'Creating...' : 'Add Category'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
