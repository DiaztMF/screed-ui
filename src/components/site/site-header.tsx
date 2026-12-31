import { useState } from "react"
import { Link } from "@tanstack/react-router"
import { Github, Menu, Moon, Sun, X } from "lucide-react"

import { ScreedLogo } from "@/components/landing-page/screed-logo"
import { Button } from "@/registry/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/registry/ui/sheet"

function toggleTheme() {
  const next = !document.documentElement.classList.contains("dark")
  document.documentElement.classList.toggle("dark", next)
  try {
    window.localStorage.setItem("screed-theme", next ? "dark" : "light")
  } catch {
    // ignore storage errors
  }
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-dashed bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-2.5 font-semibold tracking-tight text-foreground"
        >
          <ScreedLogo size={26} />
          <span>Screed-UI</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          <a
            href="/#templates"
            className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            Templates
          </a>
          <Link
            to="/blocks"
            className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            activeProps={{ className: "bg-muted font-medium text-foreground" }}
          >
            Blocks
          </Link>
          <a
            href="/#design-system"
            className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            Design System
          </a>
          <Link
            to="/starters"
            className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            activeProps={{ className: "bg-muted font-medium text-foreground" }}
          >
            Starters
          </Link>
        </nav>

        <div className="hidden items-center gap-1.5 md:flex">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
          >
            <Sun className="hidden size-4 dark:block" />
            <Moon className="block size-4 dark:hidden" />
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <a
              href="https://github.com/DiaztMF/screed-ui"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Screed-UI on GitHub"
            >
              <Github className="size-4" />
            </a>
          </Button>
          <Button size="sm" asChild>
            <Link to="/blocks">Browse Catalog</Link>
          </Button>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" aria-label="Open menu">
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-72 p-0 [&>button]:hidden">
            <SheetHeader className="border-b border-dashed p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ScreedLogo size={22} />
                  <SheetTitle className="text-base font-semibold">
                    Screed-UI
                  </SheetTitle>
                </div>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={toggleTheme}
                    aria-label="Toggle color theme"
                  >
                    <Sun className="hidden size-4 dark:block" />
                    <Moon className="block size-4 dark:hidden" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setOpen(false)}
                    aria-label="Close menu"
                  >
                    <X className="size-4" />
                  </Button>
                </div>
              </div>
            </SheetHeader>
            <nav className="flex flex-col gap-1 p-4">
              <a
                href="/#templates"
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 text-sm text-foreground hover:bg-muted"
              >
                Templates
              </a>
              <Link
                to="/blocks"
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 text-sm text-foreground hover:bg-muted"
              >
                Blocks
              </Link>
              <a
                href="/#design-system"
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 text-sm text-foreground hover:bg-muted"
              >
                Design System
              </a>
              <Link
                to="/starters"
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 text-sm text-foreground hover:bg-muted"
              >
                Starters
              </Link>
              <a
                href="https://github.com/DiaztMF/screed-ui"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                GitHub
              </a>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
