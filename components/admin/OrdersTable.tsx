// UI: A basic Orders Table using standard HTML table or generic UI components. (Will be upgraded to Tanstack table).

'use client';

import { Order } from '@/types';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Eye, ExternalLink } from 'lucide-react';
import Link from 'next/link';

interface OrdersTableProps {
  orders: Order[];
  tenantSlug: string;
}

export function OrdersTable({ orders, tenantSlug }: OrdersTableProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'DELIVERED': return 'bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20';
      case 'SHIPPED': return 'bg-blue-500/10 text-blue-500 hover:bg-blue-500/20';
      case 'PROCESSING': return 'bg-amber-500/10 text-amber-500 hover:bg-amber-500/20';
      case 'CANCELLED': return 'bg-rose-500/10 text-rose-500 hover:bg-rose-500/20';
      default: return 'bg-zinc-500/10 text-zinc-500 hover:bg-zinc-500/20'; // PENDING
    }
  };

  return (
    <div className="rounded-md border">
      <div className="w-full overflow-auto">
        <table className="w-full caption-bottom text-sm">
          <thead className="[&_tr]:border-b">
            <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground w-[100px]">Order</th>
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Date</th>
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Status</th>
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Channel</th>
              <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">Total</th>
              <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground w-[100px]">Actions</th>
            </tr>
          </thead>
          <tbody className="[&_tr:last-child]:border-0">
            {orders.map((order) => (
              <tr key={order.id || (order as any)._id} className="border-b transition-colors hover:bg-muted/50">
                <td className="p-4 align-middle font-medium">#{order.orderNumber}</td>
                <td className="p-4 align-middle">{formatDate(order.createdAt)}</td>
                <td className="p-4 align-middle">
                  <Badge variant="outline" className={`font-semibold ${getStatusColor(order.status)} border-transparent`}>
                    {order.status}
                  </Badge>
                </td>
                <td className="p-4 align-middle">{order.channel}</td>
                <td className="p-4 align-middle text-right font-medium">{formatCurrency(order.total)}</td>
                <td className="p-4 align-middle text-right">
                  <Link href={`/admin/${tenantSlug}/orders/${order.id || (order as any)._id}`}>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <ExternalLink className="h-4 w-4" />
                      <span className="sr-only">View Order</span>
                    </Button>
                  </Link>
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td colSpan={6} className="h-24 text-center text-muted-foreground min-h-[100px]">
                  No orders found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
