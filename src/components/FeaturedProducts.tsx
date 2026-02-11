import { getProducts } from "@/lib/actions";
import ProductCard from "./ProductCard";
import MotionGrid from "./MotionGrid";
import { IProduct } from "@/models/Product";

export default async function FeaturedProducts() {
    const { products } = await getProducts();

    if (!products || products.length === 0) {
        return (
            <div className="text-center py-20 text-zinc-500">
                No products available at the moment.
            </div>
        );
    }

    return (
        <MotionGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.slice(0, 4).map((product: IProduct) => (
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
    );
}
