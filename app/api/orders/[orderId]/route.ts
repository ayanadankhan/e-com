import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { Order } from '@/models/Order';

export async function GET(req: Request, { params }: { params: Promise<{ orderId: string }> }) {
  try {
    await connectDB();
    const { orderId } = await params;
    
    const order = await Order.findById(orderId);
    
    if (!order) {
      return NextResponse.json({ success: false, error: 'Order not found' }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, data: order });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: 'Database error' }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: { params: Promise<{ orderId: string }> }) {
  try {
    const { orderId } = await params;
    const { status, trackingNumber } = await req.json();
    await connectDB();
    
    const order = await Order.findByIdAndUpdate(
      orderId, 
      { $set: { status, trackingNumber } },
      { new: true }
    );
    
    if (!order) {
      return NextResponse.json({ success: false, error: 'Order not found' }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, data: order });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to update order' }, { status: 500 });
  }
}
