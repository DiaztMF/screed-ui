import { Head, router } from "@inertiajs/react"
import { useState } from "react"

import { AuthCard } from "@/components/blocks/auth-card"

interface LoginProps {
  errors?: {
    email?: string
    password?: string
  }
}

export default function Login({ errors }: LoginProps) {
  const [processing, setProcessing] = useState(false)

  return (
    <>
      <Head title="Sign In" />
      <main className="flex min-h-screen items-center justify-center bg-background px-4">
        <AuthCard
          isLoading={processing}
          errorMessage={errors?.email ?? errors?.password}
          forgotPasswordHref="/forgot-password"
          signUpHref="/register"
          onSubmitValues={(values) => {
            router.post("/login", values, {
              onStart: () => setProcessing(true),
              onFinish: () => setProcessing(false),
            })
          }}
        />
      </main>
    </>
  )
}
