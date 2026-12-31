import * as React from "react"
import { ArrowRight } from "lucide-react"

import { cn } from "@/registry/lib/utils"
import { Button } from "@/registry/ui/button"

export interface CtaAction {
  label: string
  href: string
}

export interface CtaSectionProps {
  title?: string
  description?: string
  primaryAction?: CtaAction
  secondaryAction?: CtaAction
  renderLink?: (props: {
    href: string
    children: React.ReactNode
  }) => React.ReactNode
  className?: string
}

export function CtaSection({
  title = "Start your next project from a clean screed",
  description = "Pick the blocks you need, install them as editable source files, and ship faster on hardware-friendly tooling.",
  primaryAction = { label: "Explore Blocks", href: "/blocks" },
  secondaryAction = { label: "Integration Guides", href: "/starters" },
  renderLink,
  className,
}: CtaSectionProps) {
  const link = (action: CtaAction, children: React.ReactNode) =>
    renderLink ? (
      renderLink({ href: action.href, children })
    ) : (
      <a href={action.href}>{children}</a>
    )

  return (
    <section className={cn("py-16 sm:py-20", className)}>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border bg-card px-6 py-12 text-center sm:px-12 sm:py-16">
          <h2 className="mx-auto max-w-2xl text-2xl font-semibold tracking-tight sm:text-3xl">
            {title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {primaryAction && (
              <Button size="lg" asChild>
                {link(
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
                {link(secondaryAction, secondaryAction.label)}
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
