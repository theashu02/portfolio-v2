export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading page content"
      className="pt-36 pb-28 md:pt-48 md:pb-40"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div className="h-5 w-36 rounded-[4px] border border-border bg-surface" />
            <div className="mt-4 h-10 w-64 rounded-[4px] border border-border bg-surface" />
          </div>

          <div className="space-y-6 lg:col-span-8">
            <div className="h-24 w-full rounded-[4px] border border-border bg-surface" />
            <div className="h-24 w-full rounded-[4px] border border-border bg-surface" />
            <div className="h-24 w-full rounded-[4px] border border-border bg-surface" />
          </div>
        </div>
      </div>
    </div>
  );
}
