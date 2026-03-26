import Link from 'next/link';
import { ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function UnauthorizedPage() {
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center bg-background px-4 text-center">
      <div className="flex max-w-md flex-col items-center space-y-4">
        <div className="rounded-full bg-destructive/10 p-6">
          <ShieldAlert className="h-12 w-12 text-destructive" />
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight">Access Denied</h1>
        <p className="text-muted-foreground">
          You don't have the required permissions to access this page. If you believe this is a mistake, please contact your store administrator.
        </p>
        <div className="flex gap-4 pt-4">
          <Link href="/">
            <Button variant="outline">Back to Home</Button>
          </Link>
          <Link href="/login">
            <Button>Sign In Again</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
