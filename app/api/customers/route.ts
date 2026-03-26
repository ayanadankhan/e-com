import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { Customer } from '@/models/Customer';

export async function GET(req: Request) {
  try {
    await connectDB();
    const url = new URL(req.url);
    const tenantId = url.searchParams.get('tenantId');
    
    if (!tenantId) {
      return NextResponse.json({ success: false, error: 'Tenant ID required' }, { status: 400 });
    }
    
    const customers = await Customer.find({ tenantId }).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: customers });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch customers' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json();
    await connectDB();
    
    // Check if exists
    const existing = await Customer.findOne({ tenantId: data.tenantId, email: data.email });
    if (existing) {
      return NextResponse.json({ success: false, error: 'Customer already exists' }, { status: 400 });
    }
    
    const customer = await Customer.create(data);
    return NextResponse.json({ success: true, data: customer });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to create customer' }, { status: 500 });
  }
}
