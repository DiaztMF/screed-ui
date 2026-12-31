import * as React from "react"

interface LogoProps extends React.SVGProps<SVGSVGElement> {
  size?: number
}

export function ScreedLogo({ size = 28, className, ...props }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <rect width="32" height="32" rx="7" className="fill-primary" />
      <path
        d="M9 11.5L16 8L23 11.5L16 15L9 11.5Z"
        className="fill-primary-foreground"
      />
      <path
        d="M9 16.5L16 20L23 16.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-primary-foreground/90"
      />
      <path
        d="M9 21L16 24.5L23 21"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-primary-foreground/65"
      />
    </svg>
  )
}
