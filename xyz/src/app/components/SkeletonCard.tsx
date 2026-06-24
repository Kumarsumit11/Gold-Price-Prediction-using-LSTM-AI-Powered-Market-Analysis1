export function SkeletonCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`rounded animate-pulse ${className}`}
      style={{ background: "#111113", border: "1px solid rgba(212,175,55,0.08)" }}
    >
      <div className="p-5 space-y-3">
        <div className="h-3 rounded w-1/3" style={{ background: "#1a1a1d" }} />
        <div className="h-8 rounded w-2/3" style={{ background: "#1e1e22" }} />
        <div className="h-3 rounded w-1/2" style={{ background: "#1a1a1d" }} />
      </div>
    </div>
  );
}

export function SkeletonChart() {
  return (
    <div
      className="rounded animate-pulse"
      style={{ background: "#111113", border: "1px solid rgba(212,175,55,0.08)" }}
    >
      <div className="p-5">
        <div className="h-3 rounded w-1/4 mb-4" style={{ background: "#1a1a1d" }} />
        <div className="h-64 rounded" style={{ background: "#1a1a1d" }} />
      </div>
    </div>
  );
}
