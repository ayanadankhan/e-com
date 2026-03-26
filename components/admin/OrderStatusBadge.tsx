// UI: Colored badge for order status

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface OrderStatusBadgeProps {
  status: 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | string;
  className?: string;
}

export function OrderStatusBadge({ status, className }: OrderStatusBadgeProps) {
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
    <Badge variant="outline" className={cn("font-semibold border-transparent", getStatusColor(status), className)}>
      {status}
    </Badge>
  );
}
