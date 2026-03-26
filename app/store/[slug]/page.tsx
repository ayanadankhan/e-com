import { HeroBanner } from '@/components/store/HeroBanner';
import { ProductGrid } from '@/components/store/ProductGrid';
import connectDB from '@/lib/db';
import { Tenant } from '@/models/Tenant';
import { Product as ProductModel } from '@/models/Product';
import { Product } from '@/types';

export default async function StoreHomePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  await connectDB();
  const tenant = await Tenant.findOne({ slug });
  
  // Fetch featured products for the tenant
  const productsDocs = await ProductModel.find({ 
    tenantId: tenant._id,
    isActive: true 
  }).limit(8).sort({ createdAt: -1 }).lean();
  
  const products = productsDocs.map((doc: any) => {
    const product = JSON.parse(JSON.stringify(doc));
    return {
      ...product,
      id: product._id,
    };
  }) as Product[];

  return (
    <div className="flex flex-col w-full">
      <HeroBanner 
        title={`Welcome to ${tenant.name}`}
        subtitle="Discover our latest collection of premium products."
        ctaText="Shop Now"
        ctaLink={`/store/${slug}/products`}
      />
      
      <div className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold tracking-tight">Featured Products</h2>
        </div>
        
        <ProductGrid products={products} tenantSlug={slug} />
      </div>
    </div>
  );
}
