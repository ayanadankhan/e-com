import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { Product } from '@/models/Product';
import { Category } from '@/models/Category';

export async function GET(req: Request, { params }: { params: Promise<{ productId: string }> }) {
  try {
    await connectDB();
    // Pre-load Category to avoid missing schema error and enable populating
    await Category.init(); 

    const { productId } = await params;
    // Can be an ID or a slug depending on the call
    const isObjectId = productId.match(/^[0-9a-fA-F]{24}$/);
    
    const query = isObjectId ? { _id: productId } : { slug: productId };
    const product = await Product.findOne(query).populate('categoryId', 'name slug');
    
    if (!product) {
      return NextResponse.json({ success: false, error: 'Product not found' }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, data: product });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: 'Database error' }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: { params: Promise<{ productId: string }> }) {
  try {
    const { productId } = await params;
    const updates = await req.json();
    await connectDB();
    
    const product = await Product.findByIdAndUpdate(productId, updates, { new: true });
    if (!product) {
      return NextResponse.json({ success: false, error: 'Product not found' }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, data: product });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to update product' }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ productId: string }> }) {
  try {
    const { productId } = await params;
    await connectDB();
    
    const product = await Product.findByIdAndDelete(productId);
    if (!product) {
      return NextResponse.json({ success: false, error: 'Product not found' }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, message: 'Product deleted' });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to delete product' }, { status: 500 });
  }
}
