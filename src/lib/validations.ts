import { z } from "zod";

// AUTHENTICATION
export const registerSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters").max(50),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    accessKey: z.string().optional().or(z.literal("")),
});

export const loginSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(1, "Password is required"),
});

// PROFILE & SETTINGS
export const profileSettingsSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters").max(50),
    phone: z.string().regex(/^\+?[1-9]\d{1,14}$/, "Invalid phone number format").optional().or(z.literal("")),
    birthday: z.string().optional().or(z.literal("")),
});

export const addressSchema = z.object({
    street: z.string().min(5, "Street must be at least 5 characters"),
    city: z.string().min(2, "City is required"),
    state: z.string().min(2, "Province/State is required"),
    postalCode: z.string().min(3, "Invalid postal code"),
    isDefault: z.boolean().optional().default(false),
});

// ADMIN CRUD
export const productSchema = z.object({
    title: z.string().min(3, "Title must be at least 3 characters").max(100),
    price: z.number().positive("Price must be greater than zero"),
    category: z.string().min(1, "Category is required"),
    image: z.string().url("Invalid image URL"),
    stock: z.number().int().min(0, "Stock cannot be negative"),
    description: z.string().min(10, "Description must be at least 10 characters"),
    condition: z.enum(["new", "refurbished", "pre-owned"]),
    _id: z.string().optional(),
});

export const categorySchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters").max(30),
    description: z.string().optional().or(z.literal("")),
    _id: z.string().optional(),
});

export const orderSchema = z.object({
    customer: z.object({
        email: z.string().email(),
        firstName: z.string().min(1),
        lastName: z.string().min(1),
        address: z.string().min(5),
        city: z.string().min(2),
        postalCode: z.string().min(3),
    }),
    items: z.array(z.object({
        productId: z.string(),
        title: z.string(),
        price: z.number().positive(),
        quantity: z.number().int().positive(),
        image: z.string().url(),
    })).min(1, "Order must have at least one item"),
    total: z.number().positive(),
    paymentMethod: z.enum(["card", "jazzcash", "easypaisa", "cod"]),
    paymentDetails: z.object({
        method: z.string(),
        status: z.string(),
        senderName: z.string().optional(),
        senderAccountNumber: z.string().optional(),
        transactionId: z.string().optional(),
    }).optional(),
});

export const blockUserSchema = z.object({
    userId: z.string().min(1),
    isBlocked: z.boolean(),
});

export const orderStatusSchema = z.object({
    orderId: z.string().min(1),
    status: z.enum(['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled']),
});
