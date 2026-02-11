import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  role: 'user' | 'admin';
  image?: string;
  phone?: string;
  birthday?: string;
  addresses?: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    isDefault: boolean;
  }[];
  isVerified: boolean;
  isAdminOwner?: boolean;
  permissions?: string[];
  verificationCode?: string;
  verificationCodeExpires?: Date;
  resetPasswordToken?: string;
  resetPasswordExpire?: Date;
  cart?: {
    productId: string;
    quantity: number;
    title: string;
    price: number;
    image: string;
    category: string;
  }[];
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: false }, // Optional for OAuth users
  role: { type: String, enum: ['user', 'admin', 'seller'], default: 'user' },
  image: { type: String },
  phone: { type: String },
  sellerDetails: {
    shopName: String,
    businessEmail: String,
    phone: String,
    address: String,
  },
  birthday: { type: String },
  addresses: [{
    street: String,
    city: String,
    state: String,
    postalCode: String,
    isDefault: { type: Boolean, default: false }
  }],
  isVerified: { type: Boolean, default: false },
  isAdminOwner: { type: Boolean, default: false },
  permissions: { type: [String], default: [] },
  verificationCode: { type: String },
  verificationCodeExpires: { type: Date },
  resetPasswordToken: { type: String },
  resetPasswordExpire: { type: Date },
  cart: [{
    productId: { type: String, required: true },
    quantity: { type: Number, required: true, default: 1 },
    title: String,
    price: Number,
    image: String,
    category: String
  }]
}, { timestamps: true });

const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);

export default User;
