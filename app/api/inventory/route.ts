import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { InventoryLog } from '@/models/InventoryLog';
import { Product } from '@/models/Product';
import { auth } from '@/lib/auth';

export async function GET(req: Request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();
    const url = new URL(req.url);
    const tenantId = url.searchParams.get('tenantId') || (session.user as any).tenantId;
    
    const logs = await InventoryLog.find({ tenantId })
      .populate('productId', 'name sku')
      .populate('userId', 'name')
      .sort({ createdAt: -1 })
      .limit(100);
      
    return NextResponse.json({ success: true, logs });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch inventory logs' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { productId, change, reason } = await req.json();
    const tenantId = (session.user as any).tenantId;
    
    await connectDB();
    
    const product = await Product.findOne({ _id: productId, tenantId });
    if (!product) {
      return NextResponse.json({ success: false, error: 'Product not found' }, { status: 404 });
    }
    
    const previousStock = product.stock;
    product.stock += change;
    await product.save();
    
    const log = await InventoryLog.create({
      tenantId,
      productId,
      productName: product.name,
      userId: session.user.id,
      change,
      previousStock,
      newStock: product.stock,
      reason
    });
    
    return NextResponse.json({ success: true, data: { product, log } });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to update inventory' }, { status: 500 });
  }
}
