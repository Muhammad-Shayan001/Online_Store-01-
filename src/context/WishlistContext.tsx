"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { toast } from "react-hot-toast";

interface WishlistItem {
    id: string;
    title: string;
    price: number;
    image: string;
    category: string;
    isLimited?: boolean;
}

interface WishlistContextType {
    wishlist: WishlistItem[];
    addToWishlist: (item: WishlistItem) => void;
    removeFromWishlist: (id: string) => void;
    isInWishlist: (id: string) => boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
    const [wishlist, setWishlist] = useState<WishlistItem[]>([]);

    // Load from localStorage
    useEffect(() => {
        const saved = localStorage.getItem("luxe-wishlist");
        if (saved) {
            try {
                setWishlist(JSON.parse(saved));
            } catch (e) {
                console.error("Failed to parse wishlist", e);
            }
        }
    }, []);

    // Sync with localStorage
    useEffect(() => {
        localStorage.setItem("luxe-wishlist", JSON.stringify(wishlist));
    }, [wishlist]);

    const addToWishlist = (item: WishlistItem) => {
        setWishlist((prev) => {
            if (prev.find((i) => i.id === item.id)) return prev;
            toast.success("Added to wishlist", {
                icon: '❤️',
                style: {
                    borderRadius: '16px',
                    background: '#18181b',
                    color: '#fff',
                    fontSize: '12px',
                    fontWeight: 'bold',
                },
            });
            return [...prev, item];
        });
    };

    const removeFromWishlist = (id: string) => {
        setWishlist((prev) => prev.filter((i) => i.id !== id));
        toast.error("Removed from wishlist", {
            style: {
                borderRadius: '16px',
                background: '#18181b',
                color: '#fff',
                fontSize: '12px',
                fontWeight: 'bold',
            },
        });
    };

    const isInWishlist = (id: string) => {
        return wishlist.some((i) => i.id === id);
    };

    return (
        <WishlistContext.Provider value={{ wishlist, addToWishlist, removeFromWishlist, isInWishlist }}>
            {children}
        </WishlistContext.Provider>
    );
}

export function useWishlist() {
    const context = useContext(WishlistContext);
    if (context === undefined) {
        throw new Error("useWishlist must be used within a WishlistProvider");
    }
    return context;
}
