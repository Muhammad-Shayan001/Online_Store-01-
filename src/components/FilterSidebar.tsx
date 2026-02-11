"use client";

import { useState, useEffect } from "react";
import { X, ChevronDown, Filter } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter, useSearchParams } from "next/navigation";

const COLORS = ["Black", "White", "Navy", "Gray", "Beige", "Red", "Blue", "Green"];
const SIZES = ["XS", "S", "M", "L", "XL", "XXL", "One Size"];

export default function FilterSidebar({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const router = useRouter();
    const searchParams = useSearchParams();

    const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") || "");
    const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") || "");
    const [selectedColors, setSelectedColors] = useState<string[]>(
        searchParams.get("colors")?.split(",") || []
    );
    const [selectedSizes, setSelectedSizes] = useState<string[]>(
        searchParams.get("sizes")?.split(",") || []
    );

    const applyFilters = () => {
        const params = new URLSearchParams(searchParams);

        if (minPrice) params.set("minPrice", minPrice);
        else params.delete("minPrice");

        if (maxPrice) params.set("maxPrice", maxPrice);
        else params.delete("maxPrice");

        if (selectedColors.length > 0) params.set("colors", selectedColors.join(","));
        else params.delete("colors");

        if (selectedSizes.length > 0) params.set("sizes", selectedSizes.join(","));
        else params.delete("sizes");

        router.push(`?${params.toString()}`, { scroll: false });
        onClose();
    };

    const clearFilters = () => {
        setMinPrice("");
        setMaxPrice("");
        setSelectedColors([]);
        setSelectedSizes([]);
        router.push(`?`, { scroll: false });
    };

    const toggleColor = (color: string) => {
        setSelectedColors(prev =>
            prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color]
        );
    };

    const toggleSize = (size: string) => {
        setSelectedSizes(prev =>
            prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
        );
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
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]"
                    />
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed top-0 right-0 h-full w-[90%] max-w-md bg-white dark:bg-zinc-950 shadow-2xl z-[110] overflow-y-auto"
                    >
                        <div className="p-8 flex flex-col h-full">
                            <div className="flex items-center justify-between mb-12">
                                <h2 className="text-3xl font-black text-zinc-900 dark:text-white tracking-tighter flex items-center gap-3">
                                    <Filter className="w-6 h-6" /> Filter
                                </h2>
                                <button onClick={onClose} className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-all">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="space-y-12 flex-1">
                                {/* Price Range */}
                                <section>
                                    <h3 className="text-[10px] font-black uppercase tracking-[.2em] text-zinc-400 mb-6">Price Range</h3>
                                    <div className="flex items-center gap-4">
                                        <div className="relative flex-1">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 font-bold">$</span>
                                            <input
                                                type="number"
                                                placeholder="Min"
                                                value={minPrice}
                                                onChange={(e) => setMinPrice(e.target.value)}
                                                className="w-full pl-8 pr-4 py-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 outline-none focus:border-indigo-500 transition-all font-bold"
                                            />
                                        </div>
                                        <div className="w-4 h-px bg-zinc-200 dark:bg-zinc-800" />
                                        <div className="relative flex-1">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 font-bold">$</span>
                                            <input
                                                type="number"
                                                placeholder="Max"
                                                value={maxPrice}
                                                onChange={(e) => setMaxPrice(e.target.value)}
                                                className="w-full pl-8 pr-4 py-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 outline-none focus:border-indigo-500 transition-all font-bold"
                                            />
                                        </div>
                                    </div>
                                </section>

                                {/* Colors */}
                                <section>
                                    <h3 className="text-[10px] font-black uppercase tracking-[.2em] text-zinc-400 mb-6">Colors</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {COLORS.map(color => (
                                            <button
                                                key={color}
                                                onClick={() => toggleColor(color)}
                                                className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border ${selectedColors.includes(color)
                                                        ? "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 border-transparent shadow-lg"
                                                        : "bg-transparent text-zinc-500 border-zinc-100 dark:border-zinc-800 hover:border-zinc-200 dark:hover:border-zinc-700"
                                                    }`}
                                            >
                                                {color}
                                            </button>
                                        ))}
                                    </div>
                                </section>

                                {/* Sizes */}
                                <section>
                                    <h3 className="text-[10px] font-black uppercase tracking-[.2em] text-zinc-400 mb-6">Sizes</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {SIZES.map(size => (
                                            <button
                                                key={size}
                                                onClick={() => toggleSize(size)}
                                                className={`px-4 py-3 min-w-[3rem] rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border ${selectedSizes.includes(size)
                                                        ? "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 border-transparent shadow-lg"
                                                        : "bg-transparent text-zinc-500 border-zinc-100 dark:border-zinc-800 hover:border-zinc-200 dark:hover:border-zinc-700"
                                                    }`}
                                            >
                                                {size}
                                            </button>
                                        ))}
                                    </div>
                                </section>
                            </div>

                            <div className="mt-12 flex items-center gap-4">
                                <button
                                    onClick={clearFilters}
                                    className="flex-1 py-5 rounded-2xl text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-all border border-zinc-100 dark:border-zinc-800"
                                >
                                    Clear All
                                </button>
                                <button
                                    onClick={applyFilters}
                                    className="flex-[2] py-5 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl hover:scale-[1.02] active:scale-95 transition-all"
                                >
                                    Apply Filter
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
