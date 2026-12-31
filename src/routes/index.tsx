import { useState } from "react"
import { createFileRoute, Link } from "@tanstack/react-router"
import {
  ArrowRight,
  Check,
  Copy,
  Github,
  LayoutDashboard,
  Layers,
  Lock,
  Palette,
  Terminal,
} from "lucide-react"

import { DesignSystemShowcase } from "@/components/site/design-system-showcase"
import { DotPattern } from "@/registry/blocks/dot-pattern"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/registry/ui/accordion"
import { Badge } from "@/registry/ui/badge"
import { Button } from "@/registry/ui/button"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/ui/card"
import registryManifest from "../../registry.json"

export const Route = createFileRoute("/")({
  component: CatalogHomePage,
})

const supportedStacks = [
  "TanStack Start",
  "Vite 8",
  "React 19",
  "Laravel",
  "Inertia",
  "Next.js",
  "Tailwind v4",
  "shadcn/ui",
]

const templates = [
  {
    slug: "dashboard-shell",
    title: "Dashboard Overview",
    badge: "Admin",
    description:
      "Collapsible sidebar, mobile drawer, KPI cards, interactive area chart, and searchable data table.",
    imageLight: "/dashboard-light.png",
    imageDark: "/dashboard-dark.png",
    install: "pnpm dlx shadcn@latest add @screed/dashboard-shell @screed/kpi-cards @screed/area-chart-card @screed/data-table",
  },
  {
    slug: "saas-landing",
    title: "SaaS Landing Page",
    badge: "Marketing",
    description:
      "Full 1-page marketing layout with navbar, hero, features, pricing, FAQ, CTA, contact, and footer.",
    imageLight: "/feature-1-light.png",
    imageDark: "/feature-1-dark.png",
    install: "pnpm dlx shadcn@latest add @screed/hero-section @screed/feature-grid @screed/pricing-grid @screed/faq-section @screed/site-footer",
  },
  {
    slug: "auth-card",
    title: "Auth Sign-In",
    badge: "Auth",
    description:
      "Framework-agnostic login screen wired via onSubmitValues for TanStack, Inertia, or Next.js.",
    imageLight: "/feature-2-light.png",
    imageDark: "/feature-2-dark.png",
    install: "pnpm dlx shadcn@latest add @screed/auth-card",
  },
]

const blockCount = registryManifest.items.filter(
  (i) => i.type === "registry:block"
).length
const uiCount = registryManifest.items.filter(
  (i) => i.type === "registry:ui" || i.type === "registry:lib"
).length

const categories = [
  {
    title: "Dashboard Blocks",
    count: "4 blocks",
    icon: LayoutDashboard,
    description: "Shell, KPI metric cards, Recharts area chart, and TanStack data table.",
    href: "/blocks",
  },
  {
    title: "Marketing Sections",
    count: "9 blocks",
    icon: Layers,
    description: "Hero, stats, features, pricing, testimonials, FAQ, CTA, contact, and footer.",
    href: "/blocks",
  },
  {
    title: "Auth & Forms",
    count: "2 blocks",
    icon: Lock,
    description: "Framework-agnostic sign-in card and contact form with clean callbacks.",
    href: "/blocks",
  },
  {
    title: "UI Primitives & Lib",
    count: `${uiCount} items`,
    icon: Palette,
    description: "Button, badge, card, input, table, textarea, separator, skeleton, and cn().",
    href: "/blocks",
  },
]

const faqs = [
  {
    id: "q1",
    question: "How do I install a block into TanStack Start or Laravel Inertia?",
    answer:
      "Add https://screed-ui.vercel.app/r/{name}.json under registries.@screed in components.json, then run pnpm dlx shadcn@latest add @screed/<name>.",
  },
  {
    id: "q2",
    question: "Does Screed-UI also support Next.js App Router?",
    answer:
      "Yes. Point registries.@screed-next to https://screed-ui.vercel.app/r/next/{name}.json. The build script automatically prepends \"use client\" to interactive files.",
  },
  {
    id: "q3",
    question: "Why keep the catalog on TanStack Start + Vite?",
    answer:
      "Fast cold starts and lower RAM/CPU usage during local development, while every registry item remains 100% pure React with zero router imports.",
  },
  {
    id: "q4",
    question: "What license applies to Screed-UI?",
    answer:
      "MIT License. All source code lives publicly at github.com/DiaztMF/screed-ui and installs as editable TSX files inside your own repository.",
  },
]

function CatalogHomePage() {
  const [copied, setCopied] = useState(false)
  const heroCmd = "pnpm dlx shadcn@latest add @screed/dashboard-shell"

  const copyCommand = async () => {
    try {
      await navigator.clipboard.writeText(heroCmd)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div>
      {/* Hero */}
      <section
        id="hero"
        className="relative overflow-hidden border-b border-dashed bg-background py-20 lg:py-24"
      >
        <DotPattern size="md" opacity="medium" fadeStyle="ellipse" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="mx-auto max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            1-Page Templates, Blocks &amp; Design System for{" "}
            <span className="text-primary">Every React Stack</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Clean, ready-to-drop UI layouts compiled from one pure React source
            for TanStack Start, Laravel Inertia, and Next.js.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="lg" asChild>
              <a href="#templates">
                Browse Templates
                <ArrowRight className="size-4" />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/blocks">Explore {registryManifest.items.length} Items</Link>
            </Button>
          </div>

          <div className="mx-auto mt-8 inline-flex max-w-full items-center gap-2 rounded-md border border-dashed bg-card px-3.5 py-2 font-mono text-xs text-muted-foreground sm:text-sm">
            <Terminal className="size-3.5 shrink-0 text-primary" />
            <code className="truncate">{heroCmd}</code>
            <button
              type="button"
              onClick={copyCommand}
              aria-label="Copy install command"
              className="ml-1 rounded p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {copied ? (
                <Check className="size-3.5 text-primary" />
              ) : (
                <Copy className="size-3.5" />
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Supported Stack Strip */}
      <section
        id="stacks"
        className="border-b border-dashed bg-muted/30 py-8"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-medium text-muted-foreground">
            {supportedStacks.map((stack) => (
              <span key={stack} className="font-mono text-xs tracking-wide uppercase">
                {stack}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Honest Metrics Strip */}
      <section id="stats" className="border-b border-dashed bg-background py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="rounded-lg border border-dashed bg-card p-6 text-center">
            <p className="font-mono text-3xl font-semibold tabular-nums">
              {registryManifest.items.length}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">Registry Items</p>
          </div>
          <div className="rounded-lg border border-dashed bg-card p-6 text-center">
            <p className="font-mono text-3xl font-semibold tabular-nums">
              {templates.length}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">1-Page Templates</p>
          </div>
          <div className="rounded-lg border border-dashed bg-card p-6 text-center">
            <p className="font-mono text-3xl font-semibold tabular-nums">3</p>
            <p className="mt-1 text-sm text-muted-foreground">Target Stacks</p>
          </div>
          <div className="rounded-lg border border-dashed bg-card p-6 text-center">
            <p className="font-mono text-3xl font-semibold tabular-nums">MIT</p>
            <p className="mt-1 text-sm text-muted-foreground">Open Source</p>
          </div>
        </div>
      </section>

      {/* 1-Page Templates */}
      <section
        id="templates"
        className="border-b border-dashed bg-muted/30 py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <Badge variant="outline" className="mb-4 font-mono">
                1-Page Templates
              </Badge>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Ready-to-ship full page layouts
              </h2>
              <p className="mt-3 text-base text-muted-foreground">
                Open any template in an isolated preview route, verify light and
                dark modes, and drop its blocks straight into your project.
              </p>
            </div>
            <Button variant="outline" asChild>
              <Link to="/starters">Starter Integration</Link>
            </Button>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {templates.map((tpl) => (
              <Card
                key={tpl.slug}
                className="flex flex-col overflow-hidden border bg-card pt-0 shadow-none"
              >
                <div className="aspect-[16/10] overflow-hidden border-b border-dashed bg-muted/40">
                  <img
                    src={tpl.imageLight}
                    alt={`${tpl.title} preview`}
                    className="block size-full object-cover object-top dark:hidden"
                  />
                  <img
                    src={tpl.imageDark}
                    alt={`${tpl.title} dark preview`}
                    className="hidden size-full object-cover object-top dark:block"
                  />
                </div>
                <CardHeader className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="text-lg">{tpl.title}</CardTitle>
                    <Badge variant="secondary" className="text-[11px]">
                      {tpl.badge}
                    </Badge>
                  </div>
                  <CardDescription className="leading-relaxed">
                    {tpl.description}
                  </CardDescription>
                </CardHeader>
                <CardFooter className="pt-0">
                  <Button variant="outline" className="w-full" asChild>
                    <Link to="/preview/$slug" params={{ slug: tpl.slug }}>
                      Open Live Preview
                      <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Block Categories */}
      <section
        id="blocks"
        className="border-b border-dashed bg-background py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <Badge variant="outline" className="mb-4 font-mono">
              Blocks ({blockCount})
            </Badge>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Composable sections without lock-in
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Every block passes an automated coupling check so it contains zero
              router-specific or server-only imports.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((cat) => {
              const Icon = cat.icon
              return (
                <Link key={cat.title} to={cat.href} className="group block">
                  <Card className="h-full border border-dashed bg-card shadow-none transition-colors group-hover:border-primary/60">
                    <CardHeader>
                      <div className="mb-2 flex items-center justify-between">
                        <span className="flex size-9 items-center justify-center rounded-md border bg-muted text-foreground">
                          <Icon className="size-4" />
                        </span>
                        <span className="font-mono text-xs text-muted-foreground">
                          {cat.count}
                        </span>
                      </div>
                      <CardTitle className="text-base">{cat.title}</CardTitle>
                      <CardDescription className="leading-relaxed">
                        {cat.description}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Live Design System */}
      <DesignSystemShowcase />

      {/* FAQ */}
      <section
        id="faq"
        className="border-b border-dashed bg-background py-20 lg:py-24"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <Badge variant="outline" className="mb-4 font-mono">
              FAQ
            </Badge>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Common questions
            </h2>
          </div>

          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((item) => (
              <AccordionItem
                key={item.id}
                value={item.id}
                className="rounded-lg border border-dashed bg-card px-5"
              >
                <AccordionTrigger className="cursor-pointer py-4 text-left text-sm font-medium hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="bg-muted/30 py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Start every new project from a level screed
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">
            Pull the exact blocks you need via shadcn CLI, or clone the public
            repository to customize tokens for your own brand.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="lg" asChild>
              <Link to="/blocks">
                Open Registry Catalog
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a
                href="https://github.com/DiaztMF/screed-ui"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="size-4" />
                View on GitHub
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
