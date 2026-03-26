import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { Product } from '@/models/Product';
import { Category } from '@/models/Category';

export async function GET(req: Request) {
  try {
    await connectDB();
    const url = new URL(req.url);
    const tenantId = url.searchParams.get('tenantId');
    const categorySlug = url.searchParams.get('category');
    const search = url.searchParams.get('search');
    
    if (!tenantId) {
      // Use tenant slug instead for more flexible client queries
      const slug = url.searchParams.get('tenantSlug');
      if (!slug) return NextResponse.json({ success: false, error: 'Tenant identifier required' }, { status: 400 });
      // Would lookup tenant by slug here and get ID
    }
    
    let query: any = { tenantId };
    
    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }
    
    if (categorySlug && categorySlug !== 'null') {
      const category = await Category.findOne({ slug: categorySlug, tenantId });
      if (category) {
        query.categoryId = category._id;
      }
    }
    
    const products = await Product.find(query).populate('categoryId', 'name slug').sort({ createdAt: -1 });
    return NextResponse.json({ success: true, products });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: 'Failed to fetch products' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json();
    await connectDB();
    
    const product = await Product.create(data);
    return NextResponse.json({ success: true, data: product });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: 'Failed to create product' }, { status: 500 });
  }
}
