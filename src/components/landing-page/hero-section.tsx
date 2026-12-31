import { ArrowRight, Play, Star } from "lucide-react"

import { DotPattern } from "@/registry/blocks/dot-pattern"
import { Badge } from "@/registry/ui/badge"
import { Button } from "@/registry/ui/button"

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-to-b from-background to-background/80 pt-16 pb-16 sm:pt-20"
    >
      <div className="absolute inset-0">
        <DotPattern className="opacity-100" size="md" fadeStyle="ellipse" />
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-8 flex justify-center">
            <Badge variant="outline" className="border-foreground px-4 py-2">
              <Star className="mr-2 h-3 w-3 fill-current" />
              New: Multi-Target Registry for TanStack, Laravel &amp; Next.js
              <ArrowRight className="ml-2 h-3 w-3" />
            </Badge>
          </div>

          <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Build Better
            <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              {" "}
              Web Applications{" "}
            </span>
            with Ready-Made Components
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            Accelerate your development with Screed-UI&apos;s curated collection
            of blocks, templates, landing pages, and admin dashboards built with
            React, Tailwind CSS v4, and shadcn/ui.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button size="lg" className="cursor-pointer text-base" asChild>
              <a href="/blocks">
                Browse Blocks
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="cursor-pointer text-base"
              asChild
            >
              <a href="/preview/dashboard-shell">
                <Play className="mr-2 h-4 w-4" />
                Live Dashboard
              </a>
            </Button>
          </div>
        </div>

        <div className="mx-auto mt-20 max-w-6xl">
          <div className="group relative">
            <div className="absolute top-2 left-1/2 mx-auto h-24 w-[90%] -translate-x-1/2 transform rounded-full bg-primary/50 blur-3xl lg:-top-8 lg:h-80" />

            <div className="relative rounded-xl border bg-card shadow-2xl">
              <img
                src="/dashboard-light.png"
                alt="Screed-UI Dashboard Preview - Light Mode"
                className="block w-full rounded-xl object-cover dark:hidden"
              />

              <img
                src="/dashboard-dark.png"
                alt="Screed-UI Dashboard Preview - Dark Mode"
                className="hidden w-full rounded-xl object-cover dark:block"
              />

              <div className="absolute bottom-0 left-0 h-32 w-full rounded-b-xl bg-gradient-to-b from-background/0 via-background/70 to-background md:h-40 lg:h-48" />

              <div className="absolute inset-0 flex items-center justify-center">
                <Button
                  size="lg"
                  className="h-16 w-16 cursor-pointer rounded-full p-0 transition-transform hover:scale-105"
                  asChild
                >
                  <a href="/preview/dashboard-shell" aria-label="Open live dashboard preview">
                    <Play className="h-6 w-6 fill-current" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
