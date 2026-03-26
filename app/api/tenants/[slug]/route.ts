import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { Tenant } from '@/models/Tenant';

export async function GET(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    await connectDB();
    const tenant = await Tenant.findOne({ slug });
    
    if (!tenant) {
      return NextResponse.json({ success: false, error: 'Store not found' }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, data: tenant });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Database error' }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const updates = await req.json();
    await connectDB();
    
    const tenant = await Tenant.findOneAndUpdate(
      { slug }, 
      { $set: updates }, 
      { new: true }
    );
    
    if (!tenant) {
      return NextResponse.json({ success: false, error: 'Store not found' }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, data: tenant });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to update store settings' }, { status: 500 });
  }
}
