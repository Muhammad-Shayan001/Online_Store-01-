"use server";

import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import AccessKey from "@/models/AccessKey";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import crypto from "crypto";

export async function generateAccessKey(role: 'admin' | 'user' = 'admin') {
    try {
        const session = await getServerSession(authOptions);
        if (!session || !session.user.isAdminOwner) {
            return { success: false, message: "Only the store owner can generate keys." };
        }

        await dbConnect();

        const key = crypto.randomBytes(4).toString('hex').toUpperCase(); // Example: A1B2C3D4
        const expiresAt = new Date();
        expiresAt.setHours(expiresAt.getHours() + 24); // Key expires in 24h

        const newKey = await AccessKey.create({
            key,
            role,
            createdBy: session.user.id || "",
            expiresAt,
        });

        revalidatePath("/admin/employees");
        return { success: true, key: newKey.key };
    } catch (error) {
        console.error("Key generation error:", error);
        return { success: false, message: "Failed to generate access key." };
    }
}

export async function getEmployees() {
    try {
        await dbConnect();
        const employees = await User.find({ role: 'admin', isAdminOwner: false }).select("-password");
        return employees.map(emp => ({
            id: emp._id.toString(),
            name: emp.name,
            email: emp.email,
            createdAt: emp.createdAt.toISOString()
        }));
    } catch (error) {
        return [];
    }
}

export async function removeEmployee(employeeId: string) {
    try {
        const session = await getServerSession(authOptions);
        if (!session || !session.user.isAdminOwner) {
            return { success: false, message: "Unauthorized" };
        }

        await dbConnect();
        await User.findByIdAndDelete(employeeId);

        revalidatePath("/admin/employees");
        return { success: true, message: "Employee removed successfully." };
    } catch (error) {
        return { success: false, message: "Failed to remove employee." };
    }
}
