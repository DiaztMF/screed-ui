import { createFileRoute, Link } from "@tanstack/react-router"
import { ArrowRight } from "lucide-react"

import { HeroSection } from "@/registry/blocks/hero-section"
import { FeatureGrid } from "@/registry/blocks/feature-grid"
import { KpiCards } from "@/registry/blocks/kpi-cards"
import { Button } from "@/registry/ui/button"

export const Route = createFileRoute("/")({
  component: HomePage,
})

function HomePage() {
  return (
    <div>
      <HeroSection
        renderLink={({ href, children }) => (
          <Link to={href as "/blocks" | "/starters"}>{children}</Link>
        )}
      />

      <section className="border-b py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">
                Live block preview
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Migrated pure React KPI cards with monospace tabular metrics.
              </p>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link to="/preview/$slug" params={{ slug: "kpi-cards" }}>
                Open isolated preview
                <ArrowRight className="size-3.5" />
              </Link>
            </Button>
          </div>
          <KpiCards />
        </div>
      </section>

      <FeatureGrid />
    </div>
  )
}
