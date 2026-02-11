"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingBag, Heart, Star, Truck, Shield, RotateCcw } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { toast } from "react-hot-toast";

interface Product {
  id: string;
  title: string;
  price: number;
  image: string;
  category: string;
  description?: string;
  colors?: string[];
  sizes?: string[];
}

interface EnhancedQuickViewProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product;
}

const colorOptions = [
  { name: "Black", value: "#000000" },
  { name: "White", value: "#FFFFFF" },
  { name: "Navy", value: "#1e3a5f" },
  { name: "Burgundy", value: "#722F37" },
];

const sizeOptions = ["XS", "S", "M", "L", "XL"];

export default function EnhancedQuickView({ isOpen, onClose, product }: EnhancedQuickViewProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(colorOptions[0]);
  const [selectedSize, setSelectedSize] = useState("M");
  const { addItem } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const isLiked = isInWishlist(product.id);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: Number(product.id) || 0,
        title: product.title,
        price: product.price,
        image: product.image,
        category: product.category,
      });
    }
    toast.success(`Added ${quantity} item(s) to cart!`);
    onClose();
  };

  const handleToggleWishlist = () => {
    if (isLiked) {
      removeFromWishlist(product.id);
      toast.success("Removed from wishlist");
    } else {
      addToWishlist({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        category: product.category,
      });
      toast.success("Added to wishlist!");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 z-50 md:max-w-4xl md:w-full"
          >
            <div className="bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden shadow-2xl h-full md:h-auto max-h-[90vh] overflow-y-auto">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 dark:bg-zinc-800/80 backdrop-blur-sm hover:bg-white dark:hover:bg-zinc-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid md:grid-cols-2">
                {/* Image Section */}
                <div className="relative aspect-square md:aspect-auto bg-zinc-100 dark:bg-zinc-800">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-cover"
                  />
                  
                  {/* Image Navigation Dots */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {[1, 2, 3, 4].map((_, i) => (
                      <button
                        key={i}
                        className={`w-2 h-2 rounded-full transition-all ${
                          i === 0 ? "bg-foreground w-6" : "bg-foreground/30 hover:bg-foreground/50"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Details Section */}
                <div className="p-6 md:p-8 flex flex-col">
                  {/* Category & Rating */}
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                      {product.category}
                    </span>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                      ))}
                      <span className="text-xs text-zinc-500 ml-1">(128)</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h2 className="text-2xl md:text-3xl font-black text-foreground mb-2 tracking-tight">
                    {product.title}
                  </h2>

                  {/* Price */}
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-2xl font-black text-foreground">
                      ${product.price.toFixed(2)}
                    </span>
                    <span className="text-sm text-zinc-500 line-through">
                      ${(product.price * 1.3).toFixed(2)}
                    </span>
                    <span className="px-2 py-1 bg-emerald-500/10 text-emerald-600 text-xs font-bold rounded-full">
                      -23%
                    </span>
                  </div>

                  {/* Color Selection */}
                  <div className="mb-6">
                    <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-3 block">
                      Color: {selectedColor.name}
                    </label>
                    <div className="flex gap-2">
                      {colorOptions.map((color) => (
                        <button
                          key={color.name}
                          onClick={() => setSelectedColor(color)}
                          className={`w-10 h-10 rounded-full border-2 transition-all ${
                            selectedColor.name === color.name
                              ? "border-foreground scale-110"
                              : "border-transparent hover:border-zinc-300"
                          }`}
                          style={{ backgroundColor: color.value }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Size Selection */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-3">
                      <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                        Size: {selectedSize}
                      </label>
                      <button className="text-xs text-indigo-600 hover:underline">
                        Size Guide
                      </button>
                    </div>
                    <div className="flex gap-2">
                      {sizeOptions.map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`w-12 h-12 rounded-xl font-bold text-sm transition-all ${
                            selectedSize === size
                              ? "bg-foreground text-background"
                              : "bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="mb-6">
                    <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-3 block">
                      Quantity
                    </label>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center border border-zinc-200 dark:border-zinc-700 rounded-xl overflow-hidden">
                        <button
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                          className="p-3 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-12 text-center font-bold">{quantity}</span>
                        <button
                          onClick={() => setQuantity(quantity + 1)}
                          className="p-3 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <span className="text-sm text-zinc-500">
                        12 items available
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 mb-6">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleAddToCart}
                      className="flex-1 py-4 bg-foreground text-background rounded-2xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                    >
                      <ShoppingBag className="w-5 h-5" />
                      Add to Cart
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleToggleWishlist}
                      className={`p-4 rounded-2xl border-2 transition-all ${
                        isLiked
                          ? "bg-red-500 border-red-500 text-white"
                          : "border-zinc-200 dark:border-zinc-700 hover:border-red-500 hover:text-red-500"
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`} />
                    </motion.button>
                  </div>

                  {/* Features */}
                  <div className="grid grid-cols-3 gap-4 pt-6 border-t border-zinc-100 dark:border-zinc-800">
                    <div className="flex flex-col items-center text-center gap-2">
                      <Truck className="w-5 h-5 text-zinc-400" />
                      <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                        Free Shipping
                      </span>
                    </div>
                    <div className="flex flex-col items-center text-center gap-2">
                      <Shield className="w-5 h-5 text-zinc-400" />
                      <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                        2 Year Warranty
                      </span>
                    </div>
                    <div className="flex flex-col items-center text-center gap-2">
                      <RotateCcw className="w-5 h-5 text-zinc-400" />
                      <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                        30 Day Return
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
