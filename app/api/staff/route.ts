import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { User } from '@/models/User';
import bcrypt from 'bcryptjs';

export async function GET(req: Request) {
  try {
    await connectDB();
    const url = new URL(req.url);
    const tenantId = url.searchParams.get('tenantId');
    
    if (!tenantId) {
      return NextResponse.json({ success: false, error: 'Tenant ID required' }, { status: 400 });
    }
    
    // Fetch users belonging to this tenant that aren't typical customers
    const staffMembers = await User.find({ 
      tenantId, 
      role: { $in: ['STORE_OWNER', 'CASHIER', 'SUPER_ADMIN'] } 
    }).sort({ createdAt: -1 });
    
    return NextResponse.json({ success: true, data: staffMembers });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch staff' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json();
    await connectDB();
    
    // Check if user already exists
    const existing = await User.findOne({ email: data.email });
    if (existing) {
      return NextResponse.json({ success: false, error: 'User with this email already exists' }, { status: 400 });
    }
    
    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(data.password, salt);
    
    // Create new staff member
    const newStaff = await User.create({
      name: data.name,
      email: data.email,
      password: hashedPassword,
      role: data.role || 'CASHIER',
      tenantId: data.tenantId,
    });
    
    // Don't return password
    const staffData = newStaff.toObject();
    delete staffData.password;

    return NextResponse.json({ success: true, data: staffData });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: 'Failed to create staff member' }, { status: 500 });
  }
}
