"use client"

import { usePathname } from "next/navigation"
import FloatingChatbot from "@/components/chatbot/floating-chatbot"

export default function ChatbotMount() {
  const pathname = usePathname()
  // Hide on landing page ("/") only
  if (pathname === "/") return null
  return <FloatingChatbot />
}
