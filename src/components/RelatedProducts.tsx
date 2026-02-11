import { getProducts } from "@/lib/actions";
import ProductCard from "./ProductCard";
import MotionGrid from "./MotionGrid";

export default async function RelatedProducts({ currentId, category }: { currentId: string, category: string }) {
    const { products: allProducts } = await getProducts();

    if (!allProducts) return null;

    const related = allProducts
        .filter((p: any) => p.category === category && p.id !== currentId)
        .slice(0, 4);

    if (related.length === 0) return null;

    return (
        <section className="mt-24 border-t border-zinc-100 dark:border-zinc-900 pt-24">
            <h2 className="text-3xl font-black text-zinc-900 dark:text-white mb-12 tracking-tighter text-center">
                You May Also <span className="text-indigo-600">Like</span>
            </h2>
            <MotionGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {related.map((product: any) => (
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
            </MotionGrid>
        </section>
    );
}
