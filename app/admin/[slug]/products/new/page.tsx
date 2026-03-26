import { redirect } from 'next/navigation';
import connectDB from '@/lib/db';
import { Tenant } from '@/models/Tenant';
import { Category } from '@/models/Category';
import { ProductForm } from '@/components/admin/ProductForm';

export default async function NewProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  await connectDB();
  const tenant = await Tenant.findOne({ slug });
  
  if (!tenant) {
    redirect('/admin');
  }

  const categories = await Category.find({ tenantId: tenant._id }).sort({ name: 1 });
  
  const formattedCategories = categories.map(cat => ({
    id: cat._id.toString(),
    name: cat.name
  }));

  return (
    <div className="space-y-6 max-w-[1200px] mx-auto">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Add Product</h2>
        <p className="text-muted-foreground">Create a new product for your catalog.</p>
      </div>

      <ProductForm 
        tenantSlug={slug} 
        tenantId={tenant._id.toString()} 
        categories={formattedCategories} 
      />
    </div>
  );
}
