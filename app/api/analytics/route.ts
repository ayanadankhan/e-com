import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { Order } from '@/models/Order';
import { Product } from '@/models/Product';
import { Customer } from '@/models/Customer';

export async function GET(req: Request) {
  try {
    await connectDB();
    const url = new URL(req.url);
    const tenantId = url.searchParams.get('tenantId');
    const timeRange = url.searchParams.get('range') || '30d'; // 7d, 30d, 90d, 1y
    
    if (!tenantId) {
      return NextResponse.json({ success: false, error: 'Tenant ID required' }, { status: 400 });
    }

    // Calculate date range
    const now = new Date();
    const pastDate = new Date();
    switch (timeRange) {
      case '7d': pastDate.setDate(now.getDate() - 7); break;
      case '30d': pastDate.setDate(now.getDate() - 30); break;
      case '90d': pastDate.setDate(now.getDate() - 90); break;
      case '1y': pastDate.setFullYear(now.getFullYear() - 1); break;
      default: pastDate.setDate(now.getDate() - 30);
    }

    // 1. Total Revenue & Orders
    const ordersStats = await Order.aggregate([
      { 
        $match: { 
          tenantId: tenantId,
          createdAt: { $gte: pastDate },
          status: { $in: ['DELIVERED', 'SHIPPED', 'PROCESSING'] } // exclude cancelled
        } 
      },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: "$total" },
          totalOrders: { $sum: 1 },
          averageOrderValue: { $avg: "$total" }
        }
      }
    ]);

    // 2. Customers count
    const totalCustomers = await Customer.countDocuments({ tenantId });
    const newCustomers = await Customer.countDocuments({ 
      tenantId, 
      createdAt: { $gte: pastDate } 
    });

    // 3. Revenue by day (for charts)
    const revenueByDay = await Order.aggregate([
      { 
        $match: { 
          tenantId: tenantId,
          createdAt: { $gte: pastDate }
        } 
      },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          revenue: { $sum: "$total" },
          orders: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // 4. Products total
    const totalProducts = await Product.countDocuments({ tenantId });

    return NextResponse.json({ 
      success: true, 
      data: {
        stats: ordersStats[0] || { totalRevenue: 0, totalOrders: 0, averageOrderValue: 0 },
        customers: { total: totalCustomers, new: newCustomers },
        products: { total: totalProducts },
        revenueByDay: revenueByDay.map(day => ({
          date: day._id,
          revenue: day.revenue,
          orders: day.orders
        }))
      } 
    });
  } catch (error) {
    console.error('Analytics Error:', error);
    return NextResponse.json({ success: false, error: 'Failed to generate analytics' }, { status: 500 });
  }
}
