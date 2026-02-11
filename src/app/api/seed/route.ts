import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Product from '@/models/Product';
import { products } from '@/lib/products';

export async function GET() {
  try {
    await dbConnect();
    
    // Check if products already exist
    const count = await Product.countDocuments();
    
    if (count === 0) {
      // Insert initial products
      await Product.insertMany(products);
      return NextResponse.json({ message: 'Database seeded successfully', count: products.length });
    }
    
    return NextResponse.json({ message: 'Database already seeded', count });
  } catch (error) {
    console.error('Seeding error:', error);
    return NextResponse.json({ error: 'Failed to seed database' }, { status: 500 });
  }
}
