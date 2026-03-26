'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Trash } from 'lucide-react';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';

interface StaffUser {
  _id?: string;
  name: string;
  email: string;
  role: string;
  createdAt?: string;
}

interface StaffTableProps {
  staff: StaffUser[];
}

export function StaffTable({ staff }: StaffTableProps) {
  return (
    <div className="rounded-md border bg-card">
      <div className="w-full overflow-auto">
        <table className="w-full caption-bottom text-sm">
          <thead className="[&_tr]:border-b">
            <tr className="border-b transition-colors hover:bg-muted/50">
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground w-[40px]"></th>
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Name</th>
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Email</th>
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Role</th>
              <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground w-[80px]">Actions</th>
            </tr>
          </thead>
          <tbody className="[&_tr:last-child]:border-0">
            {staff.map((user) => (
              <tr key={user._id || user.email} className="border-b transition-colors hover:bg-muted/50">
                <td className="p-4 align-middle">
                  <input type="checkbox" className="rounded border-gray-300" />
                </td>
                <td className="p-4 align-middle font-medium">
                  {user.name}
                </td>
                <td className="p-4 align-middle text-muted-foreground">{user.email}</td>
                <td className="p-4 align-middle">
                  <Badge variant={user.role === 'CASHIER' ? 'secondary' : 'default'}>
                    {user.role}
                  </Badge>
                </td>
                <td className="p-4 align-middle text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem className="text-destructive focus:text-destructive">
                        <Trash className="mr-2 h-4 w-4" /> Revoke Access
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
            {staff.length === 0 && (
              <tr>
                <td colSpan={5} className="h-24 text-center text-muted-foreground">
                  No staff members found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
