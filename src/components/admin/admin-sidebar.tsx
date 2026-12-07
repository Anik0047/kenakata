import Link from "next/link";
import {
  LayoutDashboard,
  Package,
  Tags,
  ShoppingBag,
  Store,
  Users,
  Settings,
  type LucideIcon,
} from "lucide-react";

interface NavigationItem {
  label: string;
  icon: LucideIcon;
  href?: string;
  active?: boolean;
}

interface NavigationGroup {
  label: string;
  items: NavigationItem[];
}

const navigationGroups: NavigationGroup[] = [
  {
    label: "Workspace",
    items: [
      {
        label: "Dashboard",
        icon: LayoutDashboard,
        href: "/admin",
        active: true,
      },
    ],
  },
  {
    label: "Catalog",
    items: [
      { label: "Products", icon: Package },
      { label: "Categories", icon: Tags },
    ],
  },
  {
    label: "Sales",
    items: [{ label: "Orders", icon: ShoppingBag }],
  },
  {
    label: "Marketplace",
    items: [
      { label: "Vendors", icon: Store },
      { label: "Customers", icon: Users },
    ],
  },
  {
    label: "System",
    items: [{ label: "Settings", icon: Settings }],
  },
];

function SidebarItem({ item }: { item: NavigationItem }) {
  const Icon = item.icon;

  const className = [
    "flex min-h-10 items-center gap-3 rounded-control px-3 text-sm font-medium transition-colors",
    item.active
      ? "bg-brand-soft text-brand"
      : item.href
        ? "text-foreground-muted hover:bg-surface-secondary hover:text-foreground"
        : "cursor-not-allowed text-foreground-muted opacity-50",
  ].join(" ");

  const content = (
    <>
      <Icon size={18} strokeWidth={1.8} />
      <span>{item.label}</span>

      {item.active && (
        <span className="ml-auto size-1.5 rounded-full bg-brand" />
      )}
    </>
  );

  if (item.href) {
    return (
      <Link
        href={item.href}
        aria-current={item.active ? "page" : undefined}
        className={className}
      >
        {content}
      </Link>
    );
  }

  return (
    <div aria-disabled="true" title="Coming soon" className={className}>
      {content}
    </div>
  );
}

export function AdminSidebar() {
  return (
    <aside className="border-b border-border bg-surface lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:border-b-0 lg:border-r">
      {/* Brand */}
      <div className="flex h-16 shrink-0 items-center gap-3 px-5">
        <div className="flex size-9 items-center justify-center rounded-control bg-brand text-lg font-bold text-brand-foreground">
          K
        </div>

        <div>
          <p className="font-bold tracking-tight text-foreground">Kenakata</p>
          <p className="text-caption text-foreground-muted">Admin Workspace</p>
        </div>
      </div>

      {/* Navigation */}
      <nav
        aria-label="Admin navigation"
        className="flex gap-2 overflow-x-auto px-3 pb-3 lg:block lg:flex-1 lg:space-y-6 lg:overflow-y-auto lg:px-4 lg:py-5"
      >
        {navigationGroups.map((group) => (
          <div key={group.label} className="shrink-0 space-y-1 lg:space-y-2">
            <p className="hidden px-3 text-caption font-semibold uppercase tracking-wider text-foreground-muted lg:block">
              {group.label}
            </p>

            {group.items.map((item) => (
              <SidebarItem key={item.label} item={item} />
            ))}
          </div>
        ))}
      </nav>

      {/* Sidebar Footer */}
      <div className="hidden border-t border-border p-4 lg:block">
        <p className="text-xs font-medium text-foreground-muted">
          Kenakata Marketplace
        </p>
        <p className="mt-1 text-caption text-foreground-muted">
          Admin Foundation
        </p>
      </div>
    </aside>
  );
}
