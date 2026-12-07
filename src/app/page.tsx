import { ThemeToggle } from "@/components/theme-toggle";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background px-page py-page text-foreground">
      <div className="mx-auto max-w-4xl space-y-section">
        <header className="flex items-center justify-between gap-4">
          <div>
            <p className="text-caption font-semibold uppercase tracking-wider text-foreground-muted">
              Kenakata Design Foundation
            </p>

            <h1 className="mt-2 text-page-title font-bold">Theme Preview</h1>
          </div>

          <ThemeToggle />
        </header>

        <section className="rounded-card border border-border bg-surface p-card shadow-card">
          <h2 className="text-section-title font-semibold">
            Design Tokens Are Working
          </h2>

          <p className="mt-2 text-body text-foreground-muted">
            Kenakata uses a consistent design system with emerald branding and
            light and dark themes.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <span className="rounded-control bg-brand px-4 py-2 text-sm font-medium text-brand-foreground">
              Emerald Primary
            </span>

            <span className="rounded-control border border-border bg-surface-secondary px-4 py-2 text-sm font-medium">
              Secondary Surface
            </span>
          </div>
        </section>
      </div>
    </main>
  );
}
