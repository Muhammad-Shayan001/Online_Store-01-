"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface Product {
    id: string;
    title: string;
    price: number;
    image: string;
    category: string;
}

interface RecentlyViewedContextType {
    recentlyViewed: Product[];
    trackView: (product: Product) => void;
    clearHistory: () => void;
}

const RecentlyViewedContext = createContext<RecentlyViewedContextType | undefined>(undefined);

export function RecentlyViewedProvider({ children }: { children: React.ReactNode }) {
    const [recentlyViewed, setRecentlyViewed] = useState<Product[]>([]);

    useEffect(() => {
        const saved = localStorage.getItem("luxe-recently-viewed");
        if (saved) {
            try {
                setRecentlyViewed(JSON.parse(saved));
            } catch (e) {
                console.error("Failed to parse recently viewed", e);
            }
        }
    }, []);

    const trackView = (product: Product) => {
        setRecentlyViewed((prev) => {
            // Remove if already exists to move to front
            const filtered = prev.filter((p) => p.id !== product.id);
            const updated = [product, ...filtered].slice(0, 10); // Keep last 10
            localStorage.setItem("luxe-recently-viewed", JSON.stringify(updated));
            return updated;
        });
    };

    const clearHistory = () => {
        setRecentlyViewed([]);
        localStorage.removeItem("luxe-recently-viewed");
    };

    return (
        <RecentlyViewedContext.Provider value={{ recentlyViewed, trackView, clearHistory }}>
            {children}
        </RecentlyViewedContext.Provider>
    );
}

export function useRecentlyViewed() {
    const context = useContext(RecentlyViewedContext);
    if (context === undefined) {
        throw new Error("useRecentlyViewed must be used within a RecentlyViewedProvider");
    }
    return context;
}
