import * as React from "react"
import { Layers, PackageCheck, Timer, Users } from "lucide-react"

import { cn } from "@/registry/lib/utils"
import { Card, CardContent } from "@/registry/ui/card"
import { DotPattern } from "@/registry/blocks/dot-pattern"

export interface StatItem {
  id: string
  icon: React.ComponentType<{ className?: string }>
  value: string
  label: string
  description: string
}

export interface StatsSectionProps {
  items?: StatItem[]
  className?: string
}

export const defaultStats: StatItem[] = [
  {
    id: "blocks",
    icon: Layers,
    value: "24",
    label: "Registry Items",
    description: "Primitives & composed blocks",
  },
  {
    id: "targets",
    icon: PackageCheck,
    value: "3",
    label: "Target Stacks",
    description: "TanStack, Laravel & Next.js",
  },
  {
    id: "cold-start",
    icon: Timer,
    value: "1.8s",
    label: "Dev Cold Start",
    description: "Vite-first authoring loop",
  },
  {
    id: "teams",
    icon: Users,
    value: "0",
    label: "Router Lock-In",
    description: "Pure React source components",
  },
]

export function StatsSection({
  items = defaultStats,
  className,
}: StatsSectionProps) {
  return (
    <section className={cn("relative overflow-hidden border-y py-14 sm:py-16", className)}>
      <DotPattern size="md" opacity="low" fadeStyle="circle" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {items.map((stat) => {
            const Icon = stat.icon
            return (
              <Card key={stat.id} className="border bg-card/90 py-0 text-center">
                <CardContent className="p-6">
                  <div className="mb-3 flex justify-center">
                    <div className="flex size-10 items-center justify-center rounded-md border bg-secondary text-foreground">
                      <Icon className="size-4" />
                    </div>
                  </div>
                  <p className="font-mono text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm font-medium text-foreground">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {stat.description}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
