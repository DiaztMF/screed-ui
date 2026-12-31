import { createFileRoute } from "@tanstack/react-router"
import { useState } from "react"

import { AuthCard } from "@/components/blocks/auth-card"

export const Route = createFileRoute("/login")({
  component: LoginPage,
})

function LoginPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | undefined>()

  const handleLogin = async (values: { email: string; password: string }) => {
    setIsLoading(true)
    setErrorMessage(undefined)
    try {
      // Replace with your TanStack server function / Better Auth call
      console.info("Login payload:", values.email)
    } catch {
      setErrorMessage("Invalid email or password.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <AuthCard
        isLoading={isLoading}
        errorMessage={errorMessage}
        onSubmitValues={handleLogin}
      />
    </main>
  )
}
