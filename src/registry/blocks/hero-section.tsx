import * as React from "react"
import { ArrowRight, Terminal } from "lucide-react"

import { cn } from "@/registry/lib/utils"
import { Badge } from "@/registry/ui/badge"
import { Button } from "@/registry/ui/button"
import { DotPattern } from "@/registry/blocks/dot-pattern"

export interface HeroAction {
  label: string
  href: string
}

export interface HeroSectionProps {
  badge?: string
  title?: string
  highlight?: string
  description?: string
  primaryAction?: HeroAction
  secondaryAction?: HeroAction
  commandSnippet?: string
  renderLink?: (props: {
    href: string
    className?: string
    children: React.ReactNode
  }) => React.ReactNode
  className?: string
}

export function HeroSection({
  badge = "Screed-UI v0.1 — Multi-Target Registry",
  title = "One React foundation for",
  highlight = "every stack you ship",
  description = "Lightweight, framework-agnostic UI blocks built on Tailwind CSS v4 and shadcn/ui. Ship the exact same interfaces across TanStack Start, Laravel Inertia, and Next.js.",
  primaryAction = { label: "Browse Blocks", href: "/blocks" },
  secondaryAction = { label: "Starter Guides", href: "/starters" },
  commandSnippet = "pnpm dlx shadcn@latest add @screed/kpi-cards",
  renderLink,
  className,
}: HeroSectionProps) {
  const renderAnchor = (
    action: HeroAction,
    content: React.ReactNode
  ): React.ReactNode => {
    if (renderLink) {
      return renderLink({ href: action.href, children: content })
    }
    return <a href={action.href}>{content}</a>
  }

  return (
    <section
      className={cn(
        "relative overflow-hidden border-b bg-background py-20 sm:py-28",
        className
      )}
    >
      <DotPattern size="md" opacity="medium" fadeStyle="ellipse" />

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        {badge && (
          <div className="mb-6 flex justify-center">
            <Badge
              variant="outline"
              className="gap-1.5 rounded-full border-border bg-card px-3.5 py-1 text-xs font-medium"
            >
              <span className="size-1.5 rounded-full bg-primary" />
              {badge}
            </Badge>
          </div>
        )}

        <h1 className="mx-auto max-w-4xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          {title}{" "}
          {highlight && <span className="text-primary">{highlight}</span>}
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {primaryAction && (
            <Button size="lg" asChild>
              {renderAnchor(
                primaryAction,
                <>
                  {primaryAction.label}
                  <ArrowRight className="size-4" />
                </>
              )}
            </Button>
          )}
          {secondaryAction && (
            <Button size="lg" variant="outline" asChild>
              {renderAnchor(secondaryAction, secondaryAction.label)}
            </Button>
          )}
        </div>

        {commandSnippet && (
          <div className="mx-auto mt-8 inline-flex max-w-full items-center gap-2 rounded-md border bg-card px-3.5 py-2 font-mono text-xs text-muted-foreground shadow-xs sm:text-sm">
            <Terminal className="size-3.5 shrink-0 text-primary" />
            <code className="truncate">{commandSnippet}</code>
          </div>
        )}
      </div>
    </section>
  )
}
