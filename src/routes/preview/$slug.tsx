import type { ReactNode } from "react"
import { createFileRoute, Link } from "@tanstack/react-router"
import { ArrowLeft } from "lucide-react"

import { AuthCard } from "@/registry/blocks/auth-card"
import { DotPattern } from "@/registry/blocks/dot-pattern"
import { FeatureGrid } from "@/registry/blocks/feature-grid"
import { HeroSection } from "@/registry/blocks/hero-section"
import { KpiCards } from "@/registry/blocks/kpi-cards"
import { PricingGrid } from "@/registry/blocks/pricing-grid"
import { Button } from "@/registry/ui/button"

const PREVIEWS: Record<string, () => ReactNode> = {
  "kpi-cards": () => (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <KpiCards />
    </div>
  ),
  "hero-section": () => (
    <HeroSection
      title="One React foundation for"
      highlight="every stack you ship"
      description="Isolated preview of the framework-agnostic Screed-UI hero block."
    />
  ),
  "feature-grid": () => <FeatureGrid />,
  "pricing-grid": () => <PricingGrid />,
  "auth-card": () => (
    <div className="px-4 py-16">
      <AuthCard />
    </div>
  ),
  "dot-pattern": () => (
    <div className="relative flex h-80 items-center justify-center overflow-hidden border-y bg-background">
      <DotPattern size="md" opacity="high" fadeStyle="ellipse" />
      <p className="relative font-mono text-sm text-muted-foreground">
        DotPattern — pure CSS radial mask
      </p>
    </div>
  ),
}

export const Route = createFileRoute("/preview/$slug")({
  component: PreviewPage,
})

function PreviewPage() {
  const { slug } = Route.useParams()
  const render = PREVIEWS[slug]

  return (
    <div>
      <div className="border-b bg-card/50">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
          <Button variant="ghost" size="sm" asChild>
            <Link to="/blocks">
              <ArrowLeft className="size-3.5" />
              Back to catalog
            </Link>
          </Button>
          <span className="font-mono text-xs text-muted-foreground">
            /preview/{slug}
          </span>
        </div>
      </div>

      {render ? (
        render()
      ) : (
        <div className="mx-auto max-w-md px-4 py-20 text-center">
          <h1 className="text-xl font-semibold">Preview not found</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            No isolated preview is registered for <code>{slug}</code> yet.
          </p>
        </div>
      )}
    </div>
  )
}
