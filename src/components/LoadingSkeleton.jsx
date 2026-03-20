export function DestinationCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-card">
      <div className="h-56 shimmer" />
      <div className="p-4 space-y-3">
        <div className="flex justify-between">
          <div className="h-4 w-24 shimmer rounded-full" />
          <div className="h-4 w-16 shimmer rounded-full" />
        </div>
        <div className="h-3 w-full shimmer rounded" />
        <div className="h-3 w-3/4 shimmer rounded" />
        <div className="flex justify-between items-center pt-2">
          <div className="h-6 w-16 shimmer rounded" />
          <div className="h-4 w-20 shimmer rounded" />
        </div>
      </div>
    </div>
  );
}

export function PackageCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-card">
      <div className="h-52 shimmer" />
      <div className="p-4 space-y-3">
        <div className="h-4 w-32 shimmer rounded" />
        <div className="h-5 w-48 shimmer rounded" />
        <div className="h-3 w-full shimmer rounded" />
        <div className="h-3 w-5/6 shimmer rounded" />
        <div className="flex justify-between pt-2">
          <div className="h-7 w-20 shimmer rounded" />
          <div className="h-5 w-24 shimmer rounded" />
        </div>
      </div>
    </div>
  );
}
