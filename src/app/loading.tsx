import ProductSkeleton from "@/components/ProductSkeleton";

export default function Loading() {
    return (
        <div className="min-h-screen bg-white dark:bg-[#020202] pt-32 pb-20 px-6 lg:px-10">
            <div className="max-w-7xl mx-auto space-y-24">

                {/* Hero Section Placeholder */}
                <div className="flex flex-col items-center gap-8 text-center animate-pulse">
                    <div className="w-32 h-6 bg-zinc-100 dark:bg-zinc-800 rounded-full" />
                    <div className="w-full max-w-4xl h-32 bg-zinc-100 dark:bg-zinc-800 rounded-[3rem]" />
                    <div className="w-full max-w-2xl h-8 bg-zinc-100 dark:bg-zinc-800 rounded-full" />
                    <div className="flex gap-4 mt-8">
                        <div className="w-40 h-14 bg-zinc-100 dark:bg-zinc-800 rounded-full" />
                        <div className="w-40 h-14 bg-zinc-100 dark:bg-zinc-800 rounded-full" />
                    </div>
                </div>

                {/* Grid Placeholder */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                        <div key={i} className="space-y-4 animate-pulse">
                            <div className="aspect-[4/5] bg-zinc-100 dark:bg-zinc-800 rounded-[2rem]" />
                            <div className="space-y-2">
                                <div className="w-20 h-4 bg-zinc-100 dark:bg-zinc-800 rounded-md" />
                                <div className="w-full h-6 bg-zinc-100 dark:bg-zinc-800 rounded-md" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
