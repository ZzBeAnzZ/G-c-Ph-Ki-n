export function ProductGridSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="bg-white border border-slate-200 rounded-xl overflow-hidden animate-pulse"
        >
          <div className="aspect-square bg-slate-200" />
          <div className="p-3 space-y-2.5">
            <div className="h-4 bg-slate-200 rounded w-4/5" />
            <div className="h-4 bg-slate-200 rounded w-3/5" />
            <div className="h-3 bg-slate-100 rounded w-1/2" />
            <div className="h-5 bg-slate-200 rounded w-2/5 mt-2" />
          </div>
        </div>
      ))}
    </div>
  );
}
