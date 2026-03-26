import { SalesByCategoryChart } from '@/components/admin/SalesByCategoryChart';
import { TopProductsChart } from '@/components/admin/TopProductsChart';
import { RevenueChart } from '@/components/admin/RevenueChart';

export default function AdminAnalyticsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Analytics</h2>
          <p className="text-muted-foreground">Detailed reports and business intelligence.</p>
        </div>
      </div>

      <div className="grid gap-4 w-full">
        <RevenueChart />
      </div>
      
      <div className="grid gap-4 md:grid-cols-2">
        <TopProductsChart />
        <SalesByCategoryChart />
      </div>
    </div>
  );
}
