import { createFileRoute } from "@tanstack/react-router"

import { Badge } from "@/registry/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/ui/card"

export const Route = createFileRoute("/starters/")({
  component: StartersPage,
})

const guides = [
  {
    id: "tanstack-start",
    title: "TanStack Start (Default)",
    badge: "@screed",
    description:
      "Fast Vite dev server with file-based routing and zero RSC overhead.",
    config: `{
  "rsc": false,
  "registries": {
    "@screed": "https://screed-ui.vercel.app/r/{name}.json"
  }
}`,
    install: "pnpm dlx shadcn@latest add @screed/hero-section @screed/kpi-cards",
    usage: `import { Link } from "@tanstack/react-router"
import { HeroSection } from "@/components/blocks/hero-section"

<HeroSection
  renderLink={({ href, children }) => <Link to={href}>{children}</Link>}
/>`,
  },
  {
    id: "laravel-inertia",
    title: "Laravel + Inertia + React",
    badge: "@screed",
    description:
      "Works identically with the core registry — wire forms with useForm and links with Inertia <Link>.",
    config: `{
  "rsc": false,
  "registries": {
    "@screed": "https://screed-ui.vercel.app/r/{name}.json"
  }
}`,
    install: "pnpm dlx shadcn@latest add @screed/auth-card @screed/kpi-cards",
    usage: `import { router } from "@inertiajs/react"
import { AuthCard } from "@/components/blocks/auth-card"

<AuthCard onSubmitValues={(v) => router.post("/login", v)} />`,
  },
  {
    id: "nextjs-app-router",
    title: "Next.js App Router",
    badge: "@screed-next",
    description:
      "Same source components with 'use client' automatically prepended to interactive files.",
    config: `{
  "rsc": true,
  "registries": {
    "@screed-next": "https://screed-ui.vercel.app/r/next/{name}.json"
  }
}`,
    install: "pnpm dlx shadcn@latest add @screed-next/pricing-grid @screed-next/auth-card",
    usage: `import Link from "next/link"
import { HeroSection } from "@/components/blocks/hero-section"

<HeroSection
  renderLink={({ href, children }) => <Link href={href}>{children}</Link>}
/>`,
  },
]

function StartersPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight">
          Framework Integration
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Screed-UI compiles one pure React source into standard shadcn registry
          JSONs so every project consumes the same blocks idiomatically.
        </p>
      </div>

      <div className="space-y-6">
        {guides.map((guide) => (
          <Card key={guide.id} className="border bg-card">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>{guide.title}</CardTitle>
                <Badge variant="outline" className="font-mono">
                  {guide.badge}
                </Badge>
              </div>
              <CardDescription>{guide.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="mb-1.5 text-xs font-medium text-muted-foreground">
                  components.json
                </p>
                <pre className="overflow-x-auto rounded-md border bg-background p-3 font-mono text-xs">
                  <code>{guide.config}</code>
                </pre>
              </div>
              <div>
                <p className="mb-1.5 text-xs font-medium text-muted-foreground">
                  Install
                </p>
                <pre className="overflow-x-auto rounded-md border bg-background p-3 font-mono text-xs">
                  <code>{guide.install}</code>
                </pre>
              </div>
              <div>
                <p className="mb-1.5 text-xs font-medium text-muted-foreground">
                  Usage
                </p>
                <pre className="overflow-x-auto rounded-md border bg-background p-3 font-mono text-xs">
                  <code>{guide.usage}</code>
                </pre>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
