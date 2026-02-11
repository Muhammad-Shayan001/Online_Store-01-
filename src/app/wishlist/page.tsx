"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { useWishlist } from "@/context/WishlistContext";
import { Heart, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function WishlistPage() {
    const { wishlist } = useWishlist();

    return (
        <main className="min-h-screen bg-white dark:bg-black">
            <Navbar />

            <section className="relative pt-40 pb-20 overflow-hidden">
                <div className="absolute top-0 right-1/4 w-96 h-96 bg-red-500/5 blur-[120px] rounded-full" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-col items-center gap-4"
                    >
                        <div className="w-16 h-16 rounded-3xl bg-red-50 dark:bg-red-900/20 flex items-center justify-center text-red-500">
                            <Heart className="w-8 h-8 fill-red-500" />
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black text-zinc-900 dark:text-white tracking-tighter">Your Wishlist</h1>
                        <p className="text-zinc-500 dark:text-zinc-400 font-medium max-w-lg">
                            A curated selection of the pieces you've fallen in love with. Ready to make them yours?
                        </p>
                    </motion.div>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-40">
                {wishlist.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
                        {wishlist.map((product) => (
                            <ProductCard
                                key={product.id}
                                id={product.id}
                                title={product.title}
                                price={product.price}
                                category={product.category}
                                image={product.image}
                                isLimited={product.isLimited}
                            />
                        ))}
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-40 rounded-[3rem] bg-zinc-50 dark:bg-zinc-900/30 border border-dashed border-zinc-200 dark:border-zinc-800"
                    >
                        <div className="w-20 h-20 bg-white dark:bg-zinc-900 rounded-3xl shadow-xl flex items-center justify-center mx-auto mb-8 text-zinc-300">
                            <Heart className="w-10 h-10" />
                        </div>
                        <p className="text-sm font-black uppercase tracking-widest text-zinc-400 mb-6">Your wishlist is currently empty.</p>
                        <Link
                            href="/category/men"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-2xl text-xs font-black uppercase tracking-widest transition-all hover:scale-105 shadow-xl"
                        >
                            <ShoppingBag className="w-4 h-4" />
                            Explore Collections
                        </Link>
                    </motion.div>
                )}
            </div>

            <Footer />
        </main>
    );
}
