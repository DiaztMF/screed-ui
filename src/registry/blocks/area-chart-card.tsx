import { useMemo, useState, useSyncExternalStore } from "react"
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import { cn } from "@/registry/lib/utils"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/ui/card"

export interface AreaChartPoint {
  date: string
  primary: number
  secondary: number
}

export interface AreaChartCardProps {
  title?: string
  description?: string
  primaryLabel?: string
  secondaryLabel?: string
  data?: AreaChartPoint[]
  className?: string
}

const emptySubscribe = () => () => {}

export const defaultAreaChartData: AreaChartPoint[] = [
  { date: "2026-10-02", primary: 222, secondary: 150 },
  { date: "2026-10-08", primary: 318, secondary: 210 },
  { date: "2026-10-14", primary: 285, secondary: 195 },
  { date: "2026-10-20", primary: 392, secondary: 245 },
  { date: "2026-10-26", primary: 344, secondary: 228 },
  { date: "2026-11-01", primary: 428, secondary: 274 },
  { date: "2026-11-07", primary: 405, secondary: 262 },
  { date: "2026-11-13", primary: 462, secondary: 298 },
  { date: "2026-11-19", primary: 412, secondary: 256 },
  { date: "2026-11-25", primary: 495, secondary: 320 },
  { date: "2026-12-01", primary: 472, secondary: 304 },
  { date: "2026-12-07", primary: 528, secondary: 342 },
  { date: "2026-12-13", primary: 486, secondary: 318 },
  { date: "2026-12-19", primary: 548, secondary: 365 },
  { date: "2026-12-23", primary: 512, secondary: 334 },
  { date: "2026-12-25", primary: 564, secondary: 381 },
  { date: "2026-12-27", primary: 590, secondary: 398 },
  { date: "2026-12-29", primary: 558, secondary: 372 },
  { date: "2026-12-30", primary: 612, secondary: 410 },
]

export function AreaChartCard({
  title = "Workspace Traffic",
  description = "Desktop and mobile sessions over time",
  primaryLabel = "Desktop",
  secondaryLabel = "Mobile",
  data = defaultAreaChartData,
  className,
}: AreaChartCardProps) {
  const [range, setRange] = useState<"90d" | "30d" | "7d">("90d")
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )

  const filteredData = useMemo(() => {
    if (data.length === 0) return []
    const last = new Date(data[data.length - 1].date)
    const days = range === "7d" ? 7 : range === "30d" ? 30 : 90
    const cutoff = new Date(last)
    cutoff.setDate(cutoff.getDate() - days)
    return data.filter((pt) => new Date(pt.date) >= cutoff)
  }, [data, range])

  return (
    <Card className={cn("@container/card border bg-card", className)}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
        <CardAction>
          <div
            role="group"
            aria-label="Date range"
            className="inline-flex rounded-md border bg-background p-0.5"
          >
            {(["90d", "30d", "7d"] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRange(r)}
                className={cn(
                  "rounded-sm px-2.5 py-1 font-mono text-xs transition-colors",
                  range === r
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {r}
              </button>
            ))}
          </div>
        </CardAction>
      </CardHeader>

      <CardContent>
        <div className="h-[260px] w-full">
          {isClient ? (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={filteredData}>
                <defs>
                  <linearGradient id="screedPrimary" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="screedSecondary" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--chart-2)" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="var(--chart-2)" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" />
                <XAxis
                  dataKey="date"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  minTickGap={28}
                  stroke="var(--muted-foreground)"
                  fontSize={12}
                  tickFormatter={(value: string) =>
                    new Date(value).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })
                  }
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  width={36}
                  stroke="var(--muted-foreground)"
                  fontSize={12}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    borderColor: "var(--border)",
                    borderRadius: "var(--radius)",
                    fontSize: "12px",
                    color: "var(--foreground)",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="secondary"
                  name={secondaryLabel}
                  stroke="var(--chart-2)"
                  strokeWidth={2}
                  fill="url(#screedSecondary)"
                />
                <Area
                  type="monotone"
                  dataKey="primary"
                  name={primaryLabel}
                  stroke="var(--chart-1)"
                  strokeWidth={2}
                  fill="url(#screedPrimary)"
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full w-full animate-pulse rounded-md bg-muted/50" />
          )}
        </div>
      </CardContent>
    </Card>
  )
}
