import { NextResponse } from 'next/server';
import dbConnect from "@/lib/mongodb";
import Product from "@/models/Product";

export async function GET() {
    try {
        console.log("Debug Endpoint: Connecting to DB...");
        const conn = await dbConnect();
        console.log("Debug Endpoint: DB Connection State:", conn.connection.readyState);

        console.log("Debug Endpoint: Fetching Products...");
        const products = await Product.find({}).limit(5).lean();
        console.log(`Debug Endpoint: Found ${products.length} products`);

        return NextResponse.json({
            status: "success",
            dbState: conn.connection.readyState,
            count: products.length,
            sample: products
        });
    } catch (error: any) {
        console.error("Debug Endpoint Error:", error);
        return NextResponse.json({
            status: "error",
            message: error.message,
            stack: error.stack
        }, { status: 500 });
    }
}
