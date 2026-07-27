export default function SkeletonLoader({ className = 'h-12 w-full', count = 1 }) {
  return (
    <div className="space-y-3 w-full">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={`glass animate-pulse rounded-2xl bg-white/[0.05] ${className}`}
        />
      ))}
    </div>
  );
}
