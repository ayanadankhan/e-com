// UI: Customers list table for Admin Dashboard

'use client';

import { Customer } from '@/types';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ExternalLink } from 'lucide-react';
import Link from 'next/link';

interface CustomersTableProps {
  customers: Customer[];
  tenantSlug: string;
}

export function CustomersTable({ customers, tenantSlug }: CustomersTableProps) {
  return (
    <div className="rounded-md border">
      <div className="w-full overflow-auto">
        <table className="w-full caption-bottom text-sm">
          <thead className="[&_tr]:border-b">
            <tr className="border-b transition-colors hover:bg-muted/50">
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Customer</th>
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Email</th>
              <th className="h-12 px-4 text-center align-middle font-medium text-muted-foreground">Orders</th>
              <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">Total Spent</th>
              <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground w-[100px]">Actions</th>
            </tr>
          </thead>
          <tbody className="[&_tr:last-child]:border-0">
            {customers.map((customer) => {
              const customerId = customer.id || (customer as any)._id;
              
              return (
              <tr key={customerId} className="border-b transition-colors hover:bg-muted/50">
                <td className="p-4 align-middle">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>{customer.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{customer.name}</span>
                  </div>
                </td>
                <td className="p-4 align-middle text-muted-foreground">{customer.email}</td>
                <td className="p-4 align-middle text-center">{customer.totalOrders}</td>
                <td className="p-4 align-middle text-right font-medium text-primary">{formatCurrency(customer.totalSpent)}</td>
                <td className="p-4 align-middle text-right">
                  <Link href={`/admin/${tenantSlug}/customers/${customerId}`}>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <ExternalLink className="h-4 w-4" />
                      <span className="sr-only">View Customer</span>
                    </Button>
                  </Link>
                </td>
              </tr>
            )})}
            {customers.length === 0 && (
              <tr>
                <td colSpan={5} className="h-24 text-center text-muted-foreground">
                  No customers found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
