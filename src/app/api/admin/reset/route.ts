import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Product from "@/models/Product";
import Order from "@/models/Order";
import Review from "@/models/Review";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function POST() {
  try {
    // Check if user is admin
    const session = await getServerSession(authOptions);
    if (!session || (session.user as { role?: string })?.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();

    // Delete all products, orders, and reviews
    const [productsResult, ordersResult, reviewsResult] = await Promise.all([
      Product.deleteMany({}),
      Order.deleteMany({}),
      Review.deleteMany({})
    ]);

    return NextResponse.json({
      success: true,
      message: "Website reset complete! All fake data has been removed.",
      deleted: {
        products: productsResult.deletedCount,
        orders: ordersResult.deletedCount,
        reviews: reviewsResult.deletedCount
      }
    });
  } catch (error) {
    console.error("Reset error:", error);
    return NextResponse.json(
      { error: "Failed to reset website" },
      { status: 500 }
    );
  }
}
