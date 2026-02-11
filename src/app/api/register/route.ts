import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import AccessKey from "@/models/AccessKey";
import bcrypt from "bcryptjs";
import { registerSchema } from "@/lib/validations";
import { sendVerificationEmail } from "@/lib/email";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const validation = registerSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { message: validation.error.issues[0].message },
        { status: 400 }
      );
    }

    const { name, email, password, accessKey } = validation.data;

    await dbConnect();

    let assignedRole: 'user' | 'admin' = 'user';
    let keyData = null;

    // If accessKey is provided, validate it
    if (accessKey && accessKey.trim() !== "") {
      keyData = await AccessKey.findOne({
        key: accessKey.toUpperCase(),
        isUsed: false,
        expiresAt: { $gt: new Date() }
      });

      if (!keyData) {
        return NextResponse.json(
          { message: "Invalid, used, or expired Access Key. Leave it blank if you just want a customer account." },
          { status: 400 }
        );
      }
      assignedRole = keyData.role;
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return NextResponse.json(
        { message: "User already exists" },
        { status: 400 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // Generate 6-digit code
    const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
    const verificationCodeExpires = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      role: assignedRole,
      isVerified: false,
      verificationCode,
      verificationCodeExpires,
    });

    // If a valid key was used, mark it as used
    if (keyData) {
      keyData.isUsed = true;
      keyData.usedBy = newUser._id;
      await keyData.save();
    }

    // Send email
    try {
      await sendVerificationEmail(email, verificationCode, name);
    } catch (emailError) {
      console.error("Failed to send verification email:", emailError);
    }

    return NextResponse.json(
      { message: `Account created successfully as ${assignedRole}. Please verify your email.` },
      { status: 201 }
    );
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
