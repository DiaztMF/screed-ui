import { useState } from "react"
import {
  ChevronDown,
  Github,
  LayoutDashboard,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react"

import { Button } from "@/registry/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/registry/ui/collapsible"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/registry/ui/navigation-menu"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/registry/ui/sheet"
import { MegaMenu } from "./mega-menu"
import { ScreedLogo } from "./screed-logo"

const navigationItems = [
  { name: "Home", href: "#hero" },
  { name: "Features", href: "#features" },
  { name: "Solutions", href: "#features", hasMegaMenu: true },
  { name: "Team", href: "#team" },
  { name: "Pricing", href: "#pricing" },
  { name: "FAQ", href: "#faq" },
  { name: "Contact", href: "#contact" },
]

const solutionsItems = [
  { title: "Browse Products" },
  { name: "Registry Blocks", href: "/blocks" },
  { name: "Starter Kits", href: "/starters" },
  { name: "Admin Dashboards", href: "/preview/dashboard-shell" },
  { name: "Landing Pages", href: "#hero" },
  { title: "Categories" },
  { name: "KPI Cards", href: "/preview/kpi-cards" },
  { name: "Area Chart", href: "/preview/area-chart-card" },
  { name: "Data Table", href: "/preview/data-table" },
  { name: "Authentication", href: "/preview/auth-card" },
  { title: "Resources" },
  { name: "Integration Guides", href: "/starters" },
  { name: "Component Showcase", href: "/blocks" },
  { name: "GitHub Repository", href: "https://github.com/DiaztMF/screed-ui" },
  { name: "Design System", href: "#about" },
]

const smoothScrollTo = (targetId: string) => {
  if (targetId.startsWith("#")) {
    const element = document.querySelector(targetId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }
}

function toggleTheme() {
  const next = !document.documentElement.classList.contains("dark")
  document.documentElement.classList.toggle("dark", next)
  try {
    window.localStorage.setItem("screed-theme", next ? "dark" : "light")
  } catch {
    // ignore storage errors
  }
}

export function LandingNavbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [solutionsOpen, setSolutionsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-2">
          <a href="#hero" className="flex cursor-pointer items-center space-x-2">
            <ScreedLogo size={32} />
            <span className="font-bold">Screed-UI</span>
          </a>
        </div>

        <NavigationMenu className="hidden xl:flex">
          <NavigationMenuList>
            {navigationItems.map((item) => (
              <NavigationMenuItem key={item.name}>
                {item.hasMegaMenu ? (
                  <>
                    <NavigationMenuTrigger className="cursor-pointer bg-transparent px-4 py-2 text-sm font-medium transition-colors hover:bg-transparent hover:text-primary focus:bg-transparent focus:text-primary data-[active]:bg-transparent data-[state=open]:bg-transparent">
                      {item.name}
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <MegaMenu />
                    </NavigationMenuContent>
                  </>
                ) : (
                  <NavigationMenuLink
                    href={item.href}
                    className="group inline-flex h-10 w-max cursor-pointer items-center justify-center px-4 py-2 text-sm font-medium transition-colors hover:text-primary focus:text-primary focus:outline-none"
                    onClick={(e) => {
                      if (item.href.startsWith("#")) {
                        e.preventDefault()
                        smoothScrollTo(item.href)
                      }
                    }}
                  >
                    {item.name}
                  </NavigationMenuLink>
                )}
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="hidden items-center space-x-2 xl:flex">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="cursor-pointer"
          >
            <Sun className="hidden h-5 w-5 dark:block" />
            <Moon className="block h-5 w-5 dark:hidden" />
          </Button>
          <Button variant="ghost" size="icon" asChild className="cursor-pointer">
            <a
              href="https://github.com/DiaztMF/screed-ui"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Repository"
            >
              <Github className="h-5 w-5" />
            </a>
          </Button>
          <Button variant="outline" asChild className="cursor-pointer">
            <a href="/preview/dashboard-shell">
              <LayoutDashboard className="mr-2 h-4 w-4" />
              Dashboard
            </a>
          </Button>
          <Button variant="ghost" asChild className="cursor-pointer">
            <a href="/preview/auth-card">Sign In</a>
          </Button>
          <Button asChild className="cursor-pointer">
            <a href="/blocks">Get Started</a>
          </Button>
        </div>

        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="xl:hidden">
            <Button variant="ghost" size="icon" className="cursor-pointer">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="flex w-full flex-col gap-0 overflow-hidden p-0 sm:w-[400px] [&>button]:hidden"
          >
            <div className="flex h-full flex-col">
              <SheetHeader className="space-y-0 border-b p-4 pb-2">
                <div className="flex items-center gap-2">
                  <div className="rounded-lg bg-primary/10 p-1.5">
                    <ScreedLogo size={20} />
                  </div>
                  <SheetTitle className="text-lg font-semibold">
                    Screed-UI
                  </SheetTitle>
                  <div className="ml-auto flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={toggleTheme}
                      aria-label="Toggle color theme"
                      className="h-8 w-8 cursor-pointer"
                    >
                      <Moon className="block h-4 w-4 dark:hidden" />
                      <Sun className="hidden h-4 w-4 dark:block" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      asChild
                      className="h-8 w-8 cursor-pointer"
                    >
                      <a
                        href="https://github.com/DiaztMF/screed-ui"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub Repository"
                      >
                        <Github className="h-4 w-4" />
                      </a>
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setIsOpen(false)}
                      className="h-8 w-8 cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </SheetHeader>

              <div className="flex-1 overflow-y-auto">
                <nav className="space-y-1 p-6">
                  {navigationItems.map((item) => (
                    <div key={item.name}>
                      {item.hasMegaMenu ? (
                        <Collapsible
                          open={solutionsOpen}
                          onOpenChange={setSolutionsOpen}
                        >
                          <CollapsibleTrigger className="flex w-full cursor-pointer items-center justify-between rounded-lg px-4 py-3 text-base font-medium transition-colors hover:bg-accent hover:text-accent-foreground">
                            {item.name}
                            <ChevronDown
                              className={`h-4 w-4 transition-transform ${solutionsOpen ? "rotate-180" : ""}`}
                            />
                          </CollapsibleTrigger>
                          <CollapsibleContent className="space-y-1 pl-4">
                            {solutionsItems.map((solution, index) =>
                              solution.title ? (
                                <div
                                  key={`title-${index}`}
                                  className="mt-5 px-4 py-2 text-xs font-semibold tracking-wider text-muted-foreground/50 uppercase"
                                >
                                  {solution.title}
                                </div>
                              ) : (
                                <a
                                  key={solution.name}
                                  href={solution.href}
                                  className="flex cursor-pointer items-center rounded-lg px-4 py-2 text-sm transition-colors hover:bg-accent hover:text-accent-foreground"
                                  onClick={(e) => {
                                    setIsOpen(false)
                                    if (solution.href?.startsWith("#")) {
                                      e.preventDefault()
                                      setTimeout(
                                        () => smoothScrollTo(solution.href),
                                        100
                                      )
                                    }
                                  }}
                                >
                                  {solution.name}
                                </a>
                              )
                            )}
                          </CollapsibleContent>
                        </Collapsible>
                      ) : (
                        <a
                          href={item.href}
                          className="flex cursor-pointer items-center rounded-lg px-4 py-3 text-base font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
                          onClick={(e) => {
                            setIsOpen(false)
                            if (item.href.startsWith("#")) {
                              e.preventDefault()
                              setTimeout(() => smoothScrollTo(item.href), 100)
                            }
                          }}
                        >
                          {item.name}
                        </a>
                      )}
                    </div>
                  ))}
                </nav>
              </div>

              <div className="space-y-4 border-t p-6">
                <div className="space-y-3">
                  <Button
                    variant="outline"
                    size="lg"
                    asChild
                    className="w-full cursor-pointer"
                  >
                    <a href="/preview/dashboard-shell">
                      <LayoutDashboard className="mr-2 size-4" />
                      Dashboard
                    </a>
                  </Button>

                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      variant="outline"
                      size="lg"
                      asChild
                      className="cursor-pointer"
                    >
                      <a href="/preview/auth-card">Sign In</a>
                    </Button>
                    <Button asChild size="lg" className="cursor-pointer">
                      <a href="/blocks">Get Started</a>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
