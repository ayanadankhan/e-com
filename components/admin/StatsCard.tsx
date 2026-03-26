// UI: KPI metric card displaying value, label, and trend indicator (up/down).

import { ReactNode } from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon?: ReactNode;
  trend?: number; // percentage change, positive or negative
  trendLabel?: string;
  className?: string;
}

export function StatsCard({ title, value, icon, trend, trendLabel = "from last month", className }: StatsCardProps) {
  const isPositive = trend && trend > 0;
  const isNegative = trend && trend < 0;

  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        {icon && <div className="text-muted-foreground h-4 w-4">{icon}</div>}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {trend !== undefined && (
          <p className="text-xs mt-1 flex items-center gap-1 text-muted-foreground">
            <span className={cn(
              "flex items-center font-medium",
              isPositive ? "text-emerald-600 dark:text-emerald-500" : isNegative ? "text-rose-600 dark:text-rose-500" : ""
            )}>
              {isPositive && <ArrowUp className="h-3 w-3 mr-1" />}
              {isNegative && <ArrowDown className="h-3 w-3 mr-1" />}
              {Math.abs(trend)}%
            </span>
            {trendLabel}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
