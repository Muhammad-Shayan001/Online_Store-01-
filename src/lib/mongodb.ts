import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error(
    'Please define the MONGODB_URI environment variable inside .env.local'
  );
}

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

// Global is used here to maintain a cached connection across hot reloads
// in development. This prevents connections growing exponentially
// during API Route usage.
let cached: MongooseCache = (global as any).mongoose;

if (!cached) {
  cached = (global as any).mongoose = { conn: null, promise: null };
}

async function dbConnect() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
      serverSelectionTimeoutMS: 15000,
      socketTimeoutMS: 45000,
      connectTimeoutMS: 15000,
      family: 4, // Force IPv4 to avoid some SSL/DNS issues
    };

    cached.promise = mongoose.connect(MONGODB_URI!, opts).then((mongoose) => {
      console.log("✅ Successfully connected to MongoDB");
      return mongoose;
    }).catch((error) => {
      console.error("❌ MONGODB CONNECTION ERROR:");
      console.error("----------------------------------------");
      console.error("1. Please ensure your IP address is whitelisted in MongoDB Atlas.");
      console.error("   Go to Network Access > Add IP Address > Add Current IP Address.");
      console.error("2. If the error persists, try changing Network Access to 0.0.0.0/0 (allow all).");
      console.error("3. Verify your MONGODB_URI in .env.local is exactly as copied from Atlas.");
      console.error("----------------------------------------");
      console.error("Technical Message:", error.message);
      throw error;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}

export default dbConnect;
