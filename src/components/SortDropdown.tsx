"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter, useSearchParams } from "next/navigation";

const sortOptions = [
    { label: "Newest Arrivals", value: "newest" },
    { label: "Price: Low to High", value: "price-asc" },
    { label: "Price: High to Low", value: "price-desc" },
    { label: "Most Popular", value: "popular" },
];

export default function SortDropdown() {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const router = useRouter();
    const searchParams = useSearchParams();
    const currentSort = searchParams.get("sortBy") || "newest";

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSort = (value: string) => {
        const params = new URLSearchParams(searchParams);
        params.set("sortBy", value);
        params.set("page", "1");
        router.push(`?${params.toString()}`, { scroll: false });
        setIsOpen(false);
    };

    const selectedLabel = sortOptions.find((opt) => opt.value === currentSort)?.label || "Newest Arrivals";

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-900 dark:text-white hover:text-brand-600 transition-all px-4 py-2 rounded-xl border border-transparent hover:border-zinc-100 dark:hover:border-zinc-800"
            >
                <span>Sort: {selectedLabel}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute right-0 mt-2 w-56 bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl border border-zinc-100 dark:border-zinc-800 py-2 z-50 overflow-hidden"
                    >
                        {sortOptions.map((option) => (
                            <button
                                key={option.value}
                                onClick={() => handleSort(option.value)}
                                className={`w-full text-left px-5 py-3 text-[10px] font-black uppercase tracking-widest transition-all hover:bg-zinc-50 dark:hover:bg-zinc-800/50 ${currentSort === option.value
                                    ? "text-brand-600 bg-brand-50/50 dark:bg-brand-900/10"
                                    : "text-zinc-500 dark:text-zinc-400"
                                    }`}
                            >
                                {option.label}
                            </button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
