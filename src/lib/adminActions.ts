"use server";

import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import Product from "@/models/Product";
import Category from "@/models/Category";
import Order from "@/models/Order";
import { sendOrderStatusEmail } from "@/lib/email";
import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { productSchema, categorySchema, blockUserSchema, orderStatusSchema } from "@/lib/validations";

// Helper to check admin session
async function ensureAdmin() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "admin") {
    throw new Error("Unauthorized access");
  }
  return session;
}

// USER MANAGEMENT
export async function getAdminCustomers() {
  try {
    await ensureAdmin();
    await dbConnect();
    const users = await User.find({ role: "user" }).sort({ createdAt: -1 }).lean();
    return users.map((u: any) => ({
      ...u,
      _id: u._id.toString(),
      createdAt: u.createdAt?.toISOString(),
    }));
  } catch (error) {
    console.error("Fetch customers error:", error);
    return [];
  }
}

export async function blockUser(userId: string, isBlocked: boolean) {
  try {
    await ensureAdmin();
    const validation = blockUserSchema.safeParse({ userId, isBlocked });
    if (!validation.success) {
      return { success: false, message: validation.error.issues[0].message };
    }

    await dbConnect();
    const user = await User.findByIdAndUpdate(
      validation.data.userId,
      { isVerified: !validation.data.isBlocked },
      { new: true }
    );
    if (!user) return { success: false, message: "User not found" };
    revalidatePath("/admin/users");
    return { success: true, message: `User ${isBlocked ? 'blocked' : 'unblocked'} successfully` };
  } catch (error: any) {
    return { success: false, message: error.message || "Failed to update user" };
  }
}

// PRODUCT MANAGEMENT
export async function getAdminProducts() {
  try {
    await ensureAdmin();
    await dbConnect();
    const products = await Product.find({}).sort({ createdAt: -1 }).lean();
    return products.map((p: any) => ({
      ...p,
      _id: p._id.toString(),
      createdAt: p.createdAt?.toISOString(),
      updatedAt: p.updatedAt?.toISOString(),
    }));
  } catch (error) {
    console.error("Fetch products error:", error);
    return [];
  }
}

export async function upsertProduct(productData: any) {
  try {
    await ensureAdmin();
    const validation = productSchema.safeParse(productData);
    if (!validation.success) {
      return { success: false, message: validation.error.issues[0].message };
    }

    await dbConnect();

    const data = validation.data;
    if (data._id) {
      const { _id, ...updateData } = data;
      await Product.findByIdAndUpdate(_id, updateData);
    } else {
      await Product.create(data);
    }

    revalidatePath("/admin/products");
    revalidatePath("/");
    return { success: true, message: "Product saved successfully" };
  } catch (error: any) {
    return { success: false, message: error.message || "Failed to save product" };
  }
}

export async function deleteProduct(productId: string) {
  try {
    await ensureAdmin();
    await dbConnect();
    await Product.findByIdAndDelete(productId);
    revalidatePath("/admin/products");
    return { success: true, message: "Product deleted successfully" };
  } catch (error: any) {
    return { success: false, message: error.message || "Failed to delete product" };
  }
}

// CATEGORY MANAGEMENT
export async function getAdminCategories() {
  try {
    await ensureAdmin();
    await dbConnect();
    const categories = await Category.find({}).sort({ name: 1 }).lean();
    return categories.map((c: any) => ({
      ...c,
      _id: c._id.toString()
    }));
  } catch (error) {
    return [];
  }
}

export async function upsertCategory(categoryData: any) {
  try {
    await ensureAdmin();
    const validation = categorySchema.safeParse(categoryData);
    if (!validation.success) {
      return { success: false, message: validation.error.issues[0].message };
    }

    await dbConnect();

    const data = validation.data;
    const slug = data.name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
    const dataWithSlug = { ...data, slug };

    if (data._id) {
      const { _id, ...rest } = dataWithSlug;
      await Category.findByIdAndUpdate(_id, rest);
    } else {
      await Category.create(dataWithSlug);
    }

    revalidatePath("/admin/categories");
    return { success: true, message: "Category saved successfully" };
  } catch (error: any) {
    return { success: false, message: error.message || "Failed to save category" };
  }
}

export async function deleteCategory(categoryId: string) {
  try {
    await ensureAdmin();
    await dbConnect();
    // Check if category has products
    const productCount = await Product.countDocuments({ category: categoryId });
    if (productCount > 0) {
      return { success: false, message: "Cannot delete category with active products" };
    }
    await Category.findByIdAndDelete(categoryId);
    revalidatePath("/admin/categories");
    return { success: true, message: "Category deleted successfully" };
  } catch (error: any) {
    return { success: false, message: error.message || "Failed to delete category" };
  }
}

// ORDER MANAGEMENT
export async function getAdminOrders() {
  try {
    await ensureAdmin();
    await dbConnect();
    const orders = await Order.find({}).sort({ createdAt: -1 }).lean();
    return orders.map((o: any) => ({
      ...o,
      _id: o._id.toString(),
      createdAt: o.createdAt.toISOString(),
      items: o.items.map((item: any) => ({
        ...item,
        _id: item._id ? item._id.toString() : undefined,
      })),
    }));
  } catch (error) {
    return [];
  }
}

export async function updateOrderStatus(orderId: string, status: string) {
  try {
    await ensureAdmin();
    const validation = orderStatusSchema.safeParse({ orderId, status });
    if (!validation.success) {
      return { success: false, message: validation.error.issues[0].message };
    }

    await dbConnect();
    const updatedOrder = await Order.findByIdAndUpdate(
      validation.data.orderId,
      { status: validation.data.status },
      { new: true }
    ).lean();

    if (updatedOrder) {
      const orderForEmail = {
        ...updatedOrder,
        _id: updatedOrder._id.toString(),
        // Ensure structure matches what getEmailLayout expects if needed, usually lean() returns plain obj which is fine
        // items might need population if not fully stored in order doc, but Order model usually stores items array fully
      };

      if (validation.data.status === 'Processing' || validation.data.status === 'Delivered') {
        try {
          await sendOrderStatusEmail(orderForEmail);
        } catch (emailError) {
          console.error("Failed to send status update email:", emailError);
        }
      }
    }

    revalidatePath("/admin/orders");
    return { success: true, message: `Order marked as ${status}` };
  } catch (error: any) {
    return { success: false, message: error.message || "Failed to update order" };
  }
}

// ANALYTICS & DASHBOARD
export async function getDashboardStats() {
  try {
    await ensureAdmin();
    await dbConnect();

    const totalRevenue = await Order.aggregate([
      { $match: { status: { $ne: 'Cancelled' } } },
      { $group: { _id: null, total: { $sum: "$total" } } }
    ]);

    const ordersCount = await Order.countDocuments();
    const productsCount = await Product.countDocuments();
    const customersCount = await User.countDocuments({ role: 'user' });

    // Last 7 days revenue for chart
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - i);
      d.setHours(0, 0, 0, 0);
      return d;
    }).reverse();

    const dailyRevenue = await Promise.all(last7Days.map(async (date) => {
      const nextDay = new Date(date);
      nextDay.setDate(nextDay.getDate() + 1);

      const amount = await Order.aggregate([
        {
          $match: {
            createdAt: { $gte: date, $lt: nextDay },
            status: { $ne: 'Cancelled' }
          }
        },
        { $group: { _id: null, total: { $sum: "$total" } } }
      ]);
      return amount[0]?.total || 0;
    }));

    return {
      revenue: totalRevenue[0]?.total || 0,
      orders: ordersCount,
      products: productsCount,
      customers: customersCount,
      chartData: dailyRevenue
    };
  } catch (error) {
    console.error("Analytics error:", error);
    return null;
  }
}
