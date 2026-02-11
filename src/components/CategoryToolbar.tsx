"use client";

import { useState, Suspense } from "react";
import { SlidersHorizontal } from "lucide-react";
import SortDropdown from "./SortDropdown";
import FilterSidebar from "./FilterSidebar";

export default function CategoryToolbar({ productsCount }: { productsCount: number }) {
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    return (
        <>
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 py-8 border-y border-zinc-100 dark:border-zinc-900 mb-12">
                <div className="text-xs font-black uppercase tracking-widest text-zinc-400">
                    Showing <span className="text-zinc-900 dark:text-white">{productsCount}</span> Results
                </div>
                <div className="flex items-center gap-6">
                    <button
                        onClick={() => setIsFilterOpen(true)}
                        className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-zinc-900 dark:text-white hover:text-indigo-600 transition-colors"
                    >
                        <SlidersHorizontal className="w-3.5 h-3.5" /> Filter
                    </button>
                    <Suspense fallback={<div className="h-10 w-32 bg-zinc-100 animate-pulse rounded-xl" />}>
                        <SortDropdown />
                    </Suspense>
                </div>
            </div>

            <FilterSidebar
                isOpen={isFilterOpen}
                onClose={() => setIsFilterOpen(false)}
            />
        </>
    );
}
