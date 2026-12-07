import type { LucideIcon } from "lucide-react";

interface MetricCardProps {
  label: string;
  value: string;
  description: string;
  icon: LucideIcon;
}

export function MetricCard({
  label,
  value,
  description,
  icon: Icon,
}: MetricCardProps) {
  return (
    <article className="rounded-card border border-border bg-surface p-card shadow-card">
      {/* Card Header */}
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-medium text-foreground-muted">{label}</h2>

        <div className="flex size-10 items-center justify-center rounded-control bg-brand-soft text-brand">
          <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
        </div>
      </div>

      {/* Metric Value */}
      <p className="mt-5 text-3xl font-bold tracking-tight text-foreground">
        {value}
      </p>

      {/* Description */}
      <p className="mt-2 text-caption text-foreground-muted">{description}</p>
    </article>
  );
}
