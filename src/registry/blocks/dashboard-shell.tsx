import * as React from "react"
import { useState } from "react"
import {
  BarChart3,
  LayoutDashboard,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Users,
  X,
} from "lucide-react"

import { cn } from "@/registry/lib/utils"
import { Button } from "@/registry/ui/button"

export interface DashboardNavItem {
  id: string
  label: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  badge?: string
}

export interface DashboardShellProps {
  brandName?: string
  brandMark?: string
  pageTitle?: string
  navItems?: DashboardNavItem[]
  activeId?: string
  onNavigate?: (id: string) => void
  renderLink?: (props: {
    href: string
    className?: string
    onClick?: () => void
    children: React.ReactNode
  }) => React.ReactNode
  headerActions?: React.ReactNode
  children: React.ReactNode
  className?: string
}

export const defaultDashboardNav: DashboardNavItem[] = [
  { id: "overview", label: "Overview", href: "#overview", icon: LayoutDashboard },
  { id: "analytics", label: "Analytics", href: "#analytics", icon: BarChart3 },
  { id: "users", label: "Users", href: "#users", icon: Users, badge: "12" },
  { id: "settings", label: "Settings", href: "#settings", icon: Settings },
]

export function DashboardShell({
  brandName = "Screed Ops",
  brandMark = "S",
  pageTitle = "Overview",
  navItems = defaultDashboardNav,
  activeId = "overview",
  onNavigate,
  renderLink,
  headerActions,
  children,
  className,
}: DashboardShellProps) {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const renderNavContent = (isCompact: boolean, closeOnClick = false) => (
    <nav aria-label="Dashboard navigation" className="flex-1 space-y-1 p-3">
      {navItems.map((item) => {
        const Icon = item.icon
        const isActive = item.id === activeId
        const itemClass = cn(
          "flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-sm transition-colors",
          isActive
            ? "bg-secondary font-medium text-foreground"
            : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
          isCompact && "justify-center px-2"
        )
        const content = (
          <>
            <Icon className="size-4 shrink-0" />
            {!isCompact && (
              <>
                <span className="flex-1 truncate">{item.label}</span>
                {item.badge && (
                  <span className="rounded-sm border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                    {item.badge}
                  </span>
                )}
              </>
            )}
          </>
        )

        const handleClick = () => {
          onNavigate?.(item.id)
          if (closeOnClick) setMobileOpen(false)
        }

        if (renderLink) {
          return (
            <React.Fragment key={item.id}>
              {renderLink({
                href: item.href,
                className: itemClass,
                onClick: handleClick,
                children: content,
              })}
            </React.Fragment>
          )
        }

        return (
          <a
            key={item.id}
            href={item.href}
            className={itemClass}
            onClick={(e) => {
              if (onNavigate) e.preventDefault()
              handleClick()
            }}
            title={isCompact ? item.label : undefined}
          >
            {content}
          </a>
        )
      })}
    </nav>
  )

  return (
    <div
      className={cn(
        "relative flex min-h-[540px] w-full overflow-hidden rounded-xl border bg-background",
        className
      )}
    >
      {/* Desktop sidebar */}
      <aside
        className={cn(
          "hidden shrink-0 flex-col border-r bg-card transition-[width] duration-200 lg:flex",
          collapsed ? "w-16" : "w-60"
        )}
      >
        <div
          className={cn(
            "flex h-14 items-center border-b px-4",
            collapsed ? "justify-center px-2" : "gap-2"
          )}
        >
          <span className="flex size-6 shrink-0 items-center justify-center rounded-sm bg-primary font-mono text-xs text-primary-foreground">
            {brandMark}
          </span>
          {!collapsed && (
            <span className="truncate text-sm font-semibold tracking-tight">
              {brandName}
            </span>
          )}
        </div>
        {renderNavContent(collapsed)}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-foreground/20 backdrop-blur-[1px]"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 flex w-64 flex-col border-r bg-card shadow-lg">
            <div className="flex h-14 items-center justify-between border-b px-4">
              <div className="flex items-center gap-2">
                <span className="flex size-6 items-center justify-center rounded-sm bg-primary font-mono text-xs text-primary-foreground">
                  {brandMark}
                </span>
                <span className="text-sm font-semibold tracking-tight">
                  {brandName}
                </span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Close navigation"
                onClick={() => setMobileOpen(false)}
              >
                <X className="size-4" />
              </Button>
            </div>
            {renderNavContent(false, true)}
          </aside>
        </div>
      )}

      {/* Main area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center justify-between gap-2 border-b bg-card px-4">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              aria-label="Open navigation"
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="size-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="hidden lg:inline-flex"
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              onClick={() => setCollapsed((c) => !c)}
            >
              {collapsed ? (
                <PanelLeftOpen className="size-4" />
              ) : (
                <PanelLeftClose className="size-4" />
              )}
            </Button>
            <h1 className="text-sm font-semibold tracking-tight">{pageTitle}</h1>
          </div>

          {headerActions && (
            <div className="flex items-center gap-2">{headerActions}</div>
          )}
        </header>

        <div className="min-w-0 flex-1 p-4 sm:p-6">{children}</div>
      </div>
    </div>
  )
}
