"use server";

import dbConnect from "@/lib/mongodb";
import Product, { IProduct } from "@/models/Product";
import Order from "@/models/Order";
import Review from "@/models/Review";
import { sendOrderPlacedEmail, sendAdminNewOrderEmail } from "@/lib/email";
import { orderSchema } from "@/lib/validations";
import mongoose from "mongoose";
import { products as mockProducts } from "@/lib/products";

// Type definitions for order data
interface OrderData {
  customer: {
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    address?: string;
    city?: string;
    state?: string;
    zip?: string;
    country?: string;
  };
  items: Array<{
    productId: string;
    title: string;
    price: number;
    quantity: number;
    image?: string;
  }>;
  total: number;
  paymentMethod?: string;
}

export interface ProductFilters {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  condition?: string;
  inStock?: boolean;
  sortBy?: 'price-asc' | 'price-desc' | 'newest' | 'popular';
}

export interface ProductsResponse {
  products: IProduct[];
  total: number;
  page: number;
  totalPages: number;
  hasMore: boolean;
}

export async function getProducts(filters: ProductFilters = {}): Promise<ProductsResponse> {
  try {
    const {
      page = 1,
      limit = 24,
      search,
      category,
      minPrice,
      maxPrice,
      condition,
      inStock,
      sortBy = 'newest'
    } = filters;

    await dbConnect();

    // Build query
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const query: Record<string, any> = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    if (category && category !== 'all') {
      query.category = category;
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      query.price = {};
      if (minPrice !== undefined) query.price.$gte = minPrice;
      if (maxPrice !== undefined) query.price.$lte = maxPrice;
    }

    if (condition) {
      query.condition = condition;
    }

    if (inStock) {
      query.stock = { $gt: 0 };
    }

    // Build sort
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let sort: Record<string, any> = {};
    switch (sortBy) {
      case 'price-asc':
        sort = { price: 1 };
        break;
      case 'price-desc':
        sort = { price: -1 };
        break;
      case 'popular':
        sort = { rating: -1, stock: -1 };
        break;
      case 'newest':
      default:
        sort = { createdAt: -1 };
        break;
    }

    // Execute query with pagination
    const skip = (page - 1) * limit;
    const [products, total] = await Promise.all([
      Product.find(query).sort(sort).skip(skip).limit(limit).lean(),
      Product.countDocuments(query)
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      products: products.map((p: any) => ({
        ...p,
        _id: p._id.toString(),
        id: p._id.toString(),
        createdAt: p.createdAt?.toISOString(),
        updatedAt: p.updatedAt?.toISOString(),
      })) as unknown as IProduct[],
      total,
      page,
      totalPages,
      hasMore: page < totalPages
    };
  } catch (error) {
    console.error("Failed to fetch products:", error);
    return {
      products: [],
      total: 0,
      page: 1,
      totalPages: 0,
      hasMore: false
    };
  }
}

export async function getProductById(id: string) {
  try {
    // Fallback for mock products (ID "1", "2" etc.)
    const mockProduct = mockProducts.find((p) => p.id.toString() === id);
    if (mockProduct) {
      return {
        _id: mockProduct.id.toString(),
        id: mockProduct.id.toString(),
        title: mockProduct.title,
        price: mockProduct.price,
        category: mockProduct.category,
        description: mockProduct.description || "Premium baking product.",
        image: mockProduct.image,
        isLimited: false,
        stock: 100,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      } as any; 
    }

    // Validate ObjectId before DB query to prevent CastError
    if (!mongoose.isValidObjectId(id)) {
      return null;
    }

    await dbConnect();
    const product = await Product.findById(id).lean();
    if (!product) return null;

    return {
      ...product,
      _id: product._id.toString(),
      id: product._id.toString(),
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      createdAt: (product as any).createdAt?.toISOString(),
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      updatedAt: (product as any).updatedAt?.toISOString(),
    };
  } catch (error) {
    console.error(`Failed to fetch product ${id}:`, error);
    return null;
  }
}

export async function placeOrder(orderData: OrderData) {
  try {
    const validation = orderSchema.safeParse(orderData);
    if (!validation.success) {
      return { success: false, message: validation.error.issues[0].message };
    }

    await dbConnect();
    const order = await Order.create(validation.data);

    // Send emails
    try {
      await sendOrderPlacedEmail(order);
      await sendAdminNewOrderEmail(order);
    } catch (emailError) {
      console.error("Failed to send order emails:", emailError);
    }

    return { success: true, orderId: order._id.toString() };
  } catch (error: unknown) {
    console.error("Order placement error:", error);
    const message = error instanceof Error ? error.message : "Failed to place order";
    return { success: false, message };
  }
}

export async function getUserOrders(userEmail: string) {
  try {
    await dbConnect();
    const orders = await Order.find({ "customer.email": userEmail })
      .sort({ createdAt: -1 })
      .lean();

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return orders.map((o: any) => ({
      ...o,
      _id: o._id.toString(),
      createdAt: o.createdAt?.toISOString(),
    }));
  } catch (error) {
    console.error("Failed to fetch user orders:", error);
    return [];
  }
}

export async function createOrder(orderData: OrderData) { 
  try {
    const validation = orderSchema.safeParse(orderData);
    if (!validation.success) {
      return { success: false, error: validation.error.issues[0].message };
    }

    await dbConnect();
    const order = await Order.create(validation.data);

    // Send emails
    try {
      await sendOrderPlacedEmail(order);
      await sendAdminNewOrderEmail(order);
    } catch (emailError) {
      console.error("Failed to send order emails:", emailError);
    }

    return { success: true, orderId: order._id.toString() };
  } catch (error: unknown) {
    console.error("Order creation error:", error);
    const message = error instanceof Error ? error.message : "Failed to create order";
    return { success: false, error: message };
  }
}

export async function getAllOrders() {
  try {
    await dbConnect();
    const orders = await Order.find({})
      .sort({ createdAt: -1 })
      .lean();

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return orders.map((o: any) => ({
      ...o,
      _id: o._id.toString(),
      createdAt: o.createdAt?.toISOString(),
      updatedAt: o.updatedAt?.toISOString(),
    }));
  } catch (error) {
    console.error("Failed to fetch all orders:", error);
    return [];
  }
}

export async function updateOrderStatus(orderId: string, status: string) {
  try {
    await dbConnect();
    const order = await Order.findByIdAndUpdate(
      orderId,
      { status },
      { new: true }
    );
    if (!order) {
      return { success: false, message: "Order not found" };
    }
    return { success: true };
  } catch (error) {
    console.error("Failed to update order status:", error);
    return { success: false, message: "Failed to update order" };
  }
}

export async function getDashboardStats() {
  try {
    await dbConnect();
    
    const [totalProducts, totalOrders, recentOrders] = await Promise.all([
      Product.countDocuments({}),
      Order.countDocuments({}),
      Order.find({}).sort({ createdAt: -1 }).limit(5).lean()
    ]);
    
    // Calculate total revenue
    const orders = await Order.find({}).lean();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const totalRevenue = orders.reduce((sum: number, order: any) => sum + (order.total || 0), 0);
    
    // Calculate this month's orders
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);
    const monthlyOrders = await Order.countDocuments({ createdAt: { $gte: startOfMonth } });
    
    return {
      totalProducts,
      totalOrders,
      totalRevenue,
      monthlyOrders,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      recentOrders: recentOrders.map((o: any) => ({
        ...o,
        _id: o._id.toString(),
        createdAt: o.createdAt?.toISOString(),
      }))
    };
  } catch (error) {
    console.error("Failed to fetch dashboard stats:", error);
    return {
      totalProducts: 0,
      totalOrders: 0,
      totalRevenue: 0,
      monthlyOrders: 0,
      recentOrders: []
    };
  }
}

export async function deleteProduct(id: string) {
  try {
    await dbConnect();
    const product = await Product.findByIdAndDelete(id);
    if (!product) {
      return { success: false, message: "Product not found" };
    }
    return { success: true };
  } catch (error) {
    console.error("Failed to delete product:", error);
    return { success: false, message: "Failed to delete product" };
  }
}

// Clear all products from database
export async function clearAllProducts() {
  try {
    await dbConnect();
    const result = await Product.deleteMany({});
    return { success: true, deletedCount: result.deletedCount };
  } catch (error) {
    console.error("Failed to clear products:", error);
    return { success: false, message: "Failed to clear products" };
  }
}

// Clear all orders from database
export async function clearAllOrders() {
  try {
    await dbConnect();
    const result = await Order.deleteMany({});
    return { success: true, deletedCount: result.deletedCount };
  } catch (error) {
    console.error("Failed to clear orders:", error);
    return { success: false, message: "Failed to clear orders" };
  }
}

// Reset entire store (products and orders)
export async function resetStore() {
  try {
    await dbConnect();
    const [productsResult, ordersResult, reviewsResult] = await Promise.all([
      Product.deleteMany({}),
      Order.deleteMany({}),
      Review.deleteMany({})
    ]);
    return { 
      success: true, 
      deletedProducts: productsResult.deletedCount,
      deletedOrders: ordersResult.deletedCount,
      deletedReviews: reviewsResult.deletedCount
    };
  } catch (error) {
    console.error("Failed to reset store:", error);
    return { success: false, message: "Failed to reset store" };
  }
}

// Clear all reviews
export async function clearAllReviews() {
  try {
    await dbConnect();
    const result = await Review.deleteMany({});
    return { success: true, deletedCount: result.deletedCount };
  } catch (error) {
    console.error("Failed to clear reviews:", error);
    return { success: false, message: "Failed to clear reviews" };
  }
}

// Complete website reset - clears everything except admin users
export async function completeWebsiteReset() {
  try {
    await dbConnect();
    
    const [productsResult, ordersResult, reviewsResult] = await Promise.all([
      Product.deleteMany({}),
      Order.deleteMany({}),
      Review.deleteMany({})
    ]);
    
    return { 
      success: true, 
      message: "Website reset complete!",
      deleted: {
        products: productsResult.deletedCount,
        orders: ordersResult.deletedCount,
        reviews: reviewsResult.deletedCount
      }
    };
  } catch (error) {
    console.error("Failed to reset website:", error);
    return { success: false, message: "Failed to reset website" };
  }
}

