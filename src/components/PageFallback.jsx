export function PageFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 space-y-6 animate-pulse">
      <div className="h-7 w-44 rounded-full bg-[#F2E4CE]" />
      <div className="h-12 w-2/3 max-w-xl rounded-2xl bg-[#F2E4CE]" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
        {['sk-1', 'sk-2', 'sk-3', 'sk-4'].map((itemId) => (
          <div
            key={itemId}
            className="h-64 rounded-3xl border border-[#EFE2CE] bg-white p-6 space-y-4"
          >
            <div className="h-5 w-20 rounded-full bg-[#F2E4CE]" />
            <div className="h-7 w-3/4 rounded-lg bg-[#F9F2E7]" />
            <div className="h-4 w-full rounded bg-[#F9F2E7]" />
            <div className="h-4 w-4/5 rounded bg-[#F9F2E7]" />
          </div>
        ))}
      </div>
    </div>
  );
}
