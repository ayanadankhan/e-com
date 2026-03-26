import { redirect } from 'next/navigation';
import connectDB from '@/lib/db';
import { Tenant } from '@/models/Tenant';
import { CategoryForm } from '@/components/admin/CategoryForm';

export default async function NewCategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  await connectDB();
  const tenant = await Tenant.findOne({ slug });
  
  if (!tenant) {
    redirect('/admin');
  }

  return (
    <div className="space-y-6 max-w-[1200px] mx-auto">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Add Category</h2>
        <p className="text-muted-foreground">Create a new category for your products.</p>
      </div>

      <div className="mt-6">
        <CategoryForm tenantSlug={slug} tenantId={tenant._id.toString()} />
      </div>
    </div>
  );
}
