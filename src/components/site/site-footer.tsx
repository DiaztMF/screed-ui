import { Link } from "@tanstack/react-router"
import { Github } from "lucide-react"

import { ScreedLogo } from "@/components/landing-page/screed-logo"

export function SiteFooter() {
  return (
    <footer className="border-t border-dashed bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3 lg:col-span-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-semibold tracking-tight"
            >
              <ScreedLogo size={24} />
              <span>Screed-UI</span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Ready-made 1-page templates, reusable blocks, and design tokens
              built once in React for TanStack Start, Laravel Inertia, and
              Next.js.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-foreground uppercase">
              Catalog
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="/#templates" className="hover:text-foreground">
                  1-Page Templates
                </a>
              </li>
              <li>
                <Link to="/blocks" className="hover:text-foreground">
                  Registry Blocks
                </Link>
              </li>
              <li>
                <a href="/#design-system" className="hover:text-foreground">
                  Design System
                </a>
              </li>
              <li>
                <Link to="/starters" className="hover:text-foreground">
                  Starter Guides
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-foreground uppercase">
              Links
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a
                  href="https://github.com/DiaztMF/screed-ui"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-foreground"
                >
                  <Github className="size-3.5" />
                  GitHub Repository
                </a>
              </li>
              <li>
                <a
                  href="/r/registry.json"
                  className="font-mono text-xs hover:text-foreground"
                >
                  /r/registry.json
                </a>
              </li>
              <li>
                <a
                  href="/r/next/registry.json"
                  className="font-mono text-xs hover:text-foreground"
                >
                  /r/next/registry.json
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-dashed pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Diazt Muhammad Firmansyah · MIT License</p>
          <p className="font-mono">1 source → @screed &amp; @screed-next</p>
        </div>
      </div>
    </footer>
  )
}
