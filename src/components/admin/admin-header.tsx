import { ThemeToggle } from "@/components/theme-toggle";

export function AdminHeader() {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-border bg-surface px-4 sm:px-6 lg:px-8">
      <div>
        <p className="text-caption font-medium uppercase tracking-wider text-foreground-muted">
          Kenakata Administration
        </p>

        <p className="text-sm font-semibold text-foreground">Workspace</p>
      </div>

      <ThemeToggle />
    </header>
  );
}
