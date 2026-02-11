"use client";

import { useState } from "react";
import Image from "next/image";
import { Star, ShoppingCart, ShieldCheck, Truck, RefreshCcw, Loader2, Check, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { addReview } from "@/lib/productActions";
import { toast } from "react-hot-toast";

export default function ProductDetailContent({ product, initialReviews }: { product: any, initialReviews: any[] }) {
    const { addItem } = useCart();
    const [reviews, setReviews] = useState(initialReviews);
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [activeTab, setActiveTab] = useState("description");
    const [selectedSize, setSelectedSize] = useState("M");
    const [selectedColor, setSelectedColor] = useState("Black");

    const averageRating = reviews.length > 0
        ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
        : "0.0";

    const handleAddToCart = () => {
        addItem({
            id: Number(product.id) || 0,
            title: product.title,
            price: product.price,
            image: product.image,
            category: product.category,
        });
        toast.success("Added to cart!");
    };

    const handleSubmitReview = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        const res = await addReview(product._id, rating, comment);
        setIsSubmitting(false);

        if (res.success) {
            toast.success(res.message);
            setReviews([{ rating, comment, userName: "You", createdAt: new Date().toISOString() }, ...reviews]);
            setComment("");
        } else {
            toast.error(res.message);
        }
    };

    const ratingCounts = [5, 4, 3, 2, 1].map(star => ({
        star,
        count: reviews.filter(r => Math.round(r.rating) === star).length,
        percentage: reviews.length > 0 ? (reviews.filter(r => Math.round(r.rating) === star).length / reviews.length) * 100 : 0
    }));

    return (
        <div className="flex flex-col lg:flex-row gap-16 items-start">
            {/* Left Column: Image Gallery */}
            <div className="w-full lg:w-[55%] space-y-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative aspect-square rounded-[2.5rem] overflow-hidden bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800/50 shadow-sm group"
                >
                    <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        className="object-contain p-12 transition-transform duration-700 group-hover:scale-105"
                        priority
                    />
                    <div className="absolute top-6 left-6 px-4 py-2 rounded-full glass text-[10px] font-bold uppercase tracking-widest text-zinc-900 dark:text-white">
                        Collection 2026
                    </div>
                </motion.div>

                {/* Thumbnail placeholders for "Professional Look" */}
                <div className="grid grid-cols-4 gap-4">
                    {[product.image, product.image, product.image, product.image].map((img, i) => (
                        <div key={i} className={`aspect-square rounded-2xl border-2 overflow-hidden bg-zinc-50 dark:bg-zinc-900 transition-all cursor-pointer ${i === 0 ? "border-indigo-500 shadow-md" : "border-transparent hover:border-zinc-300 dark:hover:border-zinc-700 opacity-60 hover:opacity-100"}`}>
                            <Image src={img} alt="thumb" width={100} height={100} className="object-contain p-2" />
                        </div>
                    ))}
                </div>

                {/* Detailed Description (Desktop) */}
                <div className="hidden lg:block pt-12">
                    <div className="flex gap-8 border-b border-zinc-100 dark:border-zinc-900 mb-8">
                        {["Description", "Details", "Shipping"].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab.toLowerCase())}
                                className={`pb-4 text-xs font-black uppercase tracking-widest transition-all relative ${activeTab === tab.toLowerCase() ? "text-indigo-600" : "text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"}`}
                            >
                                {tab}
                                {activeTab === tab.toLowerCase() && (
                                    <motion.div layoutId="tabLineLg" className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 rounded-full" />
                                )}
                            </button>
                        ))}
                    </div>
                    <div className="text-zinc-600 dark:text-zinc-400 text-sm leading-[1.8] font-medium max-w-2xl">
                        {activeTab === "description" ? (
                            <p>{product.description || "Crafted with meticulous attention to detail, this piece embodies the LUXE philosophy of modern elegance. Every stitch and material is chosen to provide a superior experience, blending timeless aesthetics with contemporary functionality. Ideal for those who demand excellence in every aspect of their digital lifestyle."}</p>
                        ) : activeTab === "details" ? (
                            <ul className="space-y-2 list-disc list-inside">
                                <li>Premium sustainable materials</li>
                                <li>Reinforced structural integrity</li>
                                <li>Custom LUXE branding details</li>
                                <li>Designed in Paris, Assembled with care</li>
                            </ul>
                        ) : (
                            <p>Complimentary express shipping on all orders over $250. Standard delivery typically takes 3-5 business days. Each item arrives in our signature eco-conscious packaging, ensuring your purchase is protected and presented beautifully.</p>
                        )}
                    </div>
                </div>
            </div>

            {/* Right Column: Product Info (Sticky) */}
            <div className="w-full lg:w-[45%] lg:sticky lg:top-28">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                >
                    <div className="mb-8">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 px-3 py-1 rounded-md">
                                {product.category}
                            </span>
                            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400">
                                <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                                <span className="text-xs font-black">{averageRating}</span>
                                <span className="text-[10px] opacity-60 font-bold">({reviews.length})</span>
                            </div>
                        </div>

                        <h1 className="text-4xl md:text-5xl font-black text-zinc-900 dark:text-white mb-4 tracking-tighter leading-none">{product.title}</h1>
                        <p className="text-3xl font-black text-zinc-900 dark:text-white mt-4 tracking-tighter">${product.price.toFixed(2)}</p>
                    </div>

                    {/* Variant Selectors */}
                    <div className="space-y-8 mb-10">
                        <div>
                            <div className="flex justify-between items-center mb-4">
                                <label className="text-xs font-black uppercase tracking-widest text-zinc-900 dark:text-white">Color: {selectedColor}</label>
                            </div>
                            <div className="flex gap-3">
                                {["Black", "Azure", "Slate"].map(color => (
                                    <button
                                        key={color}
                                        onClick={() => setSelectedColor(color)}
                                        className={`w-10 h-10 rounded-full border-2 transition-all p-0.5 ${selectedColor === color ? "border-indigo-600 scale-110 shadow-lg" : "border-transparent opacity-60 hover:opacity-100"}`}
                                    >
                                        <div className={`w-full h-full rounded-full shadow-inner ${color === "Black" ? "bg-zinc-900" : color === "Azure" ? "bg-indigo-500" : "bg-zinc-400"}`} />
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <div className="flex justify-between items-center mb-4">
                                <label className="text-xs font-black uppercase tracking-widest text-zinc-900 dark:text-white">Select Size</label>
                                <button className="text-[10px] font-bold text-indigo-600 underline">Size Guide</button>
                            </div>
                            <div className="grid grid-cols-4 gap-3">
                                {["S", "M", "L", "XL"].map(size => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        className={`h-12 rounded-xl text-sm font-black transition-all border ${selectedSize === size ? "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 border-zinc-900 dark:border-white shadow-lg" : "bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white border-zinc-200 dark:border-zinc-800 hover:border-zinc-400"}`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-4">
                        <button
                            onClick={handleAddToCart}
                            className="w-full py-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all active:scale-[0.98] shadow-xl shadow-indigo-600/20"
                        >
                            <ShoppingCart className="w-5 h-5" />
                            Add to Bag
                        </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-10 border-t border-zinc-100 dark:border-zinc-900 mt-10">
                        {[
                            { icon: Truck, label: "Express Shipping", sub: "Complimentary" },
                            { icon: ShieldCheck, label: "2 Year Warranty", sub: "Global coverage" },
                            { icon: RefreshCcw, label: "Easy Returns", sub: "30-day window" }
                        ].map((feature, i) => (
                            <div key={i} className="flex flex-col items-center text-center">
                                <feature.icon className="w-6 h-6 text-zinc-900 dark:text-white mb-2" />
                                <p className="text-[10px] font-black uppercase tracking-widest mb-1 dark:text-white">{feature.label}</p>
                                <p className="text-[9px] text-zinc-500 font-bold uppercase">{feature.sub}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Mobile Tabs & Reviews Section (full width below) */}
            <div className="w-full mt-24 border-t border-zinc-100 dark:border-zinc-900 pt-24">
                <div className="max-w-4xl mx-auto">
                    <div className="flex flex-col md:flex-row gap-16">
                        {/* Rating Breakdown */}
                        <div className="w-full md:w-1/3">
                            <h3 className="text-2xl font-black tracking-tighter mb-8 dark:text-white text-center md:text-left">Customer Ratings</h3>
                            <div className="flex flex-col items-center md:items-start mb-8">
                                <span className="text-6xl font-black text-zinc-900 dark:text-white">{averageRating}</span>
                                <div className="flex gap-1 my-2">
                                    {[1, 2, 3, 4, 5].map(s => (
                                        <Star key={s} className={`w-5 h-5 ${s <= Number(averageRating) ? "text-yellow-400 fill-yellow-400" : "text-zinc-200 dark:text-zinc-800"}`} />
                                    ))}
                                </div>
                                <span className="text-xs font-bold text-zinc-500">Based on {reviews.length} reviews</span>
                            </div>

                            <div className="space-y-4">
                                {ratingCounts.map(item => (
                                    <div key={item.star} className="flex items-center gap-4 group cursor-default">
                                        <span className="text-xs font-black w-3 dark:text-white">{item.star}</span>
                                        <div className="flex-1 h-2 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${item.percentage}%` }}
                                                className="h-full bg-zinc-900 dark:bg-white group-hover:bg-indigo-500 transition-colors"
                                            />
                                        </div>
                                        <span className="text-xs font-bold text-zinc-400 w-8">{item.count}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Reviews List */}
                        <div className="flex-1">
                            <div className="flex items-center justify-between mb-12">
                                <h3 className="text-2xl font-black tracking-tighter dark:text-white">Recent Reviews</h3>
                                <button
                                    onClick={() => setActiveTab("write")}
                                    className="text-xs font-black uppercase tracking-widest text-indigo-600 hover:text-indigo-700 transition-colors"
                                >
                                    Write a Review
                                </button>
                            </div>

                            <div className="space-y-10">
                                <AnimatePresence mode="popLayout">
                                    {reviews.length === 0 ? (
                                        <div className="text-center py-10 bg-zinc-50 dark:bg-zinc-900/50 rounded-3xl border border-dashed border-zinc-200 dark:border-zinc-800">
                                            <p className="text-sm font-bold text-zinc-500">No reviews yet. Be the first to share your experience.</p>
                                        </div>
                                    ) : (
                                        reviews.map((review, i) => (
                                            <motion.div
                                                key={i}
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                className="pb-10 border-b border-zinc-50 dark:border-zinc-900 last:border-0"
                                            >
                                                <div className="flex items-start justify-between mb-4">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-black text-sm border-4 border-white dark:border-zinc-800 shadow-sm">
                                                            {review.userName.charAt(0)}
                                                        </div>
                                                        <div>
                                                            <p className="font-black text-sm dark:text-white flex items-center gap-2">
                                                                {review.userName}
                                                                <Check className="w-3.5 h-3.5 text-blue-500 p-0.5 rounded-full bg-blue-50 dark:bg-blue-900/20" />
                                                            </p>
                                                            <div className="flex items-center gap-1 mt-1">
                                                                {[1, 2, 3, 4, 5].map((s) => (
                                                                    <Star key={s} className={`w-2.5 h-2.5 ${s <= review.rating ? "text-yellow-400 fill-yellow-400" : "text-zinc-200 dark:text-zinc-800"}`} />
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">{new Date(review.createdAt).toLocaleDateString()}</span>
                                                </div>
                                                <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed font-medium pl-16">
                                                    "{review.comment}"
                                                </p>
                                            </motion.div>
                                        ))
                                    )}
                                </AnimatePresence>

                                {/* Inline Review Form (if clicked) */}
                                {activeTab === "write" && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                        className="bg-zinc-50 dark:bg-zinc-900/50 p-8 rounded-[2rem] border border-zinc-200 dark:border-zinc-800 shadow-inner"
                                    >
                                        <div className="flex justify-between items-center mb-8">
                                            <h3 className="text-lg font-black tracking-tighter dark:text-white">Share Your Thought</h3>
                                            <button onClick={() => setActiveTab("description")} className="text-zinc-400 hover:text-zinc-900 transition-colors">
                                                <ChevronDown className="w-5 h-5" />
                                            </button>
                                        </div>
                                        <form onSubmit={handleSubmitReview} className="space-y-6">
                                            <div>
                                                <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-4">Quality Rating</label>
                                                <div className="flex gap-3">
                                                    {[1, 2, 3, 4, 5].map((s) => (
                                                        <button
                                                            key={s}
                                                            type="button"
                                                            onClick={() => setRating(s)}
                                                            className="focus:outline-none transform hover:scale-125 transition-transform"
                                                        >
                                                            <Star className={`w-8 h-8 ${s <= rating ? "text-yellow-400 fill-yellow-400" : "text-zinc-200 dark:text-zinc-800"}`} />
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                            <div>
                                                <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-4">Your Experience</label>
                                                <textarea
                                                    required
                                                    value={comment}
                                                    onChange={(e) => setComment(e.target.value)}
                                                    className="w-full px-6 py-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black focus:ring-2 focus:ring-indigo-500 outline-none transition-all dark:text-white text-sm font-medium shadow-sm"
                                                    rows={4}
                                                    placeholder="Tell us what you loved..."
                                                />
                                            </div>
                                            <button
                                                disabled={isSubmitting}
                                                className="w-full py-4 bg-zinc-900 dark:bg-white dark:text-black text-white rounded-xl font-black text-xs uppercase tracking-widest hover:opacity-90 transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-xl shadow-zinc-900/10"
                                            >
                                                {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : "Post Review"}
                                            </button>
                                        </form>
                                    </motion.div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

