import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { Category } from '@/models/Category';

export async function GET(req: Request) {
  try {
    await connectDB();
    const url = new URL(req.url);
    const tenantId = url.searchParams.get('tenantId');
    
    if (!tenantId) {
      return NextResponse.json({ success: false, error: 'Tenant ID required' }, { status: 400 });
    }
    
    const categories = await Category.find({ tenantId }).sort({ name: 1 });
    return NextResponse.json({ success: true, categories });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch categories' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json();
    await connectDB();
    
    // Check slug uniqueness within tenant
    const existing = await Category.findOne({ tenantId: data.tenantId, slug: data.slug });
    if (existing) {
      return NextResponse.json({ success: false, error: 'Category slug already exists' }, { status: 400 });
    }
    
    const category = await Category.create(data);
    return NextResponse.json({ success: true, data: category });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: 'Failed to create category' }, { status: 500 });
  }
}
