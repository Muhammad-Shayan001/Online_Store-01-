"use client";

import { useEffect } from "react";
import { useRecentlyViewed } from "@/context/RecentlyViewedContext";

interface Product {
    id: string;
    title: string;
    price: number;
    image: string;
    category: string;
}

export default function RecentlyViewedTracker({ product }: { product: Product }) {
    const { trackView } = useRecentlyViewed();

    useEffect(() => {
        if (product) {
            trackView(product);
        }
    }, [product, trackView]);

    return null;
}
