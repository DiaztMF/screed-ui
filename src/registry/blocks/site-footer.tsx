import * as React from "react"
import { useState, type FormEvent } from "react"

import { cn } from "@/registry/lib/utils"
import { Button } from "@/registry/ui/button"
import { Input } from "@/registry/ui/input"
import { Separator } from "@/registry/ui/separator"

export interface FooterLinkGroup {
  title: string
  links: { label: string; href: string }[]
}

export interface SiteFooterProps {
  brandName?: string
  brandMark?: string
  description?: string
  groups?: FooterLinkGroup[]
  copyright?: string
  onSubscribe?: (email: string) => void
  renderLink?: (props: {
    href: string
    className?: string
    children: React.ReactNode
  }) => React.ReactNode
  className?: string
}

export const defaultFooterGroups: FooterLinkGroup[] = [
  {
    title: "Library",
    links: [
      { label: "UI Primitives", href: "/blocks" },
      { label: "Dashboard Blocks", href: "/blocks" },
      { label: "Starter Guides", href: "/starters" },
    ],
  },
  {
    title: "Targets",
    links: [
      { label: "TanStack Start", href: "/starters" },
      { label: "Laravel Inertia", href: "/starters" },
      { label: "Next.js App Router", href: "/starters" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "/starters" },
      { label: "Changelog", href: "/blocks" },
      { label: "MIT License", href: "/" },
    ],
  },
]

export function SiteFooter({
  brandName = "Screed-UI",
  brandMark = "S",
  description = "Lightweight pure-React component foundation targeting TanStack Start, Laravel Inertia, and Next.js.",
  groups = defaultFooterGroups,
  copyright = "© 2026 Diazt Muhammad Firmansyah. Released under MIT.",
  onSubscribe,
  renderLink,
  className,
}: SiteFooterProps) {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!email.trim()) return
    onSubscribe?.(email.trim())
    setSubscribed(true)
    setEmail("")
  }

  return (
    <footer className={cn("border-t bg-card", className)}>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <div className="flex items-center gap-2 font-semibold tracking-tight">
              <span className="flex size-6 items-center justify-center rounded-sm bg-primary font-mono text-xs text-primary-foreground">
                {brandMark}
              </span>
              <span>{brandName}</span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              {description}
            </p>
            <form
              onSubmit={handleSubscribe}
              className="flex max-w-xs items-center gap-2 pt-1"
            >
              <Input
                type="email"
                required
                placeholder="you@domain.com"
                aria-label="Newsletter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <Button type="submit" size="sm">
                Join
              </Button>
            </form>
            {subscribed && (
              <p role="status" className="text-xs text-primary">
                Subscribed locally. Connect onSubscribe to save emails.
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            {groups.map((group) => (
              <div key={group.title} className="space-y-3">
                <h3 className="text-xs font-semibold tracking-wider text-foreground uppercase">
                  {group.title}
                </h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {group.links.map((item) => {
                    const cls =
                      "transition-colors hover:text-foreground"
                    return (
                      <li key={item.label}>
                        {renderLink ? (
                          renderLink({
                            href: item.href,
                            className: cls,
                            children: item.label,
                          })
                        ) : (
                          <a href={item.href} className={cls}>
                            {item.label}
                          </a>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col items-center justify-between gap-2 text-xs text-muted-foreground sm:flex-row">
          <p>{copyright}</p>
          <p className="font-mono">Tailwind v4 · React 19 · shadcn registry</p>
        </div>
      </div>
    </footer>
  )
}
