import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { Tenant } from '@/models/Tenant';
import { User as UserModel } from '@/models/User';
import bcrypt from 'bcryptjs';

export async function GET() {
  try {
    await connectDB();
    const tenants = await Tenant.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: tenants });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Database error' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { name, slug, email, password, ownerName } = await req.json();
    
    await connectDB();
    
    // Check if slug exists
    const existing = await Tenant.findOne({ slug });
    if (existing) {
      return NextResponse.json({ success: false, error: 'Store URL is already taken' }, { status: 400 });
    }
    
    // Create tenant
    const newTenant = await Tenant.create({ name, slug });
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Create owner
    await UserModel.create({
      tenantId: newTenant._id,
      email,
      password: hashedPassword,
      name: ownerName,
      role: 'SUPER_ADMIN'
    });
    
    return NextResponse.json({ success: true, data: newTenant });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to create tenant' }, { status: 500 });
  }
}
