import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IProduct extends Document {
  id: string; // Add id property
  title: string;
  price: number;
  category: string;
  image: string;
  description: string;
  stock: number;
  condition: string;
  colors: string[];
  sizes: string[];
  rating: number;
  isLimited?: boolean;
}

const ProductSchema: Schema = new Schema({
  title: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  image: { type: String, required: true },
  description: { type: String },
  stock: { type: Number, default: 0 },
  condition: { type: String, enum: ['new', 'refurbished', 'pre-owned'], default: 'new' },
  colors: [{ type: String }],
  sizes: [{ type: String }],
  rating: { type: Number, default: 4.5 },
  isLimited: { type: Boolean, default: false }
}, { timestamps: true });

// Performance indexes for filtering and sorting
ProductSchema.index({ category: 1, price: 1 });
ProductSchema.index({ price: 1 });
ProductSchema.index({ stock: 1 });
ProductSchema.index({ createdAt: -1 });
ProductSchema.index({ category: 1, stock: 1 });

// Check if the model is already defined to prevent overwriting during hot reloads
const Product: Model<IProduct> = mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);

export default Product;
