import { ProductGrid } from '@/components/store/ProductGrid';
import { ProductFilters } from '@/components/store/ProductFilters';
import connectDB from '@/lib/db';
import { Tenant } from '@/models/Tenant';
import { Category as CategoryModel } from '@/models/Category';
import { Product as ProductModel } from '@/models/Product';
import { type Product, type Category } from '@/types';

export default async function ProductsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  await connectDB();
  const tenant = await Tenant.findOne({ slug });
  
  const [categoriesDocs, productsDocs] = await Promise.all([
    CategoryModel.find({ tenantId: tenant._id }).lean(),
    ProductModel.find({ tenantId: tenant._id, isActive: true }).lean()
  ]);

  const products = productsDocs.map((doc: any) => {
    const product = JSON.parse(JSON.stringify(doc));
    return {
      ...product,
      id: product._id,
    };
  }) as Product[];
  
  const categories = categoriesDocs.map((doc: any) => {
    const category = JSON.parse(JSON.stringify(doc));
    return {
      ...category,
      id: category._id,
    };
  }) as Category[];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold tracking-tight mb-8">All Products</h1>
      
      <div className="flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-64 shrink-0">
          <ProductFilters categories={categories} />
        </aside>
        
        <div className="flex-1">
          <ProductGrid products={products} tenantSlug={slug} />
        </div>
      </div>
    </div>
  );
}
