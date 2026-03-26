import { DollarSign, Package, ShoppingCart, Users } from 'lucide-react';
import { StatsCard } from '@/components/admin/StatsCard';
import { RevenueChart } from '@/components/admin/RevenueChart';
import { TopProductsChart } from '@/components/admin/TopProductsChart';
import { OrdersTable } from '@/components/admin/OrdersTable';

export default async function AdminDashboardPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-muted-foreground">Overview of your store's performance.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard 
          title="Total Revenue" 
          value="$45,231.89" 
          icon={<DollarSign />} 
          trend={20.1} 
        />
        <StatsCard 
          title="Orders" 
          value="+2350" 
          icon={<ShoppingCart />} 
          trend={180.1} 
        />
        <StatsCard 
          title="Customers" 
          value="+12,234" 
          icon={<Users />} 
          trend={19} 
        />
        <StatsCard 
          title="Active Products" 
          value="432" 
          icon={<Package />} 
          trend={0} 
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-6">
        <RevenueChart />
        <TopProductsChart />
      </div>

      <div className="space-y-4 flex flex-col mt-6">
        <h3 className="text-xl font-semibold">Recent Orders</h3>
        {/* Pass empty array for demo to show empty state, or mock data */}
        <OrdersTable orders={[]} tenantSlug={slug} />
      </div>
    </div>
  );
}
