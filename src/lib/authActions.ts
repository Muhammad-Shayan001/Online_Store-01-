"use server";

import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import crypto from "crypto";
import bcrypt from "bcryptjs";

export async function forgotPassword(email: string) {
    try {
        await dbConnect();

        const user = await User.findOne({ email });

        if (!user) {
            return { error: "User not found" };
        }

        // Generate token
        const resetToken = crypto.randomBytes(20).toString("hex");

        // Hash token and save to user
        user.resetPasswordToken = crypto
            .createHash("sha256")
            .update(resetToken)
            .digest("hex");

        user.resetPasswordExpire = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

        await user.save();

        // Create reset URL
        // In production, use actual domain from env
        const resetUrl = `http://localhost:3000/reset-password/${resetToken}`;

        // Simulate sending email
        console.log("------------------------------------------");
        console.log("PASSWORD RESET LINK (SIMULATION):");
        console.log(resetUrl);
        console.log("------------------------------------------");

        return { success: "Email sent (check console for link)" };
    } catch (error) {
        console.error("Forgot Password Error:", error);
        return { error: error instanceof Error ? error.message : "Something went wrong" };
    }
}

export async function resetPassword(token: string, newPassword: string) {
    try {
        await dbConnect();

        // Hash token to compare with DB
        const hashedToken = crypto
            .createHash("sha256")
            .update(token)
            .digest("hex");

        const user = await User.findOne({
            resetPasswordToken: hashedToken,
            resetPasswordExpire: { $gt: Date.now() },
        });

        if (!user) {
            return { error: "Invalid or expired token" };
        }

        // Update password
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(newPassword, salt);

        // Clear reset fields
        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined;

        await user.save();

        return { success: "Password updated successfully" };
    } catch (error) {
        console.error("Reset Password Error:", error);
        return { error: error instanceof Error ? error.message : "Something went wrong" };
    }
}
