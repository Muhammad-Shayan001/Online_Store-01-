import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IOrder extends Document {
  createdAt: Date;
  updatedAt: Date;
  customer: {
    email: string;
    firstName: string;
    lastName: string;
    address: string;
    city: string;
    postalCode: string;
  };
  items: {
    productId: string;
    title: string;
    price: number;
    quantity: number;
    image: string;
  }[];
  total: number;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  paymentMethod: string;
  paymentDetails: {
    method: string;
    status: string;
    senderName?: string;
    senderAccountNumber?: string;
    transactionId?: string;
  };
}

const OrderSchema: Schema = new Schema({
  customer: {
    email: { type: String, required: true },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    postalCode: { type: String, required: true },
  },
  items: [{
    productId: { type: String, required: true },
    title: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true },
    image: { type: String, required: true }
  }],
  total: { type: Number, required: true },
  status: {
    type: String,
    enum: ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'],
    default: 'Pending'
  },
  paymentMethod: { type: String, default: 'COD' },
  paymentDetails: {
    method: { type: String },
    status: { type: String },
    senderName: { type: String },
    senderAccountNumber: { type: String },
    transactionId: { type: String }
  }
}, { timestamps: true });

const Order: Model<IOrder> = mongoose.models.Order || mongoose.model<IOrder>('Order', OrderSchema);

export default Order;
