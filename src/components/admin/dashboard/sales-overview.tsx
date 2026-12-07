import { ChartLine } from "lucide-react";

export function SalesOverview() {
  return (
    <section aria-labelledby="sales-overview-title" className="mt-8">
      {/* Section Header */}
      <div className="mb-4">
        <h2
          id="sales-overview-title"
          className="text-section-title font-semibold"
        >
          Sales Overview
        </h2>

        <p className="mt-1 text-caption text-foreground-muted">
          Monitor your marketplace sales performance
        </p>
      </div>

      {/* Chart Container */}
      <div className="rounded-card border border-border bg-surface p-5 shadow-card sm:p-6">
        <div className="flex min-h-64 flex-col items-center justify-center text-center">
          {/* Icon */}
          <div className="mb-4 flex size-14 items-center justify-center rounded-xl bg-brand-soft text-brand">
            <ChartLine size={26} strokeWidth={1.7} />
          </div>

          {/* Empty State */}
          <h3 className="text-base font-semibold text-foreground">
            No sales data available
          </h3>

          <p className="mt-2 max-w-md text-sm leading-6 text-foreground-muted">
            Sales analytics and performance trends will appear here once your
            marketplace starts generating real sales data.
          </p>
        </div>
      </div>
    </section>
  );
}
