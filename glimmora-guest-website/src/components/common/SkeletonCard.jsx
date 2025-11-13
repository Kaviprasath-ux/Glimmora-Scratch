export default function SkeletonCard() {
  return (
    <div className="glass-card rounded-2xl overflow-hidden">
      {/* Image Skeleton */}
      <div className="h-64 skeleton" />

      {/* Content Skeleton */}
      <div className="p-6 space-y-4">
        {/* Title */}
        <div className="h-8 w-3/4 skeleton rounded" />

        {/* Info Row */}
        <div className="flex space-x-4">
          <div className="h-4 w-20 skeleton rounded" />
          <div className="h-4 w-20 skeleton rounded" />
        </div>

        {/* Features */}
        <div className="flex space-x-2">
          <div className="h-6 w-24 skeleton rounded" />
          <div className="h-6 w-28 skeleton rounded" />
          <div className="h-6 w-20 skeleton rounded" />
        </div>

        {/* Price Row */}
        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          <div className="space-y-2">
            <div className="h-4 w-16 skeleton rounded" />
            <div className="h-8 w-28 skeleton rounded" />
          </div>
          <div className="h-10 w-24 skeleton rounded-full" />
        </div>
      </div>
    </div>
  );
}
