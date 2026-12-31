import { cn } from "@/registry/lib/utils"
import { Card, CardContent, CardFooter } from "@/registry/ui/card"

export interface TestimonialItem {
  id: string
  quote: string
  author: string
  role: string
  initials: string
}

export interface TestimonialsSectionProps {
  heading?: string
  subheading?: string
  items?: TestimonialItem[]
  className?: string
}

export const defaultTestimonials: TestimonialItem[] = [
  {
    id: "t1",
    quote:
      "Switching our internal starter layer to Vite and pure React cut local RAM usage almost in half while keeping Laravel Inertia pages visually identical.",
    author: "Bagas Pratama",
    role: "Lead Frontend Engineer",
    initials: "BP",
  },
  {
    id: "t2",
    quote:
      "Having one registry emit both @screed and @screed-next stopped us from fixing the same spacing bug in three different repositories.",
    author: "Nadia Kusuma",
    role: "Product Designer",
    initials: "NK",
  },
  {
    id: "t3",
    quote:
      "The coupling guardrail caught an accidental router import before review. Every block drops cleanly into our dashboards as editable TSX.",
    author: "Raka Wijaya",
    role: "Full-Stack Developer",
    initials: "RW",
  },
]

export function TestimonialsSection({
  heading = "Trusted across real workflows",
  subheading = "Notes from teams building with shared pure-React primitives.",
  items = defaultTestimonials,
  className,
}: TestimonialsSectionProps) {
  return (
    <section className={cn("py-16 sm:py-20", className)}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {heading}
          </h2>
          <p className="mt-2 text-muted-foreground">{subheading}</p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {items.map((item) => (
            <Card key={item.id} className="flex flex-col border bg-card">
              <CardContent className="flex-1 pt-0">
                <blockquote className="text-sm leading-relaxed text-foreground">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </CardContent>
              <CardFooter className="gap-3 border-t pt-4">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-md border bg-secondary font-mono text-xs font-semibold text-foreground">
                  {item.initials}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">
                    {item.author}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {item.role}
                  </p>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
