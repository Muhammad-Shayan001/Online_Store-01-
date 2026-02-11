import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductDetailContent from "./ProductDetailContent";
import { getProductById } from "@/lib/actions";
import { getReviews } from "@/lib/productActions";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import RelatedProducts from "@/components/RelatedProducts";
import RecentlyViewedTracker from "@/components/RecentlyViewedTracker";

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const product = await getProductById(id);

    if (!product) {
        notFound();
    }

    const reviews = await getReviews(id);

    return (
        <main className="min-h-screen bg-white dark:bg-black">
            <RecentlyViewedTracker product={{
                id: product.id,
                title: product.title,
                price: product.price,
                image: product.image,
                category: product.category
            }} />
            <Navbar />
            <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                {/* Breadcrumbs */}
                <nav className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-500 mb-8">
                    <Link href="/" className="hover:text-indigo-600 transition-colors">Home</Link>
                    <ChevronRight className="w-3 h-3" />
                    <Link href={`/category/${product.category.toLowerCase()}`} className="hover:text-indigo-600 transition-colors">{product.category}</Link>
                    <ChevronRight className="w-3 h-3" />
                    <span className="text-zinc-900 dark:text-white truncate">{product.title}</span>
                </nav>

                <ProductDetailContent product={product} initialReviews={reviews} />

                <Suspense fallback={<div>Loading related products...</div>}>
                    <RelatedProducts currentId={id} category={product.category} />
                </Suspense>
            </div>
            <Footer />
        </main>
    );
}

