import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import ServerError from "@/components/ServerError";
import { getProducts } from "@/lib/actions";
import SortDropdown from "@/components/SortDropdown";
import { Suspense } from "react";
import CategoryToolbar from "@/components/CategoryToolbar";

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{
    sort?: string;
    minPrice?: string;
    maxPrice?: string;
    colors?: string;
    sizes?: string;
  }>;
}) {
  const { slug } = await params;
  const { sort, minPrice, maxPrice, colors, sizes } = await searchParams;
  const { products } = await getProducts();
  const categoryName = slug.charAt(0).toUpperCase() + slug.slice(1);

  if (!products) {
    return (
      <main className="min-h-screen bg-white dark:bg-black">
        <Navbar />
        <div className="pt-32">
          <ServerError />
        </div>
        <Footer />
      </main>
    );
  }

  // Filter products by category
  let categoryProducts = products.filter(
    (product: any) => product.category.toLowerCase() === slug.toLowerCase()
  );

  // Apply Advanced Filtering
  if (minPrice) {
    categoryProducts = categoryProducts.filter(p => p.price >= Number(minPrice));
  }
  if (maxPrice) {
    categoryProducts = categoryProducts.filter(p => p.price <= Number(maxPrice));
  }
  if (colors) {
    const selectedColors = colors.split(",");
    categoryProducts = categoryProducts.filter(p =>
      p.colors && p.colors.some((c: string) => selectedColors.includes(c))
    );
  }
  if (sizes) {
    const selectedSizes = sizes.split(",");
    categoryProducts = categoryProducts.filter(p =>
      p.sizes && p.sizes.some((s: string) => selectedSizes.includes(s))
    );
  }

  // Apply sorting
  if (sort === "price-asc") {
    categoryProducts.sort((a, b) => a.price - b.price);
  } else if (sort === "price-desc") {
    categoryProducts.sort((a, b) => b.price - a.price);
  } else if (sort === "newest") {
    // We already have reverse as a simple mock for newest
    categoryProducts.reverse();
  }

  return (
    <main className="min-h-screen bg-white dark:bg-black">
      <Navbar />

      {/* Hero Header */}
      <section className="relative pt-40 pb-20 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 blur-[120px] rounded-full" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex flex-col items-center text-center space-y-4">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-600 px-4 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-900/20">
              Curated Collection
            </span>
            <h1 className="text-5xl md:text-7xl font-black text-zinc-900 dark:text-white tracking-tighter">
              {categoryName}
            </h1>
            <p className="text-zinc-500 dark:text-zinc-400 max-w-xl font-medium leading-relaxed">
              Discover our meticulously crafted range of {categoryName.toLowerCase()}, where tradition meets innovation for the modern connoisseur.
            </p>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <CategoryToolbar productsCount={categoryProducts.length} />

        {categoryProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {categoryProducts.map((product) => (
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
          </div>
        ) : (
          <div className="text-center py-40 bg-zinc-50 dark:bg-zinc-900/50 rounded-3xl border border-dashed border-zinc-200 dark:border-zinc-800">
            <p className="text-sm font-black uppercase tracking-widest text-zinc-400">No pieces matching your criteria found.</p>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
