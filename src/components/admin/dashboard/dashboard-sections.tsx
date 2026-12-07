import type { ReactNode } from "react";

import {
  Activity,
  AlertTriangle,
  Clock3,
  Package,
  ShoppingBag,
  TrendingUp,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

// ========================================
// Shared Dashboard Panel
// ========================================

interface DashboardPanelProps {
  title: string;
  description: string;
  icon: LucideIcon;
  children: ReactNode;
}

function DashboardPanel({
  title,
  description,
  icon: Icon,
  children,
}: DashboardPanelProps) {
  return (
    <section className="h-full rounded-card border border-border bg-surface p-5 shadow-card sm:p-6">
      {/* Panel Header */}
      <div className="flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-control bg-brand-soft text-brand">
          <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
        </div>

        <div className="min-w-0">
          <h2 className="text-section-title font-semibold">{title}</h2>

          <p className="mt-1 text-caption text-foreground-muted">
            {description}
          </p>
        </div>
      </div>

      {/* Panel Content */}
      <div className="mt-5">{children}</div>
    </section>
  );
}

// ========================================
// Shared Empty State
// ========================================

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

function EmptyState({ icon: Icon, title, description }: EmptyStateProps) {
  return (
    <div
      className="flex min-h-44 flex-col items-center justify-center rounded-control bg-surface-secondary px-5 py-8 text-center"
      role="status"
    >
      <div className="mb-3 flex size-12 items-center justify-center rounded-full bg-surface text-foreground-muted">
        <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
      </div>

      <h3 className="text-sm font-semibold text-foreground">{title}</h3>

      <p className="mt-2 max-w-xs text-caption leading-5 text-foreground-muted">
        {description}
      </p>
    </div>
  );
}

// ========================================
// 1. Recent Orders
// ========================================

export function RecentOrders() {
  return (
    <DashboardPanel
      title="Recent Orders"
      description="Latest customer orders"
      icon={ShoppingBag}
    >
      <EmptyState
        icon={ShoppingBag}
        title="No orders yet"
        description="New customer orders will appear here when customers start purchasing from your marketplace."
      />
    </DashboardPanel>
  );
}

// ========================================
// 2. Top Selling Products
// ========================================

export function TopSellingProducts() {
  return (
    <DashboardPanel
      title="Top Selling Products"
      description="Best performing products"
      icon={TrendingUp}
    >
      <EmptyState
        icon={Package}
        title="No sales data available"
        description="Your top selling products will appear here once real order and sales data becomes available."
      />
    </DashboardPanel>
  );
}

// ========================================
// 3. Low Stock Products
// ========================================

export function LowStockProducts() {
  return (
    <DashboardPanel
      title="Low Stock Products"
      description="Inventory requiring attention"
      icon={AlertTriangle}
    >
      <EmptyState
        icon={Package}
        title="No inventory alerts"
        description="Products requiring stock replenishment will appear here when inventory tracking is connected."
      />
    </DashboardPanel>
  );
}

// ========================================
// 4. Recent Activity
// ========================================

export function RecentActivity() {
  return (
    <DashboardPanel
      title="Recent Activity"
      description="Latest marketplace activities"
      icon={Activity}
    >
      <EmptyState
        icon={Clock3}
        title="No recent activity"
        description="Recent orders, product updates, vendor activities and administrative events will appear here."
      />
    </DashboardPanel>
  );
}
