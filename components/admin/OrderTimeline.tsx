// UI: Visual timeline of order status history.

import { CheckCircle2, Clock, Truck, PackageCheck, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatDate } from '@/lib/utils';

interface TimelineEvent {
  status: string;
  date: string | Date;
  description?: string;
}

interface OrderTimelineProps {
  events: TimelineEvent[];
  currentStatus: string;
}

const statusConfig: Record<string, any> = {
  PENDING: { icon: Clock, color: 'text-zinc-500', bg: 'bg-zinc-100 dark:bg-zinc-800' },
  PROCESSING: { icon: CheckCircle2, color: 'text-amber-500', bg: 'bg-amber-100 dark:bg-amber-900/30' },
  SHIPPED: { icon: Truck, color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-900/30' },
  DELIVERED: { icon: PackageCheck, color: 'text-emerald-500', bg: 'bg-emerald-100 dark:bg-emerald-900/30' },
  CANCELLED: { icon: XCircle, color: 'text-rose-500', bg: 'bg-rose-100 dark:bg-rose-900/30' },
};

export function OrderTimeline({ events, currentStatus }: OrderTimelineProps) {
  return (
    <div className="space-y-6">
      <h3 className="font-semibold text-lg">Timeline</h3>
      <div className="relative border-l ml-4 space-y-8">
        {events.map((event, index) => {
          const config = statusConfig[event.status] || statusConfig.PENDING;
          const Icon = config.icon;
          
          return (
            <div key={index} className="relative pl-6">
              <span className={cn(
                "absolute -left-3.5 flex h-7 w-7 items-center justify-center rounded-full ring-8 ring-background",
                config.bg
              )}>
                <Icon className={cn("h-4 w-4", config.color)} aria-hidden="true" />
              </span>
              <div className="flex flex-col flex-1 min-w-0">
                <div className="text-sm font-medium text-foreground">
                  Order {event.status.charAt(0) + event.status.slice(1).toLowerCase()}
                </div>
                <div className="mt-0.5 text-xs text-muted-foreground whitespace-pre-line">
                  {event.description}
                  <span className="block mt-1 font-medium text-foreground/70">{formatDate(event.date)}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
