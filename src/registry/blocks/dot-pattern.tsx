import { cn } from "@/registry/lib/utils"

interface DotPatternProps {
  className?: string
  size?: "sm" | "md" | "lg"
  opacity?: "low" | "medium" | "high"
  fadeStyle?: "ellipse" | "circle" | "none"
}

export function DotPattern({
  className,
  size = "md",
  opacity = "medium",
  fadeStyle = "ellipse",
}: DotPatternProps) {
  const sizeStyles = {
    sm: "[background-size:12px_12px]",
    md: "[background-size:16px_16px]",
    lg: "[background-size:24px_24px]",
  }

  const opacityStyles = {
    low: "[background-image:radial-gradient(color-mix(in_oklab,var(--foreground)_10%,transparent)_1px,transparent_1px)]",
    medium:
      "[background-image:radial-gradient(color-mix(in_oklab,var(--foreground)_16%,transparent)_1px,transparent_1px)]",
    high: "[background-image:radial-gradient(color-mix(in_oklab,var(--foreground)_24%,transparent)_1px,transparent_1px)]",
  }

  const fadeStyles = {
    ellipse:
      "[mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_65%,transparent_100%)]",
    circle:
      "[mask-image:radial-gradient(circle_at_50%_30%,#000_45%,transparent_90%)]",
    none: "",
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full",
        sizeStyles[size],
        opacityStyles[opacity],
        fadeStyles[fadeStyle],
        className
      )}
    />
  )
}
