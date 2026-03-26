import { POSReceiptView } from '@/components/pos/POSReceiptView';
import connectDB from '@/lib/db';
import { Order as OrderModel } from '@/models/Order';
import { Tenant } from '@/models/Tenant';
import { Order } from '@/types';
import { notFound } from 'next/navigation';

export default async function POSReceiptPage({ 
  params 
}: { 
  params: Promise<{ slug: string, orderId: string }> 
}) {
  const { slug, orderId } = await params;

  await connectDB();
  const tenant = await Tenant.findOne({ slug });
  
  if (!tenant) notFound();

  // Handle both Object IDs and generated Order IDs
  const isObjectId = orderId.match(/^[0-9a-fA-F]{24}$/);
  const query = isObjectId ? { _id: orderId } : { orderNumber: orderId };
  
  const orderDoc = await OrderModel.findOne(query).lean();
  
  if (!orderDoc) {
    // Return a dummy receipt if order not found for demo purposes
    return (
      <POSReceiptView 
        order={{
          id: 'demo',
          orderNumber: orderId,
          tenantId: tenant._id.toString(),
          items: [
            { productId: '1', name: 'Demo Product 1', price: 10, quantity: 1 },
            { productId: '2', name: 'Demo Product 2', price: 20, quantity: 2 }
          ],
          subtotal: 50,
          tax: 5,
          total: 55,
          status: 'DELIVERED',
          channel: 'POS',
          createdAt: new Date().toISOString()
        } as unknown as Order} 
        tenantName={tenant.name} 
      />
    );
  }

  const order = { ...(orderDoc as any), id: (orderDoc as any)._id?.toString() } as Order;

  return <POSReceiptView order={order} tenantName={tenant.name || 'Nexus Store'} />;
}
