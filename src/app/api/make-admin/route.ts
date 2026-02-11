import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import bcrypt from 'bcryptjs';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const email = searchParams.get('email');
  const name = searchParams.get('name') || 'Main Admin';
  const password = searchParams.get('password') || 'Admin@123';

  if (!email) {
    return NextResponse.json({ error: 'Email is required. Usage: /api/make-admin?email=your@email.com&name=Admin&password=SecurePass' }, { status: 400 });
  }

  try {
    await dbConnect();

    // Check if user exists
    let user = await User.findOne({ email });

    if (!user) {
      // Create owner account if it doesn't exist
      const hashedPassword = await bcrypt.hash(password, 10);
      user = await User.create({
        name,
        email,
        password: hashedPassword,
        role: 'admin',
        isAdminOwner: true,
        isVerified: true, // Auto-verify the owner
      });

      return NextResponse.json({
        success: true,
        message: `Owner account CREATED and promoted for ${email}.`,
        credentials: { email, password },
        nextStep: 'Go to /admin/login and use these credentials.'
      });
    } else {
      // Promote existing user to owner
      user.role = 'admin';
      user.isAdminOwner = true;
      user.isVerified = true;
      await user.save();

      return NextResponse.json({
        success: true,
        message: `Existing user ${email} promoted to OWNER.`,
        nextStep: 'Log out and go to /admin/login.'
      });
    }
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
