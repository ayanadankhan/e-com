import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { Category } from '@/models/Category';
import { Product } from '@/models/Product';

export async function GET(req: Request, { params }: { params: Promise<{ categoryId: string }> }) {
  try {
    await connectDB();
    const { categoryId } = await params;
    
    const isObjectId = categoryId.match(/^[0-9a-fA-F]{24}$/);
    const query = isObjectId ? { _id: categoryId } : { slug: categoryId };
    
    const category = await Category.findOne(query);
    
    if (!category) {
      return NextResponse.json({ success: false, error: 'Category not found' }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, data: category });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Database error' }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: { params: Promise<{ categoryId: string }> }) {
  try {
    const { categoryId } = await params;
    const updates = await req.json();
    await connectDB();
    
    const category = await Category.findByIdAndUpdate(categoryId, updates, { new: true });
    
    if (!category) {
      return NextResponse.json({ success: false, error: 'Category not found' }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, data: category });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to update category' }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ categoryId: string }> }) {
  try {
    const { categoryId } = await params;
    await connectDB();
    
    // Check if there are products using this category
    const count = await Product.countDocuments({ categoryId });
    if (count > 0) {
      return NextResponse.json({ success: false, error: `Cannot delete category: ${count} products use it` }, { status: 400 });
    }
    
    const category = await Category.findByIdAndDelete(categoryId);
    
    if (!category) {
      return NextResponse.json({ success: false, error: 'Category not found' }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, message: 'Category deleted' });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to delete category' }, { status: 500 });
  }
}
