import { ThemeProvider } from "@/components/theme-provider"
import type { Metadata } from "next"
import type React from "react"
import "./globals.css"
import { Providers } from "./providers"
import ChatbotMount from "@/components/ChatbotMount"
import BackgroundVideo from "@/components/BackgroundVideo"

export const metadata: Metadata = {
  title: "DevFlow Insight",
  description: "Developer productivity and project management platform",
  generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased bg-transparent">
        <Providers>
          <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
            {/* Global background video (fixed behind all content) */}
            <BackgroundVideo />
            <div className="relative z-10">
              {children}
              {/* Floating chatbot mounted on all pages except landing (handled inside ChatbotMount) */}
              <ChatbotMount />
            </div>
          </ThemeProvider>
        </Providers>
      </body>
    </html>
  )
}
