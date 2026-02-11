"use client";

import { X, ShoppingBag, Heart, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { toast } from "react-hot-toast";

interface QuickViewModalProps {
    isOpen: boolean;
    onClose: () => void;
    product: {
        id: string;
        title: string;
        price: number;
        image: string;
        category: string;
    };
}

export default function QuickViewModal({ isOpen, onClose, product }: QuickViewModalProps) {
    const { addItem } = useCart();
    const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

    const isLiked = isInWishlist(product.id);

    const handleAddToCart = () => {
        addItem({
            id: Number(product.id) || 0,
            title: product.title,
            price: product.price,
            image: product.image,
            category: product.category,
        });
        toast.success("Added to cart!");
        onClose();
    };

    const handleToggleWishlist = () => {
        if (isLiked) {
            removeFromWishlist(product.id);
        } else {
            addToWishlist(product);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-md z-[100]"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[95%] max-w-4xl bg-white dark:bg-zinc-950 rounded-[2.5rem] shadow-2xl z-[110] overflow-hidden flex flex-col md:flex-row"
                    >
                        <button
                            onClick={onClose}
                            className="absolute top-6 right-6 p-3 rounded-2xl bg-white/10 dark:bg-black/10 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all z-10 text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        {/* Image Section */}
                        <div className="md:w-1/2 h-80 md:h-auto relative bg-zinc-50 dark:bg-zinc-900/50">
                            <Image
                                src={product.image}
                                alt={product.title}
                                fill
                                className="object-contain p-12"
                            />
                            <div className="absolute top-8 left-8">
                                <span className="px-4 py-2 rounded-xl bg-white/90 dark:bg-black/90 backdrop-blur-sm text-[10px] font-black uppercase tracking-widest text-zinc-900 dark:text-white border border-zinc-100 dark:border-zinc-800">
                                    {product.category}
                                </span>
                            </div>
                        </div>

                        {/* Content Section */}
                        <div className="md:w-1/2 p-12 flex flex-col">
                            <div className="flex items-center gap-1 mb-6">
                                {[1, 2, 3, 4, 5].map((s) => (
                                    <Star key={s} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                ))}
                                <span className="text-xs font-bold ml-2 text-zinc-400">(48 Reviews)</span>
                            </div>

                            <h2 className="text-4xl font-black text-zinc-900 dark:text-white tracking-tighter mb-4">
                                {product.title}
                            </h2>

                            <p className="text-3xl font-black text-indigo-600 dark:text-indigo-400 tracking-tighter mb-8">
                                ${product.price.toFixed(2)}
                            </p>

                            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 leading-relaxed mb-10">
                                Experience unparalleled quality with the {product.title}. Meticulously engineered for those who demand excellence in every detail. Elevate your daily routine with a touch of modern luxury.
                            </p>

                            <div className="mt-auto flex flex-col gap-4">
                                <button
                                    onClick={handleAddToCart}
                                    className="w-full py-5 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3"
                                >
                                    <ShoppingBag className="w-4 h-4" />
                                    Add to Bag
                                </button>
                                <button
                                    onClick={handleToggleWishlist}
                                    className={`w-full py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] border-2 transition-all flex items-center justify-center gap-3 ${isLiked
                                            ? "bg-red-50 border-red-500 text-red-500"
                                            : "border-zinc-100 dark:border-zinc-800 text-zinc-900 dark:text-white hover:bg-zinc-50 dark:hover:bg-zinc-900"
                                        }`}
                                >
                                    <Heart className={`w-4 h-4 ${isLiked ? "fill-red-500" : ""}`} />
                                    {isLiked ? "In Wishlist" : "Save for Later"}
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
