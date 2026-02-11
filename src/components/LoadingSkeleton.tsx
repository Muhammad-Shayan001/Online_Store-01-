export default function ProductCardSkeleton() {
    return (
        <div className="flex flex-col h-full animate-pulse">
            {/* Image skeleton */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-zinc-200 dark:bg-zinc-800">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer"></div>
            </div>

            {/* Content skeleton */}
            <div className="flex-1 pt-6 space-y-3">
                {/* Category */}
                <div className="h-3 w-20 bg-zinc-200 dark:bg-zinc-800 rounded"></div>

                {/* Title */}
                <div className="space-y-2">
                    <div className="h-4 w-full bg-zinc-200 dark:bg-zinc-800 rounded"></div>
                    <div className="h-4 w-3/4 bg-zinc-200 dark:bg-zinc-800 rounded"></div>
                </div>

                {/* Price */}
                <div className="h-6 w-24 bg-zinc-200 dark:bg-zinc-800 rounded"></div>
            </div>
        </div>
    );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {Array.from({ length: count }).map((_, i) => (
                <ProductCardSkeleton key={i} />
            ))}
        </div>
    );
}
