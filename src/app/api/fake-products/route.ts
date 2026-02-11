import { NextResponse } from 'next/server';
import path from 'path';
import fs from 'fs/promises';

export async function GET() {
    try {
        // Locate the fake-project directory relative to the current working directory
        const filePath = path.join(process.cwd(), 'fake-project', 'products.json');

        const fileContents = await fs.readFile(filePath, 'utf8');
        const products = JSON.parse(fileContents);

        return NextResponse.json(products);
    } catch (error) {
        console.error("Failed to read fake products:", error);
        return NextResponse.json({ error: 'Failed to fetch fake products' }, { status: 500 });
    }
}
