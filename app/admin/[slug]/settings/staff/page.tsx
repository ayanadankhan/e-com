import { redirect } from 'next/navigation';
import connectDB from '@/lib/db';
import { Tenant } from '@/models/Tenant';
import { User } from '@/models/User';
import { StaffForm } from '@/components/admin/StaffForm';
import { StaffTable } from '@/components/admin/StaffTable';

export default async function StaffManagementPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  
  await connectDB();
  const tenant = await Tenant.findOne({ slug });
  
  if (!tenant) {
    redirect('/unauthorized');
  }

  // Fetch staff
  const staffUsers = await User.find({
    tenantId: tenant._id,
    role: { $in: ['STORE_OWNER', 'CASHIER', 'SUPER_ADMIN'] }
  }).sort({ createdAt: -1 });

  // Convert mongoose docs to plain object and map id
  const staff = staffUsers.map(user => {
    const obj = JSON.parse(JSON.stringify(user));
    return {
      ...obj,
      id: obj._id,
    };
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Staff Management</h2>
        <p className="text-muted-foreground">Manage roles, permissions, and access for your team.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <StaffTable staff={staff} />
        </div>
        <div>
          <StaffForm tenantId={tenant._id.toString()} />
        </div>
      </div>
    </div>
  );
}
