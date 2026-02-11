export default function ProductSkeleton() {
    return (
        <div className="flex flex-col h-full animate-pulse">
            <div className="relative aspect-[4/5] rounded-2xl bg-zinc-200 dark:bg-zinc-800 shadow-sm mb-4"></div>
            <div className="h-3 w-1/4 bg-zinc-200 dark:bg-zinc-800 rounded mb-2"></div>
            <div className="h-5 w-3/4 bg-zinc-200 dark:bg-zinc-800 rounded mb-2"></div>
            <div className="h-6 w-1/3 bg-zinc-200 dark:bg-zinc-800 rounded mt-auto"></div>
        </div>
    );
}
