import { Badge } from "@/registry/ui/badge"
import { Button } from "@/registry/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/ui/card"
import { Input } from "@/registry/ui/input"

const colorTokens = [
  { name: "--background", swatch: "bg-background border" },
  { name: "--card", swatch: "bg-card border" },
  { name: "--primary", swatch: "bg-primary" },
  { name: "--secondary", swatch: "bg-secondary border" },
  { name: "--muted", swatch: "bg-muted border" },
  { name: "--destructive", swatch: "bg-destructive" },
  { name: "--border", swatch: "bg-border" },
  { name: "--ring", swatch: "bg-ring" },
]

const chartTokens = [
  { name: "--chart-1", swatch: "bg-[var(--chart-1)]" },
  { name: "--chart-2", swatch: "bg-[var(--chart-2)]" },
  { name: "--chart-3", swatch: "bg-[var(--chart-3)]" },
  { name: "--chart-4", swatch: "bg-[var(--chart-4)]" },
  { name: "--chart-5", swatch: "bg-[var(--chart-5)]" },
]

const radii = [
  { label: "sm", value: "rounded-sm", note: "4px" },
  { label: "md", value: "rounded-md", note: "6px" },
  { label: "lg", value: "rounded-lg", note: "8px" },
  { label: "xl", value: "rounded-xl", note: "12px" },
]

export function DesignSystemShowcase() {
  return (
    <section
      id="design-system"
      className="border-b border-dashed bg-muted/30 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <Badge variant="outline" className="mb-4 font-mono">
            Design System
          </Badge>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Tokens, typography &amp; core primitives
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Every template and block pulls from one Tailwind v4 CSS variable
            sheet. Flip the theme toggle in the header to verify light and dark
            surfaces live.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Colors */}
          <Card className="border bg-card shadow-none">
            <CardHeader>
              <CardTitle className="text-base">Surface &amp; Semantic Colors</CardTitle>
              <CardDescription>
                Defined in <code className="font-mono">src/styles/app.css</code>
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {colorTokens.map((token) => (
                  <div key={token.name} className="space-y-1.5">
                    <div className={`h-11 w-full rounded-md ${token.swatch}`} />
                    <p className="truncate font-mono text-[11px] text-muted-foreground">
                      {token.name}
                    </p>
                  </div>
                ))}
              </div>
              <div className="space-y-2 border-t border-dashed pt-4">
                <p className="text-xs font-medium text-muted-foreground">
                  Chart Series
                </p>
                <div className="grid grid-cols-5 gap-2">
                  {chartTokens.map((token) => (
                    <div key={token.name} className="space-y-1">
                      <div className={`h-7 w-full rounded-sm ${token.swatch}`} />
                      <p className="truncate font-mono text-[10px] text-muted-foreground">
                        {token.name}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Typography & Radius */}
          <Card className="border bg-card shadow-none">
            <CardHeader>
              <CardTitle className="text-base">Typography &amp; Radius</CardTitle>
              <CardDescription>
                Geist sans for UI copy, Geist Mono tabular numerals for metrics
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="space-y-2.5 border-b border-dashed pb-5">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-2xl font-semibold tracking-tight">
                    Display / Heading
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">
                    semibold · -0.025em
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-sm text-muted-foreground">
                    Body copy designed for fast scannability across dashboards.
                  </span>
                  <span className="shrink-0 font-mono text-xs text-muted-foreground">
                    14px
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono text-xl font-semibold tabular-nums">
                    Rp 48.200.000 · +14.2%
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">
                    tabular-nums
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-3">
                {radii.map((r) => (
                  <div key={r.label} className="space-y-1.5 text-center">
                    <div
                      className={`mx-auto h-10 w-full border border-dashed bg-muted/60 ${r.value}`}
                    />
                    <p className="font-mono text-[11px] text-foreground">
                      {r.label}{" "}
                      <span className="text-muted-foreground">{r.note}</span>
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Interactive Controls Matrix */}
          <Card className="border bg-card shadow-none lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-base">Buttons, Badges &amp; Inputs</CardTitle>
              <CardDescription>
                Default variant matrix inherited by every 1-page template and block
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                <Button>Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="destructive">Destructive</Button>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge>Default</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="outline">Outline</Badge>
                <Badge variant="destructive">Alert</Badge>
              </div>
              <div className="w-full md:w-64">
                <Input placeholder="Filter items..." aria-label="Sample input" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
