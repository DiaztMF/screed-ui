import { createFileRoute, Link } from "@tanstack/react-router"
import { BarChart3, LayoutDashboard, Settings, Users } from "lucide-react"

import { AreaChartCard } from "@/components/blocks/area-chart-card"
import { DashboardShell, type DashboardNavItem } from "@/components/blocks/dashboard-shell"
import {
  DataTable,
  defaultMemberColumns,
  defaultMembers,
} from "@/components/blocks/data-table"
import { KpiCards } from "@/components/blocks/kpi-cards"

const navItems: DashboardNavItem[] = [
  { id: "overview", label: "Overview", href: "/", icon: LayoutDashboard },
  { id: "analytics", label: "Analytics", href: "/analytics", icon: BarChart3 },
  { id: "users", label: "Users", href: "/users", icon: Users },
  { id: "settings", label: "Settings", href: "/settings", icon: Settings },
]

export const Route = createFileRoute("/")({
  component: DashboardPage,
})

function DashboardPage() {
  return (
    <DashboardShell
      brandName="My App"
      pageTitle="Overview"
      navItems={navItems}
      activeId="overview"
      className="min-h-screen rounded-none border-0"
      renderLink={({ href, className, onClick, children }) => (
        <Link to={href} className={className} onClick={onClick}>
          {children}
        </Link>
      )}
    >
      <div className="space-y-6">
        <KpiCards />
        <AreaChartCard />
        <DataTable data={defaultMembers} columns={defaultMemberColumns} />
      </div>
    </DashboardShell>
  )
}
