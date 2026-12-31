import type { ReactNode } from "react"
import { createFileRoute, Link } from "@tanstack/react-router"
import { ArrowLeft } from "lucide-react"

import { AboutSection } from "@/components/landing-page/about-section"
import { BlogSection } from "@/components/landing-page/blog-section"
import { ContactSection as TemplateContactSection } from "@/components/landing-page/contact-section"
import { CTASection as TemplateCtaSection } from "@/components/landing-page/cta-section"
import { FaqSection as TemplateFaqSection } from "@/components/landing-page/faq-section"
import { FeaturesSection } from "@/components/landing-page/features-section"
import { LandingFooter } from "@/components/landing-page/footer"
import { HeroSection as TemplateHeroSection } from "@/components/landing-page/hero-section"
import { LogoCarousel } from "@/components/landing-page/logo-carousel"
import { LandingNavbar } from "@/components/landing-page/navbar"
import { PricingSection } from "@/components/landing-page/pricing-section"
import { StatsSection as TemplateStatsSection } from "@/components/landing-page/stats-section"
import { TeamSection } from "@/components/landing-page/team-section"
import { TestimonialsSection as TemplateTestimonialsSection } from "@/components/landing-page/testimonials-section"
import { AreaChartCard } from "@/registry/blocks/area-chart-card"
import { AuthCard } from "@/registry/blocks/auth-card"
import { ContactSection } from "@/registry/blocks/contact-section"
import { CtaSection } from "@/registry/blocks/cta-section"
import { DashboardShell } from "@/registry/blocks/dashboard-shell"
import {
  DataTable,
  defaultMemberColumns,
  defaultMembers,
} from "@/registry/blocks/data-table"
import { DotPattern } from "@/registry/blocks/dot-pattern"
import { FaqSection } from "@/registry/blocks/faq-section"
import { FeatureGrid } from "@/registry/blocks/feature-grid"
import { HeroSection } from "@/registry/blocks/hero-section"
import { KpiCards } from "@/registry/blocks/kpi-cards"
import { PricingGrid } from "@/registry/blocks/pricing-grid"
import { SiteFooter } from "@/registry/blocks/site-footer"
import { StatsSection } from "@/registry/blocks/stats-section"
import { TestimonialsSection } from "@/registry/blocks/testimonials-section"
import { Button } from "@/registry/ui/button"

const PREVIEWS: Record<string, () => ReactNode> = {
  "saas-landing": () => (
    <div className="min-h-screen bg-background">
      <div className="border-b border-dashed bg-muted/40 px-4 py-2 text-center text-xs text-muted-foreground">
        1-Page Template Preview: <span className="font-mono">saas-landing</span> ·{" "}
        <Link to="/" className="font-medium text-foreground underline underline-offset-4">
          Back to Screed-UI
        </Link>
      </div>
      <LandingNavbar />
      <main>
        <TemplateHeroSection />
        <LogoCarousel />
        <TemplateStatsSection />
        <AboutSection />
        <FeaturesSection />
        <TeamSection />
        <PricingSection />
        <TemplateTestimonialsSection />
        <BlogSection />
        <TemplateFaqSection />
        <TemplateCtaSection />
        <TemplateContactSection />
      </main>
      <LandingFooter />
    </div>
  ),
  "kpi-cards": () => (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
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
    <div className="relative flex h-80 items-center justify-center overflow-hidden border-y border-dashed bg-background">
      <DotPattern size="md" opacity="high" fadeStyle="ellipse" />
      <p className="relative font-mono text-sm text-muted-foreground">
        DotPattern — pure CSS radial mask
      </p>
    </div>
  ),
  "stats-section": () => <StatsSection />,
  "testimonials-section": () => <TestimonialsSection />,
  "faq-section": () => <FaqSection />,
  "cta-section": () => <CtaSection />,
  "contact-section": () => <ContactSection />,
  "site-footer": () => (
    <div className="py-12">
      <SiteFooter />
    </div>
  ),
  "area-chart-card": () => (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <AreaChartCard />
    </div>
  ),
  "data-table": () => (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <DataTable data={defaultMembers} columns={defaultMemberColumns} />
    </div>
  ),
  "dashboard-shell": () => (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <DashboardShell>
        <div className="space-y-6">
          <KpiCards />
          <AreaChartCard />
          <DataTable data={defaultMembers} columns={defaultMemberColumns} />
        </div>
      </DashboardShell>
    </div>
  ),
}

export const Route = createFileRoute("/preview/$slug")({
  component: PreviewPage,
})

function PreviewPage() {
  const { slug } = Route.useParams()
  const render = PREVIEWS[slug]

  if (slug === "saas-landing" && render) {
    return <>{render()}</>
  }

  return (
    <div>
      <div className="border-b border-dashed bg-muted/30">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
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
