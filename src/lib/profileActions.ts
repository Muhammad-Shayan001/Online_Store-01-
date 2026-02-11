"use server";

import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { profileSettingsSchema, addressSchema } from "@/lib/validations";

export async function updateProfile(data: any) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user) return { success: false, message: "Unauthorized" };

        const validation = profileSettingsSchema.safeParse(data);
        if (!validation.success) {
            return { success: false, message: validation.error.issues[0].message };
        }

        await dbConnect();
        const updatedUser = await User.findOneAndUpdate(
            { email: session.user.email },
            { $set: validation.data },
            { new: true }
        );

        if (!updatedUser) return { success: false, message: "User not found" };

        revalidatePath("/profile");
        return { success: true, message: "Profile updated successfully" };
    } catch (error) {
        console.error("Profile update error:", error);
        return { success: false, message: "Failed to update profile" };
    }
}

export async function addAddress(address: any) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user) return { success: false, message: "Unauthorized" };

        const validation = addressSchema.safeParse(address);
        if (!validation.success) {
            return { success: false, message: validation.error.issues[0].message };
        }

        await dbConnect();

        const data = validation.data;
        // If setting as default, unset other defaults
        if (data.isDefault) {
            await User.updateOne(
                { email: session.user.email },
                { $set: { "addresses.$[].isDefault": false } }
            );
        }

        const updatedUser = await User.findOneAndUpdate(
            { email: session.user.email },
            { $push: { addresses: data } },
            { new: true }
        );

        revalidatePath("/profile");
        return { success: true, message: "Address added successfully" };
    } catch (error) {
        console.error("Add address error:", error);
        return { success: false, message: "Failed to add address" };
    }
}

export async function deleteAddress(addressId: string) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user) return { success: false, message: "Unauthorized" };

        await dbConnect();
        await User.updateOne(
            { email: session.user.email },
            { $pull: { addresses: { _id: addressId } } }
        );

        revalidatePath("/profile");
        return { success: true, message: "Address deleted successfully" };
    } catch (error) {
        return { success: false, message: "Failed to delete address" };
    }
}

import Order from "@/models/Order";

export async function getUserOrders() {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user) return [];

        await dbConnect();
        const orders = await Order.find({ "customer.email": session.user.email })
            .sort({ createdAt: -1 })
            .lean();

        return orders.map((o: any) => ({
            ...o,
            _id: o._id.toString(),
            createdAt: o.createdAt.toISOString(),
            updatedAt: o.updatedAt.toISOString(),
        }));
    } catch (error) {
        console.error("Fetch user orders error:", error);
        return [];
    }
}

export async function syncCart(cartItems: any[]) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user) return { success: false };

        await dbConnect();
        await User.findOneAndUpdate(
            { email: session.user.email },
            {
                $set: {
                    cart: cartItems.map(item => ({
                        productId: item.id.toString(),
                        quantity: item.quantity,
                        title: item.title,
                        price: item.price,
                        image: item.image,
                        category: item.category
                    }))
                }
            }
        );

        return { success: true };
    } catch (error) {
        console.error("Cart sync error:", error);
        return { success: false };
    }
}

export async function getCart() {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user) return [];

        await dbConnect();
        const user = await User.findOne({ email: session.user.email }).lean();
        if (!user || !user.cart) return [];

        return user.cart.map((item: any) => ({
            id: item.productId,
            quantity: item.quantity,
            title: item.title,
            price: item.price,
            image: item.image,
            category: item.category
        }));
    } catch (error) {
        console.error("Get cart error:", error);
        return [];
    }
}
