import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Product from "@/models/Product";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q");

    if (!query) {
        return NextResponse.json([]);
    }

    try {
        await dbConnect();

        // Simple text search mock using regex for title and category
        const products = await Product.find({
            $or: [
                { title: { $regex: query, $options: "i" } },
                { category: { $regex: query, $options: "i" } },
                { description: { $regex: query, $options: "i" } }
            ]
        })
            .limit(8)
            .lean();

        const formattedProducts = products.map((p: any) => ({
            ...p,
            _id: p._id.toString(),
            id: p._id.toString()
        }));

        return NextResponse.json(formattedProducts);
    } catch (error) {
        console.error("Search API Error:", error);
        return NextResponse.json({ error: "Failed to fetch search results" }, { status: 500 });
    }
}
