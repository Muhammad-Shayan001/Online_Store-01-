"use client";



interface CardSkeletonProps {
  className?: string;
}

export function ProductCardSkeleton({ className = "" }: CardSkeletonProps) {
  return (
    <div className={`group relative flex flex-col h-full ${className}`}>
      {/* Image Skeleton */}
      <div className="relative aspect-[3/4] overflow-hidden bg-zinc-200 dark:bg-zinc-800 mb-4 rounded-2xl animate-pulse">
        <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 dark:via-white/5 to-transparent animate-shimmer" />
      </div>
      
      {/* Content Skeleton */}
      <div className="pt-4 flex flex-col flex-1 space-y-3">
        {/* Stars */}
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="w-3 h-3 bg-zinc-200 dark:bg-zinc-800 rounded-full animate-pulse" />
          ))}
        </div>
        
        {/* Title */}
        <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded-lg w-3/4 animate-pulse" />
        
        {/* Price */}
        <div className="h-6 bg-zinc-200 dark:bg-zinc-800 rounded-lg w-1/3 animate-pulse mt-auto" />
      </div>
    </div>
  );
}

export function OrderCardSkeleton() {
  return (
    <div className="p-6 bg-zinc-100 dark:bg-zinc-900/50 rounded-2xl border border-zinc-200 dark:border-zinc-800 animate-pulse">
      <div className="flex justify-between items-start mb-4">
        <div className="space-y-2">
          <div className="h-5 w-32 bg-zinc-200 dark:bg-zinc-800 rounded" />
          <div className="h-4 w-24 bg-zinc-200 dark:bg-zinc-800 rounded" />
        </div>
        <div className="h-6 w-20 bg-zinc-200 dark:bg-zinc-800 rounded-full" />
      </div>
      <div className="flex gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="w-16 h-16 bg-zinc-200 dark:bg-zinc-800 rounded-lg" />
        ))}
      </div>
    </div>
  );
}

export function DashboardStatSkeleton() {
  return (
    <div className="p-6 rounded-2xl bg-slate-900 border border-zinc-800 animate-pulse">
      <div className="flex items-center justify-between pb-4">
        <div className="h-4 w-24 bg-zinc-800 rounded" />
        <div className="w-8 h-8 bg-zinc-800 rounded-lg" />
      </div>
      <div className="h-8 w-32 bg-zinc-800 rounded mt-2" />
      <div className="h-3 w-20 bg-zinc-800 rounded mt-4" />
    </div>
  );
}

export function TableRowSkeleton({ columns = 5 }: { columns?: number }) {
  return (
    <tr className="animate-pulse">
      {Array.from({ length: columns }).map((_, i) => (
        <td key={i} className="py-4 px-6">
          <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-full max-w-[120px]" />
        </td>
      ))}
    </tr>
  );
}

export function TextSkeleton({ width = "w-full", height = "h-4" }: { width?: string; height?: string }) {
  return (
    <div className={`${width} ${height} bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse`}>
      <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 dark:via-white/5 to-transparent animate-shimmer" />
    </div>
  );
}
