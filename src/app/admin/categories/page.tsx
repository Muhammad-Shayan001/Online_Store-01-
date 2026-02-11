"use client";

import { motion } from 'framer-motion';
import { Search, Plus, Shirt, Watch, Zap, Home, MoreHorizontal } from 'lucide-react';

const categories = [
  { id: 1, name: "Fashion", count: 120, icon: Shirt, color: "bg-pink-500" },
  { id: 2, name: "Accessories", count: 45, icon: Watch, color: "bg-amber-500" },
  { id: 3, name: "Electronics", count: 78, icon: Zap, color: "bg-blue-500" },
  { id: 4, name: "Home & Living", count: 230, icon: Home, color: "bg-emerald-500" },
];

export default function AdminCategoriesPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
         <div>
           <h2 className="text-3xl font-black tracking-tight text-white mb-2">Categories</h2>
           <p className="text-zinc-400">Organize your store catalog.</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-xl font-bold hover:bg-zinc-200 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Category
        </motion.button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((category, i) => (
            <motion.div
                key={category.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="group relative p-6 bg-surface border border-border rounded-2xl hover:border-accent/50 transition-colors overflow-hidden"
            >
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="text-zinc-400 hover:text-white">
                        <MoreHorizontal className="w-5 h-5" />
                    </button>
                </div>

                <div className={`w-12 h-12 rounded-xl ${category.color}/20 flex items-center justify-center mb-4`}>
                    <category.icon className={`w-6 h-6 text-white`} />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-1">{category.name}</h3>
                <p className="text-sm text-zinc-400">{category.count} Products</p>
                
                <div className="mt-4 pt-4 border-t border-white/5 flex items-center text-xs font-medium text-emerald-400">
                    Active
                </div>
            </motion.div>
        ))}
      </div>
    </div>
  );
}

