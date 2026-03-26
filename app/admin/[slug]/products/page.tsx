import Link from 'next/link';
import { Plus } from 'lucide-react';
import { redirect } from 'next/navigation';
import connectDB from '@/lib/db';
import { Tenant } from '@/models/Tenant';
import { Product } from '@/models/Product';
import { Button } from '@/components/ui/button';
import { ProductsTable } from '@/components/admin/ProductsTable';

export default async function AdminProductsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  await connectDB();
  const tenant = await Tenant.findOne({ slug });
  
  if (!tenant) {
    redirect('/admin');
  }

  const productsData = await Product.find({ tenantId: tenant._id })
    .populate('categoryId', 'name')
    .sort({ createdAt: -1 });
  
  const products = productsData.map(prod => {
    const obj = JSON.parse(JSON.stringify(prod));
    return {
      id: obj._id,
      name: obj.name,
      slug: obj.slug,
      price: obj.price,
      stock: obj.stock,
      images: obj.images,
      isActive: obj.isActive,
      categoryName: obj.categoryId?.name || 'Uncategorized'
    };
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Products</h2>
          <p className="text-muted-foreground">Manage your store's catalog and inventory.</p>
        </div>
        <Link href={`/admin/${slug}/products/new`}>
          <Button className="gap-2">
            <Plus className="h-4 w-4" /> Add Product
          </Button>
        </Link>
      </div>

      <div className="bg-card rounded-xl border mt-6">
        <ProductsTable products={products as any} tenantSlug={slug} />
      </div>
    </div>
  );
}
