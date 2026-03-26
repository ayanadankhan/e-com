import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { Order } from '@/models/Order';
import { Product } from '@/models/Product';
import { InventoryLog } from '@/models/InventoryLog';

export async function GET(req: Request) {
  try {
    await connectDB();
    const url = new URL(req.url);
    const tenantId = url.searchParams.get('tenantId');
    
    if (!tenantId) {
      return NextResponse.json({ success: false, error: 'Tenant ID required' }, { status: 400 });
    }
    
    const orders = await Order.find({ tenantId }).sort({ createdAt: -1 }).limit(50);
    return NextResponse.json({ success: true, orders });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch orders' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const { items, customer, shippingAddress, channel, tenantId, subtotal, tax, total } = data;
    
    await connectDB();
    
    // Generate Order Number
    const count = await Order.countDocuments({ tenantId });
    const orderNumber = `ORD-${new Date().getFullYear()}${(count + 1).toString().padStart(5, '0')}`;
    
    const session = await Order.startSession();
    session.startTransaction();
    
    try {
      // 1. Create order
      const order = await Order.create([{
        tenantId,
        orderNumber,
        items,
        customer,
        shippingAddress,
        channel,
        subtotal,
        tax,
        total,
        status: channel === 'POS' ? 'DELIVERED' : 'PENDING'
      }], { session });

      // 2. Decrement stock
      for (const item of items) {
        const product = await Product.findById(item.productId).session(session);
        if (!product) throw new Error(`Product ${item.productId} not found`);
        if (product.stock < item.quantity) throw new Error(`Insufficient stock for ${product.name}`);
        
        const previousStock = product.stock;
        product.stock -= item.quantity;
        await product.save({ session });
        
        // 3. Log inventory change
        await InventoryLog.create([{
          tenantId,
          productId: product._id,
          productName: product.name,
          change: -item.quantity,
          previousStock,
          newStock: product.stock,
          reason: `Order ${orderNumber}`
        }], { session });
      }
      
      await session.commitTransaction();
      return NextResponse.json({ success: true, data: order[0] });
    } catch (e) {
      await session.abortTransaction();
      throw e;
    } finally {
      session.endSession();
    }
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ success: false, error: error.message || 'Failed to create order' }, { status: 500 });
  }
}
