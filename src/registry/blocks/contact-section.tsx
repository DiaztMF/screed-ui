import { useState, type FormEvent } from "react"
import { Mail, MapPin, MessageSquare } from "lucide-react"

import { cn } from "@/registry/lib/utils"
import { Button } from "@/registry/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/ui/card"
import { Input } from "@/registry/ui/input"
import { Textarea } from "@/registry/ui/textarea"

export interface ContactValues {
  name: string
  email: string
  message: string
}

export interface ContactSectionProps {
  heading?: string
  subheading?: string
  email?: string
  location?: string
  isSubmitting?: boolean
  onSubmitValues?: (values: ContactValues) => void
  className?: string
}

export function ContactSection({
  heading = "Get in touch",
  subheading = "Send a note about integration questions, feedback, or custom starter kits.",
  email = "hello@example.com",
  location = "Surakarta, Indonesia",
  isSubmitting = false,
  onSubmitValues,
  className,
}: ContactSectionProps) {
  const [name, setName] = useState("")
  const [senderEmail, setSenderEmail] = useState("")
  const [message, setMessage] = useState("")
  const [sent, setSent] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (onSubmitValues) {
      onSubmitValues({ name, email: senderEmail, message })
    }
    setSent(true)
    setName("")
    setSenderEmail("")
    setMessage("")
  }

  return (
    <section className={cn("py-16 sm:py-20", className)}>
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-5 lg:px-8">
        <div className="space-y-6 lg:col-span-2">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {heading}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {subheading}
            </p>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-3 text-muted-foreground">
              <span className="flex size-8 items-center justify-center rounded-md border bg-card text-foreground">
                <Mail className="size-4" />
              </span>
              <span>{email}</span>
            </div>
            <div className="flex items-center gap-3 text-muted-foreground">
              <span className="flex size-8 items-center justify-center rounded-md border bg-card text-foreground">
                <MapPin className="size-4" />
              </span>
              <span>{location}</span>
            </div>
            <div className="flex items-center gap-3 text-muted-foreground">
              <span className="flex size-8 items-center justify-center rounded-md border bg-card text-foreground">
                <MessageSquare className="size-4" />
              </span>
              <span>Typically replies within 1 business day</span>
            </div>
          </div>
        </div>

        <Card className="border bg-card lg:col-span-3">
          <CardHeader>
            <CardTitle className="text-lg">Send a message</CardTitle>
            <CardDescription>
              Connect this handler to a TanStack server function, Inertia post,
              or Next.js Server Action.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="text-sm font-medium">
                    Name
                  </label>
                  <Input
                    id="contact-name"
                    required
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="text-sm font-medium">
                    Email
                  </label>
                  <Input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="text-sm font-medium">
                  Message
                </label>
                <Textarea
                  id="contact-message"
                  required
                  rows={4}
                  placeholder="Tell us about your project..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              {sent && (
                <p role="status" className="text-xs text-primary">
                  Message captured. Wire onSubmitValues to persist or email it.
                </p>
              )}

              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
