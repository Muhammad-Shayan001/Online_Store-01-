"use client";

import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";
import { ArrowRight, ShoppingBag, Truck, ShieldCheck, Heart, Star } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

// Mock Product Data for Baking Theme
const DUMMY_PRODUCTS = [
  { id: "1", title: "Dark Chocolate Chips", price: 12.99, category: "Chocolate Chips", image: "https://images.unsplash.com/photo-1548849187-b950e1846b41?w=800&q=80", isLimited: false },
  { id: "2", title: "Rainbow Sprinkles", price: 8.50, category: "Sprinkles", image: "https://images.unsplash.com/photo-1557142046-c704a3ad365f?w=800&q=80", isLimited: true },
  { id: "3", title: "Colorful Bunties", price: 9.99, category: "Bunties", image: "https://images.unsplash.com/photo-1614986872589-d8354c0e64c1?w=800&q=80", isLimited: false },
  { id: "4", title: "White Chocolate Discs", price: 14.25, category: "Chocolate Chips", image: "https://images.unsplash.com/photo-1571490218809-51a441369526?w=800&q=80", isLimited: false },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-200 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/4 animate-pulse duration-[10s]"></div>
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent-blue rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4 animate-pulse duration-[8s] delay-1000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex-1 text-center lg:text-left"
            >
              <motion.span 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="inline-block px-5 py-2 rounded-full bg-white/60 backdrop-blur-sm border border-brand-100 text-brand-600 text-sm font-bold uppercase tracking-wider mb-8 shadow-sm"
              >
                ✨ Fresh Baking Supplies
              </motion.span>
              <h1 className="text-6xl lg:text-8xl font-black text-black mb-8 leading-[0.95] tracking-tight">
                Sweeten Your <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-brand-400">Masterpieces</span>
              </h1>
              <p className="text-xl text-black font-medium mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Premium confectionery toppings for passionate bakers. From rich dark chocolate drops to vibrant confetti sprinkles.
              </p>
              <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
                <Link href="/products" className="px-10 py-5 bg-primary text-white rounded-full font-bold uppercase tracking-wide shadow-xl shadow-primary/25 hover:bg-brand-600 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                  Shop Toppings
                </Link>
                <Link href="/about" className="px-10 py-5 bg-white text-primary border border-primary/10 rounded-full font-bold uppercase tracking-wide hover:bg-brand-50 transition-all shadow-sm hover:shadow-md">
                  Our Story
                </Link>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50, rotate: 5 }}
              animate={{ opacity: 1, x: 0, rotate: 2 }}
              transition={{ duration: 1, delay: 0.2, type: "spring" }}
              className="flex-1 relative perspective-1000"
            >
                <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-[6px] border-white transform transition-transform hover:rotate-0 duration-700">
                    <div className="aspect-[4/3] relative">
                         {/* Fallback image if unsplash fails */}
                         <Image 
                           src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80" 
                           alt="Baking Top View" 
                           fill 
                           className="object-cover" 
                           priority 
                         />
                    </div>
                </div>
                 <motion.div 
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 1, type: "spring", stiffness: 200 }}
                    className="absolute top-1/2 -left-8 -translate-y-1/2 bg-white/90 backdrop-blur glass p-5 rounded-2xl shadow-xl z-20 hidden lg:block"
                 >
                    <div className="flex items-center gap-4">
                        <div className="bg-brand-100 p-3 rounded-full"><Star className="w-6 h-6 text-brand-500 fill-brand-500 animate-pulse"/></div>
                        <div>
                            <p className="text-xs font-bold text-black uppercase tracking-widest">Bestseller</p>
                            <p className="text-lg font-black text-black">Rainbow Sprinkles</p>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 bg-brand-100/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-center mb-16"
           >
              <h2 className="text-4xl lg:text-5xl font-black text-black mb-4">Explore Categories</h2>
              <p className="text-black font-medium text-lg">Find the perfect finish for your desserts</p>
           </motion.div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                  { name: "Chocolate Chips", items: "Dark, Milk, White", image: "https://images.unsplash.com/photo-1548849187-b950e1846b41?w=800&q=80", color: "bg-chocolate-100" },
                  { name: "Sprinkles", items: "Rainbow, Confetti, Pearls", image: "https://images.unsplash.com/photo-1557142046-c704a3ad365f?w=800&q=80", color: "bg-brand-50" },
                  { name: "Bunties", items: "Candy Coated Chocolates", image: "https://images.unsplash.com/photo-1614986872589-d8354c0e64c1?w=800&q=80", color: "bg-accent-blue/10" }
              ].map((cat, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Link href={`/products?category=${cat.name}`} className="group relative block rounded-[2.5rem] overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500 h-full">
                        <div className={`aspect-[4/5] md:aspect-square relative ${cat.color} h-full`}>
                            <Image src={cat.image} alt={cat.name} fill className="object-cover group-hover:scale-110 transition-transform duration-1000 ease-out" />
                            <div className="absolute inset-0 bg-gradient-to-t from-chocolate-900/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                            <div className="absolute inset-0 flex flex-col justify-end p-8">
                                <h3 className="text-3xl font-black text-white mb-2 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">{cat.name}</h3>
                                <p className="text-white/90 text-sm font-medium tracking-wide translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-75">{cat.items}</p>
                            </div>
                        </div>
                    </Link>
                  </motion.div>
              ))}
           </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-brand-50/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl lg:text-4xl font-black text-black">Sweet Essentials</h2>
            <Link href="/products" className="hidden border-b-2 border-brand-300 text-brand-600 font-bold uppercase text-xs tracking-widest pb-1 hover:text-brand-800 transition-colors md:block">
                View All
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {DUMMY_PRODUCTS.map((product) => (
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
          
           <div className="mt-12 text-center md:hidden">
              <Link href="/products" className="inline-block border-b-2 border-brand-300 text-brand-600 font-bold uppercase text-xs tracking-widest pb-1">
                  View All Products
              </Link>
           </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16 bg-brand-100 border-t border-brand-200">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-brand-200">
                  <div className="px-4 py-4">
                      <div className="mx-auto w-12 h-12 bg-green-900/30 rounded-full flex items-center justify-center mb-4">
                          <Truck className="w-6 h-6 text-green-400" />
                      </div>
                      <h3 className="font-bold text-lg text-black mb-2">Fast Delivery</h3>
                      <p className="text-sm text-black">Fresh to your doorstep in 24-48 hours</p>
                  </div>
                   <div className="px-4 py-4">
                      <div className="mx-auto w-12 h-12 bg-purple-900/30 rounded-full flex items-center justify-center mb-4">
                          <ShieldCheck className="w-6 h-6 text-purple-400" />
                      </div>
                      <h3 className="font-bold text-lg text-black mb-2">Quality Guarantee</h3>
                      <p className="text-sm text-black">100% premium ingredients or money back</p>
                  </div>
                   <div className="px-4 py-4">
                      <div className="mx-auto w-12 h-12 bg-pink-900/30 rounded-full flex items-center justify-center mb-4">
                          <Heart className="w-6 h-6 text-pink-400" />
                      </div>
                      <h3 className="font-bold text-lg text-black mb-2">Made with Love</h3>
                      <p className="text-sm text-black">Curated for the passionate home baker</p>
                  </div>
              </div>
          </div>
      </section>

      <Footer />
    </main>
  );
}
