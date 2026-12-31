import * as React from "react"
import { Cpu, Layers, Palette, ShieldCheck, Terminal, Zap } from "lucide-react"

import { cn } from "@/registry/lib/utils"
import { Card, CardDescription, CardHeader, CardTitle } from "@/registry/ui/card"

export interface FeatureItem {
  id: string
  icon: React.ComponentType<{ className?: string }>
  title: string
  description: string
}

export interface FeatureGridProps {
  heading?: string
  subheading?: string
  features?: FeatureItem[]
  className?: string
}

export const defaultFeatures: FeatureItem[] = [
  {
    id: "hardware-friendly",
    icon: Cpu,
    title: "Hardware-Friendly Dev",
    description:
      "Powered by Vite and TanStack Start for instant cold starts and low memory usage during daily development.",
  },
  {
    id: "single-source",
    icon: Layers,
    title: "One Source, Three Targets",
    description:
      "Author components once in pure React and emit ready-to-install registries for TanStack Start, Laravel Inertia, and Next.js.",
  },
  {
    id: "token-driven",
    icon: Palette,
    title: "Semantic Design Tokens",
    description:
      "Tailwind v4 CSS variables power light and dark modes consistently without hardcoded hex colors inside components.",
  },
  {
    id: "strict-guard",
    icon: ShieldCheck,
    title: "Coupling Guardrail",
    description:
      "Registry builds fail fast if any component imports router-specific packages or server-only directives.",
  },
  {
    id: "cli-native",
    icon: Terminal,
    title: "Standard shadcn CLI",
    description:
      "Drop blocks straight into any repository as editable source files with zero opaque runtime lock-in.",
  },
  {
    id: "fast-preview",
    icon: Zap,
    title: "Isolated Preview Routes",
    description:
      "Every registry item renders on its own /preview/<slug> route for focused visual and console QA checks.",
  },
]

export function FeatureGrid({
  heading = "Engineered as your starter layer",
  subheading = "Every pattern stays clean, flat, and adaptable across projects.",
  features = defaultFeatures,
  className,
}: FeatureGridProps) {
  return (
    <section className={cn("py-16 sm:py-20", className)}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {heading}
          </h2>
          <p className="mt-2 text-muted-foreground">{subheading}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <Card
                key={feature.id}
                className="border bg-card transition-colors hover:border-foreground/20"
              >
                <CardHeader className="gap-3">
                  <div className="flex size-9 items-center justify-center rounded-md border bg-secondary text-foreground">
                    <Icon className="size-4" />
                  </div>
                  <CardTitle className="text-base">{feature.title}</CardTitle>
                  <CardDescription className="leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
