import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import ServerError from "@/components/ServerError";
import { getProducts } from "@/lib/actions";
import { SearchIcon, SlidersHorizontal } from "lucide-react";

export const dynamic = 'force-dynamic';

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q: string }>;
}) {
  const { q } = await searchParams;
  const query = q?.toLowerCase() || "";
  
  // Use server action with search parameter for better performance
  const { products } = await getProducts({ search: query, limit: 50 });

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


  return (
    <main className="min-h-screen bg-white dark:bg-black">
      <Navbar />

      {/* Search Header */}
      <section className="relative pt-40 pb-20 overflow-hidden bg-zinc-50 dark:bg-zinc-950/50 border-b border-zinc-100 dark:border-zinc-900">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/5 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex flex-col items-center text-center space-y-6">
            <div className="w-16 h-16 rounded-3xl bg-white dark:bg-zinc-900 shadow-xl flex items-center justify-center text-indigo-600 border border-zinc-100 dark:border-zinc-800">
              <SearchIcon className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-4xl md:text-6xl font-black text-zinc-900 dark:text-white tracking-tighter mb-4">
                {query ? `Results for "${q}"` : "Search Our Archive"}
              </h1>
              <p className="text-zinc-500 dark:text-zinc-400 font-medium">
                {products.length > 0
                  ? `We found ${products.length} premium pieces matching your request.`
                  : "Browse our full collection or refine your search terms."
                }
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Toolbar */}
        <div className="flex justify-between items-center mb-12">
          <div className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">
            Total Matches: <span className="text-zinc-900 dark:text-white">{products.length}</span>
          </div>
          <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-900 dark:text-white hover:text-indigo-600 transition-colors">
            <SlidersHorizontal className="w-3.5 h-3.5" /> Filter Results
          </button>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {products.map((product) => (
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
          <div className="text-center py-40 rounded-[3rem] bg-zinc-50 dark:bg-zinc-900/30 border border-dashed border-zinc-200 dark:border-zinc-800">
            <p className="text-sm font-black uppercase tracking-widest text-zinc-400 mb-4">No matches found for your criteria.</p>
            <p className="text-xs text-zinc-500 font-medium">Try broader keywords or browse by category.</p>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
