"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Filter, ChevronDown } from "lucide-react";

// Expanded Mock Data
const ALL_PRODUCTS = [
  { id: "1", title: "Dark Chocolate Chips", price: 12.99, category: "Chocolate Chips", image: "https://images.unsplash.com/photo-1548849187-b950e1846b41?q=80&w=800", isLimited: false },
  { id: "2", title: "Rainbow Sprinkles", price: 8.50, category: "Sprinkles", image: "https://images.unsplash.com/photo-1557142046-c704a3ad365f?q=80&w=800", isLimited: true },
  { id: "3", title: "Colorful Bunties", price: 9.99, category: "Bunties", image: "https://images.unsplash.com/photo-1614986872589-d8354c0e64c1?q=80&w=800", isLimited: false },
  { id: "4", title: "White Chocolate Discs", price: 14.25, category: "Chocolate Chips", image: "https://images.unsplash.com/photo-1571490218809-51a441369526?q=80&w=800", isLimited: false },
  { id: "5", title: "Gold Star Sprinkles", price: 11.50, category: "Sprinkles", image: "https://images.unsplash.com/photo-1516298523048-b38466de6056?w=800&q=80", isLimited: true },
  { id: "6", title: "Milk Chocolate Drops", price: 10.99, category: "Chocolate Chips", image: "https://images.unsplash.com/photo-1628169622956-613d5b2462e1?w=800&q=80", isLimited: false },
  { id: "7", title: "Pastel Pearl Bunties", price: 13.50, category: "Bunties", image: "https://images.unsplash.com/photo-1582285114704-5827361413bf?w=800&q=80", isLimited: false },
  { id: "8", title: "Chocolate Vermicelli", price: 7.99, category: "Sprinkles", image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800&q=80", isLimited: false },
];

export default function ProductsPage() {
  const [filter, setFilter] = useState("All");

  const filteredProducts = filter === "All" 
    ? ALL_PRODUCTS 
    : ALL_PRODUCTS.filter(p => p.category === filter);

  const categories = ["All", "Chocolate Chips", "Bunties", "Sprinkles"];

  return (
    <main className="min-h-screen bg-brand-50">
      <Navbar />
      
      <div className="pt-24 pb-8 bg-white border-b border-chocolate-50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
              <h1 className="text-4xl lg:text-5xl font-black text-chocolate-900 mb-6">Our Toppings</h1>
              <p className="text-chocolate-500 max-w-2xl text-lg">Browse our premium collection of baking essentials. Perfect for cakes, cookies, and everything sweet.</p>
          </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        {/* Filters */}
        <div className="flex flex-wrap items-center gap-4 mb-12">
            <span className="flex items-center gap-2 font-bold text-chocolate-900 border-r border-chocolate-200 pr-4">
                <Filter className="w-5 h-5" /> Filter By:
            </span>
            {categories.map(cat => (
                <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                        filter === cat 
                        ? "bg-primary text-white shadow-lg" 
                        : "bg-white text-chocolate-600 hover:bg-brand-100"
                    }`}
                >
                    {cat}
                </button>
            ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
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
        
        {filteredProducts.length === 0 && (
            <div className="text-center py-20">
                <p className="text-xl text-chocolate-400 font-bold">No products found in this category.</p>
            </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
