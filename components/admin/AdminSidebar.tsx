// UI: Fixed left sidebar for the admin dashboard with navigation links.

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  BarChart3, 
  Box, 
  LayoutDashboard, 
  Package, 
  Settings, 
  ShoppingCart, 
  Tags, 
  Users,
  Store,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useTenant } from '@/hooks/useTenant';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useState } from 'react';

export function AdminSidebar({ userRole = 'STORE_OWNER', storeName = 'Salemore' }: { userRole?: string; storeName?: string }) {
  const { slug } = useTenant();
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const navGroups = [
    {
      title: "Overview",
      items: [
        { title: "Dashboard", href: `/admin/${slug}`, icon: LayoutDashboard },
        { title: "Analytics", href: `/admin/${slug}/analytics`, icon: BarChart3 },
      ]
    },
    {
      title: "Catalog",
      items: [
        { title: "Products", href: `/admin/${slug}/products`, icon: Box },
        { title: "Categories", href: `/admin/${slug}/categories`, icon: Tags },
        { title: "Inventory", href: `/admin/${slug}/inventory`, icon: Package },
      ]
    },
    {
      title: "Sales",
      items: [
        { title: "Orders", href: `/admin/${slug}/orders`, icon: ShoppingCart },
        { title: "Customers", href: `/admin/${slug}/customers`, icon: Users },
      ]
    },
    {
      title: "Operations",
      items: [
        { title: "POS Terminal", href: `/pos/${slug}`, icon: Store },
      ]
    },
    {
      title: "Config",
      items: [
        { title: "Settings", href: `/admin/${slug}/settings`, icon: Settings },
        { title: "Staff", href: `/admin/${slug}/settings/staff`, icon: Users },
      ]
    }
  ];

  // Filter groups for CASHIER role
  const filteredGroups = userRole === 'CASHIER' 
    ? navGroups.filter(g => g.title === 'Sales' || g.title === 'Operations')
    : navGroups;

  return (
    <aside className={cn(
      "fixed inset-y-0 left-0 z-50 flex flex-col border-r bg-card transition-all duration-300",
      collapsed ? "w-16" : "w-64"
    )}>
      <div className="flex h-16 shrink-0 items-center justify-between border-b px-4">
        {!collapsed && <span className="text-lg font-bold tracking-tight truncate">{storeName}</span>}
        {collapsed && <span className="font-bold text-xl mx-auto">{storeName.charAt(0)}</span>}
      </div>

      <ScrollArea className="flex-1 py-4">
        <nav className="grid gap-6 px-2">
          {filteredGroups.map((group, index) => (
            <div key={index} className="space-y-1">
              {!collapsed && (
                <h4 className="px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                  {group.title}
                </h4>
              )}
              {group.items.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
                
                return (
                  <Link key={item.href} href={item.href}>
                    <Button
                      variant={isActive ? "secondary" : "ghost"}
                      className={cn(
                        "w-full justify-start",
                        collapsed ? "px-2 justify-center" : "px-3"
                      )}
                      title={collapsed ? item.title : undefined}
                    >
                      <item.icon className={cn("h-4 w-4", collapsed ? "mr-0" : "mr-3")} />
                      {!collapsed && <span>{item.title}</span>}
                    </Button>
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>
      </ScrollArea>

      <div className="border-t p-2 flex justify-end">
        <Button variant="ghost" size="icon" onClick={() => setCollapsed(!collapsed)} className="w-full justify-center">
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>
    </aside>
  );
}
