import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { Customer } from '@/models/Customer';
import { Order } from '@/models/Order';

export async function GET(req: Request, { params }: { params: Promise<{ customerId: string }> }) {
  try {
    await connectDB();
    const { customerId } = await params;
    
    const customer = await Customer.findById(customerId);
    if (!customer) {
      return NextResponse.json({ success: false, error: 'Customer not found' }, { status: 404 });
    }
    
    // Fetch recent orders for this customer
    const orders = await Order.find({ 'customer.email': customer.email, tenantId: customer.tenantId })
      .sort({ createdAt: -1 })
      .limit(10);
      
    // Return combined payload
    const data = { ...customer.toObject(), recentOrders: orders };
    
    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: 'Database error' }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: { params: Promise<{ customerId: string }> }) {
  try {
    const { customerId } = await params;
    const updates = await req.json();
    await connectDB();
    
    const customer = await Customer.findByIdAndUpdate(customerId, updates, { new: true });
    
    if (!customer) {
      return NextResponse.json({ success: false, error: 'Customer not found' }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, data: customer });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to update customer' }, { status: 500 });
  }
}
