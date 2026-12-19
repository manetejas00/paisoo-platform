export default function Loading() {
  return (
    <div className="container-shell flex min-h-[70vh] flex-col justify-center py-24" aria-busy="true" aria-label="Loading page">
      <div className="h-3 w-28 animate-pulse bg-[var(--border)]" />
      <div className="mt-6 h-10 w-full max-w-xl animate-pulse bg-[var(--border)]" />
      <div className="mt-3 h-10 w-3/4 max-w-lg animate-pulse bg-[var(--border)]" />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-40 animate-pulse border border-[var(--border)] bg-[var(--card)]" />
        ))}
      </div>
      <p className="mt-10 text-sm text-[var(--muted)]">Loading Paisoo…</p>
    </div>
  );
}
