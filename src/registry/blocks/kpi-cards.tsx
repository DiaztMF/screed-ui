import { TrendingDown, TrendingUp } from "lucide-react"

import { cn } from "@/registry/lib/utils"
import { Badge } from "@/registry/ui/badge"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/ui/card"

export interface KpiCardItem {
  id: string
  label: string
  value: string
  delta: string
  trend: "up" | "down"
  headline: string
  caption: string
}

export interface KpiCardsProps {
  items?: KpiCardItem[]
  className?: string
}

export const defaultKpiItems: KpiCardItem[] = [
  {
    id: "revenue",
    label: "Monthly Revenue",
    value: "Rp 48.200.000",
    delta: "+14.2%",
    trend: "up",
    headline: "Steady growth this quarter",
    caption: "Settled invoices over the last 30 days",
  },
  {
    id: "customers",
    label: "Active Workspaces",
    value: "1,284",
    delta: "+8.6%",
    trend: "up",
    headline: "Retention above target",
    caption: "Teams with at least 1 weekly session",
  },
  {
    id: "tickets",
    label: "Open Issues",
    value: "27",
    delta: "-18.0%",
    trend: "down",
    headline: "Backlog shrinking steadily",
    caption: "Across support and engineering queues",
  },
  {
    id: "latency",
    label: "Median Build Time",
    value: "1.8s",
    delta: "-31.5%",
    trend: "down",
    headline: "Faster local iteration",
    caption: "Vite HMR and production bundle median",
  },
]

export function KpiCards({ items = defaultKpiItems, className }: KpiCardsProps) {
  return (
    <div
      className={cn(
        "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
        className
      )}
    >
      {items.map((item) => {
        const isUp = item.trend === "up"
        const TrendIcon = isUp ? TrendingUp : TrendingDown

        return (
          <Card
            key={item.id}
            className="@container/card border bg-card transition-colors hover:border-foreground/20"
          >
            <CardHeader>
              <CardDescription>{item.label}</CardDescription>
              <CardTitle className="font-mono text-2xl font-semibold tracking-tight tabular-nums @[250px]/card:text-3xl">
                {item.value}
              </CardTitle>
              <CardAction>
                <Badge variant="outline" className="font-mono tabular-nums">
                  <TrendIcon className="size-3" />
                  {item.delta}
                </Badge>
              </CardAction>
            </CardHeader>
            <CardFooter className="flex-col items-start gap-1 text-sm">
              <div className="line-clamp-1 flex items-center gap-1.5 font-medium">
                {item.headline}
                <TrendIcon className="size-3.5 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground">{item.caption}</p>
            </CardFooter>
          </Card>
        )
      })}
    </div>
  )
}
