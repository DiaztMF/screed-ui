import { useState } from "react"
import { ChevronDown } from "lucide-react"

import { cn } from "@/registry/lib/utils"

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export interface FaqSectionProps {
  heading?: string
  subheading?: string
  items?: FaqItem[]
  className?: string
}

export const defaultFaqItems: FaqItem[] = [
  {
    id: "q1",
    question: "Can I use Screed-UI blocks inside Laravel + Inertia + React?",
    answer:
      "Yes. Use the @screed registry endpoint and wire links with Inertia's <Link> or form submissions with useForm via component props.",
  },
  {
    id: "q2",
    question: "How does Next.js App Router compatibility work?",
    answer:
      "The registry build emits a separate @screed-next payload that automatically prepends \"use client\" only to interactive files using hooks or event handlers.",
  },
  {
    id: "q3",
    question: "Why keep components free of router imports?",
    answer:
      "Router-agnostic blocks let you maintain a single source of truth without duplicating markup and styles across TanStack Start, Laravel, and Next.js.",
  },
  {
    id: "q4",
    question: "Are the components published as a locked npm package?",
    answer:
      "No. Every item installs via the standard shadcn CLI as editable TSX files inside your own repository so you can customize freely.",
  },
]

export function FaqSection({
  heading = "Frequently asked questions",
  subheading = "Short answers about architecture, theming, and distribution.",
  items = defaultFaqItems,
  className,
}: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null)

  return (
    <section className={cn("py-16 sm:py-20", className)}>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {heading}
          </h2>
          <p className="mt-2 text-muted-foreground">{subheading}</p>
        </div>

        <div className="divide-y rounded-xl border bg-card">
          {items.map((item) => {
            const isOpen = openId === item.id
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm font-medium text-foreground transition-colors hover:bg-muted/40"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={cn(
                      "size-4 shrink-0 text-muted-foreground transition-transform duration-200",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-4 text-sm leading-relaxed text-muted-foreground">
                    {item.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
