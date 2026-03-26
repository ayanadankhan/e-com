'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useRouter } from 'next/navigation';

interface StaffFormProps {
  onSuccess?: () => void;
  tenantId: string;
}

export function StaffForm({ onSuccess, tenantId }: StaffFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('CASHIER');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/staff', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, role, tenantId }),
      });
      
      const data = await res.json();
      if (!data.success) {
        throw new Error(data.error || 'Failed to create staff');
      }

      setName('');
      setEmail('');
      setPassword('');
      setRole('CASHIER');
      
      router.refresh();
      if (onSuccess) onSuccess();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Invite Staff Member</CardTitle>
        <CardDescription>Add a new cashier or manager to your store.</CardDescription>
      </CardHeader>
      <CardContent>
        {error && <div className="text-red-500 mb-4 text-sm font-medium">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="staffName">Full Name</Label>
              <Input 
                id="staffName" 
                placeholder="John Doe" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="staffEmail">Email Address</Label>
              <Input 
                id="staffEmail" 
                type="email"
                placeholder="john@example.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="staffPassword">Temporary Password</Label>
              <Input 
                id="staffPassword" 
                type="password"
                placeholder="Required for local login" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="staffRole">Role</Label>
              <Select value={role} onValueChange={setRole}>
                <SelectTrigger id="staffRole">
                  <SelectValue placeholder="Select a role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="CASHIER">Cashier (POS Only)</SelectItem>
                  <SelectItem value="STORE_OWNER">Store Manager (Admin access)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <Button type="submit" disabled={loading} className="w-full md:w-auto">
            {loading ? 'Creating...' : 'Create Staff Account'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
