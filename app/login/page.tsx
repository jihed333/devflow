"use client"

import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { oauthClient } from "@/lib/oauth"
import { AlertCircle } from "lucide-react"
import { useSearchParams } from "next/navigation"
import { Suspense, useState } from "react"
import { ChromeGrid } from "@/components/ui/chrome-grid"

function LoginForm() {
  const searchParams = useSearchParams()
  const error = searchParams.get("error")
  const message = searchParams.get("message")
  const [isLoading, setIsLoading] = useState(false)

  const handleOAuthSignIn = async () => {
    try {
      setIsLoading(true)
      await oauthClient().startOAuthFlow()
    } catch (error) {
      console.error("OAuth sign in error:", error)
      setIsLoading(false)
    }
  }

  const getErrorMessage = () => {
    if (error === "OAuthError") {
      return `OAuth error: ${message || "Unknown error"}`
    }
    if (error === "MissingCode") {
      return "Missing authorization code. Please try again."
    }
    if (error === "NoUserInfo") {
      return "Failed to get user information. Please try again."
    }
    if (error === "CallbackError") {
      return `Callback error: ${message || "Unknown error"}`
    }
    return "An error occurred during sign in."
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary">
          <div className="h-6 w-6 rounded-full bg-white"></div>
        </div>
        <CardTitle className="text-2xl font-bold">DevFlow Insight</CardTitle>
        <CardDescription>Sign in to your account</CardDescription>
      </CardHeader>
      <CardContent>
        {error && (
          <>
            {console.error("Login error:", error, message)}
            <Alert variant="destructive" className="mt-4">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                {getErrorMessage()}
              </AlertDescription>
            </Alert>
          </>
        )}

        <Button
          onClick={handleOAuthSignIn}
          disabled={isLoading}
          className="w-full bg-primary hover:bg-primary/90 mt-4"
        >
          {isLoading ? "Redirecting..." : "Sign in with OpenProject"}
        </Button>
      </CardContent>
    </Card>
  )
}

export default function LoginPage() {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-black">
      <ChromeGrid />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/70" />

      <main className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center p-4">
        <div className="pointer-events-auto">
          <Suspense>
            <LoginForm />
          </Suspense>
        </div>
      </main>
    </div>
  )
}
