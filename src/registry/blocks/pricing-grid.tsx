import { useState } from "react"
import { Check } from "lucide-react"

import { cn } from "@/registry/lib/utils"
import { Badge } from "@/registry/ui/badge"
import { Button } from "@/registry/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/ui/card"

export interface PricingTier {
  id: string
  name: string
  description: string
  monthlyPrice: number
  annualPrice: number
  highlighted?: boolean
  badge?: string
  features: string[]
  ctaLabel: string
  ctaHref?: string
}

export interface PricingGridProps {
  currencySymbol?: string
  tiers?: PricingTier[]
  onSelectTier?: (tierId: string, cycle: "monthly" | "annual") => void
  className?: string
}

export const defaultPricingTiers: PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    description: "Essential tools for solo builders shipping internal apps.",
    monthlyPrice: 0,
    annualPrice: 0,
    features: [
      "Up to 3 active projects",
      "Shared component registry",
      "Light & dark theme tokens",
      "Standard email support",
    ],
    ctaLabel: "Start Free",
  },
  {
    id: "team",
    name: "Team",
    description: "Designed for small product teams shipping across stacks.",
    monthlyPrice: 29,
    annualPrice: 24,
    highlighted: true,
    badge: "Recommended",
    features: [
      "Unlimited projects & seats",
      "TanStack, Laravel & Next.js outputs",
      "Visual QA preview routes",
      "Priority issue triage",
    ],
    ctaLabel: "Choose Team",
  },
  {
    id: "enterprise",
    name: "Studio",
    description: "Custom governance, audits, and multi-brand theming.",
    monthlyPrice: 89,
    annualPrice: 72,
    features: [
      "Custom private registry mirror",
      "Multi-brand token presets",
      "Dedicated onboarding",
      "SLA support window",
    ],
    ctaLabel: "Contact Sales",
  },
]

export function PricingGrid({
  currencySymbol = "$",
  tiers = defaultPricingTiers,
  onSelectTier,
  className,
}: PricingGridProps) {
  const [cycle, setCycle] = useState<"monthly" | "annual">("annual")

  return (
    <section className={cn("py-16 sm:py-20", className)}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Simple, predictable plans
            </h2>
            <p className="mt-2 text-muted-foreground">
              Switch billing cadence anytime without migrating code.
            </p>
          </div>

          <div
            role="group"
            aria-label="Billing cycle"
            className="inline-flex rounded-md border bg-card p-1"
          >
            <button
              type="button"
              onClick={() => setCycle("monthly")}
              className={cn(
                "rounded-sm px-3 py-1.5 text-xs font-medium transition-colors",
                cycle === "monthly"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setCycle("annual")}
              className={cn(
                "rounded-sm px-3 py-1.5 text-xs font-medium transition-colors",
                cycle === "annual"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Annual (-17%)
            </button>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {tiers.map((tier) => {
            const price =
              cycle === "annual" ? tier.annualPrice : tier.monthlyPrice
            return (
              <Card
                key={tier.id}
                className={cn(
                  "flex flex-col border bg-card",
                  tier.highlighted && "border-primary ring-1 ring-primary/20"
                )}
              >
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="text-lg">{tier.name}</CardTitle>
                    {tier.badge && <Badge>{tier.badge}</Badge>}
                  </div>
                  <CardDescription>{tier.description}</CardDescription>
                  <div className="pt-3 font-mono text-3xl font-semibold tabular-nums">
                    {currencySymbol}
                    {price}
                    <span className="ml-1 font-sans text-sm font-normal text-muted-foreground">
                      /mo
                    </span>
                  </div>
                </CardHeader>

                <CardContent className="flex-1">
                  <ul className="space-y-2.5 text-sm">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter>
                  <Button
                    className="w-full"
                    variant={tier.highlighted ? "default" : "outline"}
                    onClick={() => onSelectTier?.(tier.id, cycle)}
                  >
                    {tier.ctaLabel}
                  </Button>
                </CardFooter>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
