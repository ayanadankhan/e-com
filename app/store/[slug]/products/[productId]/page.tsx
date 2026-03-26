import { notFound } from 'next/navigation';
import connectDB from '@/lib/db';
import { Product as ProductModel } from '@/models/Product';
import { Product } from '@/types';
import { ProductImageGallery } from '@/components/store/ProductImageGallery';
import { ReviewsList } from '@/components/store/ReviewsList';
import { formatCurrency } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default async function ProductDetailPage({ 
  params 
}: { 
  params: Promise<{ slug: string, productId: string }> 
}) {
  const { slug, productId } = await params;
  
  await connectDB();
  
  // Use slug or id
  const isObjectId = productId.match(/^[0-9a-fA-F]{24}$/);
  const query = isObjectId ? { _id: productId } : { slug: productId };
  
  const doc = await ProductModel.findOne(query).lean();
  
  if (!doc) notFound();
  
  const product = JSON.parse(JSON.stringify(doc));
  product.id = product._id;

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
        <ProductImageGallery images={product.images || []} altPrefix={product.name} />
        
        <div className="flex flex-col space-y-6">
          <h1 className="text-4xl font-extrabold tracking-tight">{product.name}</h1>
          <div className="text-3xl font-bold mt-2">
            {formatCurrency(product.price)}
            {product.compareAtPrice && (
              <span className="ml-3 text-lg text-muted-foreground line-through">
                {formatCurrency(product.compareAtPrice)}
              </span>
            )}
          </div>
          
          <Separator />
          
          <p className="text-lg text-muted-foreground leading-relaxed whitespace-pre-wrap">
            {product.description || "No description provided."}
          </p>
          
          <div className="pt-4">
            <Button size="lg" className="w-full text-lg h-14 rounded-xl gap-2 shadow-lg mb-4">
              <ShoppingCart className="h-5 w-5" /> Add to Cart
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              {product.stock > 0 ? `${product.stock} items in stock` : 'Out of stock'}
            </p>
          </div>
        </div>
      </div>
      
      <Separator className="my-12" />
      
      <div className="max-w-4xl mx-auto">
        <ReviewsList productId={product.id || ''} />
      </div>
    </div>
  );
}
