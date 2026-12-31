import { useState } from "react"
import { createFileRoute, Link } from "@tanstack/react-router"
import { Check, Copy, ExternalLink } from "lucide-react"

import { cn } from "@/registry/lib/utils"
import { Badge } from "@/registry/ui/badge"
import { Button } from "@/registry/ui/button"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/ui/card"
import registryManifest from "../../../registry.json"

type Target = "screed" | "next"

const PREVIEWABLE = new Set([
  "kpi-cards",
  "hero-section",
  "feature-grid",
  "pricing-grid",
  "auth-card",
  "dot-pattern",
  "stats-section",
  "testimonials-section",
  "faq-section",
  "cta-section",
  "contact-section",
  "site-footer",
  "dashboard-shell",
  "area-chart-card",
  "data-table",
])

export const Route = createFileRoute("/blocks/")({
  component: BlocksCatalogPage,
})

function BlocksCatalogPage() {
  const [target, setTarget] = useState<Target>("screed")
  const [category, setCategory] = useState<"all" | "block" | "ui">("all")
  const [copiedName, setCopiedName] = useState<string | null>(null)

  const items = registryManifest.items.filter((item) => {
    if (category === "block") return item.type === "registry:block"
    if (category === "ui")
      return item.type === "registry:ui" || item.type === "registry:lib"
    return true
  })

  const getCommand = (name: string) =>
    target === "screed"
      ? `pnpm dlx shadcn@latest add @screed/${name}`
      : `pnpm dlx shadcn@latest add @screed-next/${name}`

  const handleCopy = async (name: string) => {
    try {
      await navigator.clipboard.writeText(getCommand(name))
      setCopiedName(name)
      window.setTimeout(() => setCopiedName(null), 1500)
    } catch {
      setCopiedName(null)
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 border-b border-dashed pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">
            Registry Catalog
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            {registryManifest.items.length} items compiled from one pure React
            source. Switch target below to copy the exact CLI command for your
            stack.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Category filter"
            className="inline-flex rounded-md border bg-card p-1"
          >
            {(["all", "block", "ui"] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  "rounded-sm px-2.5 py-1 text-xs font-medium capitalize transition-colors",
                  category === cat
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {cat === "ui" ? "UI / Lib" : cat}
              </button>
            ))}
          </div>

          <div
            role="group"
            aria-label="Target framework"
            className="inline-flex rounded-md border bg-card p-1"
          >
            <button
              type="button"
              onClick={() => setTarget("screed")}
              className={cn(
                "rounded-sm px-2.5 py-1 text-xs font-medium transition-colors",
                target === "screed"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              TanStack / Laravel
            </button>
            <button
              type="button"
              onClick={() => setTarget("next")}
              className={cn(
                "rounded-sm px-2.5 py-1 text-xs font-medium transition-colors",
                target === "next"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Next.js
            </button>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {items.map((item) => {
          const cmd = getCommand(item.name)
          const isCopied = copiedName === item.name
          const isPreviewable = PREVIEWABLE.has(item.name)

          return (
            <Card key={item.name} className="flex flex-col border bg-card">
              <CardHeader className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="font-mono text-base">
                    {item.name}
                  </CardTitle>
                  <Badge variant="outline" className="text-[11px]">
                    {item.type.replace("registry:", "")}
                  </Badge>
                </div>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>

              <CardFooter className="flex-col items-stretch gap-3">
                <div className="flex items-center justify-between gap-2 rounded-md border bg-background px-3 py-2">
                  <code className="truncate font-mono text-xs text-muted-foreground">
                    {cmd}
                  </code>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-7 shrink-0"
                    onClick={() => handleCopy(item.name)}
                    aria-label={`Copy install command for ${item.name}`}
                  >
                    {isCopied ? (
                      <Check className="size-3.5 text-primary" />
                    ) : (
                      <Copy className="size-3.5" />
                    )}
                  </Button>
                </div>

                {isPreviewable && (
                  <Button variant="outline" size="sm" asChild>
                    <Link to="/preview/$slug" params={{ slug: item.name }}>
                      Preview isolated
                      <ExternalLink className="size-3.5" />
                    </Link>
                  </Button>
                )}
              </CardFooter>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
