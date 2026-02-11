"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, Flame } from "lucide-react";

const trendingProducts = [
  {
    id: "1",
    title: "Oversized Leather Jacket",
    price: 599,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80",
    trend: "+245%",
    category: "Outerwear",
  },
  {
    id: "2",
    title: "Minimalist Watch",
    price: 299,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
    trend: "+180%",
    category: "Accessories",
  },
  {
    id: "3",
    title: "Premium Sneakers",
    price: 249,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
    trend: "+156%",
    category: "Footwear",
  },
];

export default function TrendingSection() {
  return (
    <section className="py-32 bg-white dark:bg-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-bold uppercase tracking-widest mb-6">
              <Flame className="w-3.5 h-3.5" />
              Trending Now
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-foreground tracking-tight">
              Hot This <span className="text-zinc-400">Week</span>
            </h2>
          </div>
          <div className="flex items-center gap-2 text-zinc-500">
            <Clock className="w-4 h-4" />
            <span className="text-sm">Updated 2 hours ago</span>
          </div>
        </motion.div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {trendingProducts.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <Link href={`/product/${product.id}`}>
                <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden bg-zinc-100 dark:bg-zinc-900 mb-6">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Trend Badge */}
                  <div className="absolute top-4 left-4 px-3 py-1.5 bg-red-500 text-white rounded-full text-xs font-bold flex items-center gap-1">
                    <Flame className="w-3 h-3" />
                    {product.trend}
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      whileHover={{ y: 0, opacity: 1 }}
                      className="flex items-center gap-2 text-white font-bold"
                    >
                      View Product
                      <ArrowUpRight className="w-4 h-4" />
                    </motion.div>
                  </div>
                </div>

                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-2 block">
                    {product.category}
                  </span>
                  <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-indigo-600 transition-colors">
                    {product.title}
                  </h3>
                  <span className="text-xl font-black text-foreground">
                    ${product.price}
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
