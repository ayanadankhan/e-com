import Link from 'next/link';
import { Plus } from 'lucide-react';
import { redirect } from 'next/navigation';
import connectDB from '@/lib/db';
import { Tenant } from '@/models/Tenant';
import { Category } from '@/models/Category';
import { Button } from '@/components/ui/button';
import { CategoriesTable } from '@/components/admin/CategoriesTable';

export default async function AdminCategoriesPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  await connectDB();
  const tenant = await Tenant.findOne({ slug });
  
  if (!tenant) {
    redirect('/admin');
  }

  const categoriesData = await Category.find({ tenantId: tenant._id }).sort({ name: 1 });
  
  const categories = categoriesData.map(cat => {
    const obj = JSON.parse(JSON.stringify(cat));
    return {
      id: obj._id,
      name: obj.name,
      slug: obj.slug,
      image: obj.image,
      productCount: obj.productCount || 0
    };
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Categories</h2>
          <p className="text-muted-foreground">Manage your product categories.</p>
        </div>
        <Link href={`/admin/${slug}/categories/new`}>
          <Button className="gap-2">
            <Plus className="h-4 w-4" /> Add Category
          </Button>
        </Link>
      </div>

      <div className="bg-card rounded-xl border mt-6">
        <CategoriesTable categories={categories} tenantSlug={slug} />
      </div>
    </div>
  );
}
