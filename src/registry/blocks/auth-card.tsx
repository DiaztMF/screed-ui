import { useState, type FormEvent } from "react"

import { cn } from "@/registry/lib/utils"
import { Button } from "@/registry/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/ui/card"
import { Input } from "@/registry/ui/input"
import { Separator } from "@/registry/ui/separator"

export interface AuthCardProps {
  title?: string
  description?: string
  submitLabel?: string
  forgotPasswordHref?: string
  signUpHref?: string
  isLoading?: boolean
  errorMessage?: string
  onSubmitValues?: (values: { email: string; password: string }) => void
  className?: string
}

export function AuthCard({
  title = "Sign in to workspace",
  description = "Enter your account email and password to continue.",
  submitLabel = "Sign In",
  forgotPasswordHref = "/forgot-password",
  signUpHref = "/sign-up",
  isLoading = false,
  errorMessage,
  onSubmitValues,
  className,
}: AuthCardProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (onSubmitValues) {
      onSubmitValues({ email, password })
      return
    }
    setSubmittedNotice(`Ready to submit for ${email || "your account"}.`)
  }

  return (
    <Card className={cn("mx-auto w-full max-w-md border bg-card", className)}>
      <CardHeader className="space-y-1">
        <CardTitle className="text-xl tracking-tight">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="auth-email" className="text-sm font-medium">
              Email
            </label>
            <Input
              id="auth-email"
              type="email"
              placeholder="name@company.com"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="auth-password" className="text-sm font-medium">
                Password
              </label>
              <a
                href={forgotPasswordHref}
                className="text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                Forgot password?
              </a>
            </div>
            <Input
              id="auth-password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {errorMessage && (
            <p role="alert" className="text-sm text-destructive">
              {errorMessage}
            </p>
          )}
          {submittedNotice && !errorMessage && (
            <p className="text-xs text-muted-foreground">{submittedNotice}</p>
          )}

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Signing in..." : submitLabel}
          </Button>
        </form>
      </CardContent>

      <Separator />

      <CardFooter className="justify-center pt-6 text-sm text-muted-foreground">
        Don&apos;t have an account?{" "}
        <a
          href={signUpHref}
          className="ml-1 font-medium text-foreground underline-offset-4 hover:underline"
        >
          Create one
        </a>
      </CardFooter>
    </Card>
  )
}
