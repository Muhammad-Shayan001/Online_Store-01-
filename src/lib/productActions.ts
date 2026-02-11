"use server";

import dbConnect from "@/lib/mongodb";
import Review from "@/models/Review";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function addReview(productId: string, rating: number, comment: string) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user) {
            return { success: false, message: "Please sign in to leave a review." };
        }

        await dbConnect();

        // Check if user already reviewed this product
        const existingReview = await Review.findOne({
            productId,
            userId: session.user.id
        });

        if (existingReview) {
            return { success: false, message: "You have already reviewed this product." };
        }

        await Review.create({
            productId,
            userId: session.user.id,
            userName: session.user.name || "Anonymous",
            rating,
            comment
        });

        revalidatePath(`/product/${productId}`);
        return { success: true, message: "Review added successfully!" };
    } catch (error: any) {
        console.error("Add review error:", error);
        return { success: false, message: error.message || "Failed to add review." };
    }
}

export async function getReviews(productId: string) {
    try {
        await dbConnect();
        const reviews = await Review.find({ productId }).sort({ createdAt: -1 }).lean();
        return reviews.map((r: any) => ({
            ...r,
            _id: r._id.toString(),
            productId: r.productId.toString(),
            userId: r.userId.toString(),
            createdAt: r.createdAt.toISOString()
        }));
    } catch (error) {
        console.error("Fetch reviews error:", error);
        return [];
    }
}
