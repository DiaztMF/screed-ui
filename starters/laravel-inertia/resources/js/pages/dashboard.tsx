import { Head, Link } from "@inertiajs/react"
import { BarChart3, LayoutDashboard, Settings, Users } from "lucide-react"

import { AreaChartCard, type AreaChartPoint } from "@/components/blocks/area-chart-card"
import { DashboardShell, type DashboardNavItem } from "@/components/blocks/dashboard-shell"
import {
  DataTable,
  defaultMemberColumns,
  type MemberRecord,
} from "@/components/blocks/data-table"
import { KpiCards, type KpiCardItem } from "@/components/blocks/kpi-cards"

interface DashboardProps {
  kpis?: KpiCardItem[]
  traffic?: AreaChartPoint[]
  members: MemberRecord[]
}

const navItems: DashboardNavItem[] = [
  { id: "overview", label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { id: "analytics", label: "Analytics", href: "/analytics", icon: BarChart3 },
  { id: "users", label: "Users", href: "/users", icon: Users },
  { id: "settings", label: "Settings", href: "/settings", icon: Settings },
]

export default function Dashboard({ kpis, traffic, members }: DashboardProps) {
  return (
    <>
      <Head title="Dashboard" />
      <DashboardShell
        brandName="My Laravel App"
        pageTitle="Overview"
        navItems={navItems}
        activeId="overview"
        className="min-h-screen rounded-none border-0"
        renderLink={({ href, className, onClick, children }) => (
          <Link href={href} className={className} onClick={onClick}>
            {children}
          </Link>
        )}
      >
        <div className="space-y-6">
          <KpiCards items={kpis} />
          <AreaChartCard data={traffic} />
          <DataTable data={members} columns={defaultMemberColumns} />
        </div>
      </DashboardShell>
    </>
  )
}
