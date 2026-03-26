import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { Order } from '@/models/Order';

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const { items, cashier, tenantId, subtotal, tax, total, method, amountTendered } = data;
    
    await connectDB();
    
    const count = await Order.countDocuments({ tenantId });
    const orderNumber = `POS-${new Date().getFullYear()}${(count + 1).toString().padStart(5, '0')}`;
    
    const order = await Order.create({
      tenantId,
      orderNumber,
      items,
      channel: 'POS',
      subtotal,
      tax,
      total,
      status: 'DELIVERED', 
      paymentIntents: [{
        provider: method,
        amount: total,
        status: 'SUCCEEDED'
      }]
    });

    // Return the completed POS order receipt data
    return NextResponse.json({ 
      success: true, 
      data: {
        id: order._id,
        orderNumber: order.orderNumber,
        total: order.total,
        changeDue: amountTendered ? Math.max(0, amountTendered - total) : 0
      } 
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: 'Failed to process POS transaction' }, { status: 500 });
  }
}
