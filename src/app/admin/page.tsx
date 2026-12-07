import { Banknote, Package, ShoppingCart, Store } from "lucide-react";

import { MetricCard } from "@/components/admin/dashboard/metric-card";

import { SalesOverview } from "@/components/admin/dashboard/sales-overview";

import {
  RecentOrders,
  TopSellingProducts,
  LowStockProducts,
  RecentActivity,
} from "@/components/admin/dashboard/dashboard-sections";

// ========================================
// Dashboard Metrics
// ========================================

const metrics = [
  {
    label: "Total Sales",
    value: "—",
    description: "Awaiting real sales data",
    icon: Banknote,
  },
  {
    label: "Total Orders",
    value: "—",
    description: "Awaiting real order data",
    icon: ShoppingCart,
  },
  {
    label: "Total Products",
    value: "—",
    description: "Awaiting real product data",
    icon: Package,
  },
  {
    label: "Total Vendors",
    value: "—",
    description: "Awaiting real vendor data",
    icon: Store,
  },
];

// ========================================
// Dashboard Page
// ========================================

export default function AdminDashboardPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Page Heading */}
      <header className="mb-8">
        <p className="text-caption font-semibold uppercase tracking-wider text-brand">
          Overview
        </p>

        <h1 className="mt-2 text-page-title font-bold tracking-tight">
          Dashboard
        </h1>

        <p className="mt-2 text-body text-foreground-muted">
          Monitor your marketplace performance and activities.
        </p>
      </header>

      {/* ==================================
          1. Marketplace Metrics
      ================================== */}

      <section aria-label="Marketplace summary">
        <div className="mb-4">
          <h2 className="text-section-title font-semibold">
            Marketplace Overview
          </h2>

          <p className="mt-1 text-caption text-foreground-muted">
            Key marketplace metrics
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric) => (
            <MetricCard key={metric.label} {...metric} />
          ))}
        </div>
      </section>

      {/* ==================================
          2. Sales Overview
      ================================== */}

      <SalesOverview />

      {/* ==================================
          3. Marketplace Operations
      ================================== */}

      <section
        aria-label="Marketplace operations"
        className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-3"
      >
        {/* Recent Orders - 2 Columns */}
        <div className="xl:col-span-2">
          <RecentOrders />
        </div>

        {/* Top Selling Products */}
        <TopSellingProducts />

        {/* Low Stock Products */}
        <LowStockProducts />

        {/* Recent Activity - 2 Columns */}
        <div className="xl:col-span-2">
          <RecentActivity />
        </div>
      </section>
    </main>
  );
}
