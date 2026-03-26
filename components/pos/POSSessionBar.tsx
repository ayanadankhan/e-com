// UI: POS Session Bar at the top of the terminal. Shows cashier, time, and drawer actions.

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Clock, LogOut, Menu, UserCircle } from 'lucide-react';
import { usePOSCart } from '@/hooks/usePOSCart';
import { useTenant } from '@/hooks/useTenant';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export function POSSessionBar() {
  const router = useRouter();
  const { slug } = useTenant();
  const { cashier, setCashier } = usePOSCart();
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    // Demo cashier setting
    if (!cashier) {
      setCashier({
        id: '1',
        name: 'Jane Cashier',
        email: 'jane@store.com',
        role: 'CASHIER'
      });
    }

    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, [cashier, setCashier]);

  const handleEndSession = () => {
    const confirm = window.confirm("Are you sure you want to close the register?");
    if (confirm) {
      router.push(`/admin/${slug}`);
    }
  };

  return (
    <header className="h-16 border-b flex items-center justify-between px-4 bg-card shrink-0">
      <div className="flex items-center gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>Open Drawer</DropdownMenuItem>
            <DropdownMenuItem>Daily Report</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <h1 className="font-bold text-xl tracking-tight hidden sm:block">Salemore POS</h1>
        
        <div className="hidden md:flex items-center gap-2 ml-4 px-3 py-1 bg-muted rounded-full text-sm font-medium">
          <Clock className="h-4 w-4" />
          {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2 bg-muted/50 px-3 py-1.5 rounded-full mr-2">
          <UserCircle className="h-5 w-5 text-primary" />
          <span className="text-sm font-medium pr-1">{cashier?.name || 'Cashier'}</span>
        </div>
        
        <Button variant="outline" size="sm" className="hidden sm:flex gap-2" onClick={() => window.alert('Drawer opened')}>
          Open Drawer
        </Button>
        
        <Button variant="destructive" size="sm" className="gap-2" onClick={handleEndSession}>
          <LogOut className="h-4 w-4" />
          <span className="hidden sm:inline">Close Register</span>
        </Button>
      </div>
    </header>
  );
}
