"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingBag, Star, Search } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { toast } from "react-hot-toast";
import { useState } from "react";
import { useWishlist } from "@/context/WishlistContext";
import QuickViewModal from "./QuickViewModal";

interface ProductCardProps {
  id: string;
  title: string;
  price: number;
  image: string;
  category: string;
  isLimited?: boolean;
}

export default function ProductCard({ id, title, price, image, category, isLimited }: ProductCardProps) {
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const { addItem } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      id: Number(id) || 0,
      title,
      price,
      image,
      category,
    });
    toast.success("Added to cart!");
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isInWishlist(id)) {
      removeFromWishlist(id);
    } else {
      addToWishlist({ id, title, price, image, category, isLimited });
    }
  };

  const isLiked = isInWishlist(id);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileHover={{ y: -8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="group relative flex flex-col h-full bg-card rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 border border-brand-200"
      >
        <Link href={`/product/${id}`} className="flex flex-col h-full">
          {/* Image Container */}
          <div className="relative aspect-square overflow-hidden bg-brand-50 mb-0">
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
            />

            {/* Limited Badge */}
            {(isLimited || category === "Limited") && (
              <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-[10px] font-bold uppercase tracking-wider shadow-md z-20">
                Limited
              </div>
            )}

            {/* Badge */}
            <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/50 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider text-white shadow-sm z-10">
              {category}
            </div>

            {/* Action Overlay */}
            <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-black/60 backdrop-blur-md flex justify-between items-center">
               <button
                  onClick={handleToggleWishlist}
                  className={`p-2 rounded-full transition-colors ${isLiked ? "text-red-500 bg-white" : "text-white bg-white/10 hover:bg-white hover:text-red-500"}`}
                >
                  <Heart className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`} />
                </button>
                <div className="h-6 w-px bg-white/20"></div>
                <button
                  onClick={handleAddToCart}
                  className="text-xs font-bold uppercase tracking-widest text-white hover:text-primary transition-colors pr-2"
                >
                  Add to Cart
                </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-5 flex flex-col flex-1">
            <h3 className="text-lg font-bold text-foreground mb-1 group-hover:text-primary transition-colors line-clamp-1">
              {title}
            </h3>
            
            <div className="flex items-center gap-1 mb-3">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-3 h-3 fill-accent-yellow text-accent-yellow" />
              ))}
              <span className="text-xs text-chocolate-300 font-medium ml-1">(24)</span>
            </div>

            <div className="flex items-center justify-between mt-auto">
              <span className="text-xl font-black text-primary">
                ${price.toFixed(2)}
              </span>
              <div className="w-8 h-8 rounded-full bg-brand-200 flex items-center justify-center text-secondary-foreground group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                 <ShoppingBag className="w-4 h-4" />
              </div>
            </div>
          </div>
        </Link>
      </motion.div>

      <QuickViewModal
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
        product={{ id, title, price, image, category }}
      />
    </>
  );
}
