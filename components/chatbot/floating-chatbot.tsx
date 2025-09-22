"use client"

import { useEffect, useRef, useState } from "react"
// Utility function for conditional classnames
const cn = (...classes: (string | undefined | null | false)[]): string => {
  return classes.filter(Boolean).join(' ')
}
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { ScrollArea } from "@/components/ui/scroll-area"
import { MessageCircle, Bot, User, Send, X, Sparkles, Zap, Code, Trophy, Settings, BarChart3, Home } from "lucide-react"
import { useRouter } from "next/navigation"

// Enhanced knowledge base with categories and confidence scores
const KB: { test: (q: string) => boolean; answer: string; category: string; confidence: number }[] = [
  {
    test: (q) => /what\s+is\s+(devflow|this project)/i.test(q),
    answer: "DevFlow is a cutting-edge developer productivity platform that revolutionizes how teams collaborate. Built with Next.js 14, React 18, and modern UI components, it offers seamless dashboard management, activity tracking, and performance insights.",
    category: "overview",
    confidence: 0.95
  },
  {
    test: (q) => /leaderboard|ranking|top performers|trophy/i.test(q),
    answer: "🏆 The Leaderboard is your team's performance hub! Track top performers, view detailed rankings, and analyze productivity metrics. Access it via the Trophy icon in the sidebar with advanced filtering by timeframe and categories.",
    category: "features",
    confidence: 0.9
  },
  {
    test: (q) => /how\s+to\s+run|start\s+dev|dev\s+server|local\s+run|setup/i.test(q),
    answer: "🚀 Quick setup: Navigate to `/web`, run `npm install`, then `npm run dev`. Your development server will be live with hot reloading and all modern features ready to go!",
    category: "development",
    confidence: 0.95
  },
  {
    test: (q) => /tech\s*stack|what\s+stack|which\s+framework|technologies/i.test(q),
    answer: "⚡ Our modern tech stack: Next.js 14 + React 18 for performance, TypeScript for reliability, Tailwind CSS for styling, Radix UI components, and Recharts for beautiful data visualization.",
    category: "technical",
    confidence: 0.92
  },
  {
    test: (q) => /theme|dark\s*mode|light\s*mode|appearance/i.test(q),
    answer: "🎨 Seamless theme switching! Toggle between dark and light modes using the header control. All components automatically adapt with smooth transitions and consistent styling.",
    category: "ui",
    confidence: 0.88
  },
  {
    test: (q) => /settings|profile|preferences|account/i.test(q),
    answer: "⚙️ Your control center awaits at `/settings`! Customize preferences, manage account details, and configure your DevFlow experience exactly how you like it.",
    category: "navigation",
    confidence: 0.85
  },
  {
    test: (q) => /dashboard|overview|home|main/i.test(q),
    answer: "📊 The Dashboard is your command center! Get instant insights into activity, metrics, and project status. Access it from the sidebar for a comprehensive overview of your workflow.",
    category: "navigation",
    confidence: 0.9
  },
  {
    test: (q) => /time\s*tracking|track\s*time|timer|pomodoro/i.test(q),
    answer: "⏱️ Time Tracking helps you monitor focused work sessions and breaks. Access it via the Clock icon or go to `/time-tracking`.",
    category: "features",
    confidence: 0.88
  },
  {
    test: (q) => /tasks?|kanban|todo|to-do/i.test(q),
    answer: "✅ Tasks keeps your work organized with a simple kanban view. Open `/tasks` to manage your backlog and in-progress items.",
    category: "features",
    confidence: 0.88
  },
  {
    test: (q) => /profile|avatar|account details/i.test(q),
    answer: "👤 Your Profile shows your role, metrics summary, and settings shortcuts. Visit `/profile` to review your details.",
    category: "navigation",
    confidence: 0.84
  },
]

const ENHANCED_SUGGESTIONS = [
  { text: "What makes DevFlow special?", icon: Sparkles, category: "overview" },
  { text: "Show me the Leaderboard features", icon: Trophy, category: "features" },
  { text: "How do I get started locally?", icon: Code, category: "development" },
  { text: "What's the tech architecture?", icon: Zap, category: "technical" },
  { text: "How to customize themes?", icon: Settings, category: "ui" },
  { text: "Where's my dashboard?", icon: Home, category: "navigation" },
]

interface ChatMsg {
  role: "user" | "assistant"
  content: string
  ts: number
  category?: string
  typing?: boolean
}

export default function ModernFloatingChatbot() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState("")
  const [msgs, setMsgs] = useState<ChatMsg[]>([])
  const [isTyping, setIsTyping] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(true)
  const router = useRouter()

  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open && msgs.length === 0) {
      // Enhanced greeting with typing animation
      setIsTyping(true)
      setTimeout(() => {
        setMsgs([{
          role: "assistant",
          ts: Date.now(),
          content: "👋 Welcome to DevFlow! I'm your intelligent assistant, ready to help you explore this powerful developer platform. What would you like to discover?",
          category: "greeting"
        }])
        setIsTyping(false)
      }, 800)
    }
  }, [open, msgs.length])

  useEffect(() => {
    if (msgs.length > 0) {
      setTimeout(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), 100)
    }
  }, [msgs, isTyping])

  // Lightweight navigation intent detection
  const NAV_INTENTS: { pattern: RegExp; route: string; label: string }[] = [
    { pattern: /(go|open|navigate|show).*(dashboard|home|overview)/i, route: "/dashboard", label: "Dashboard" },
    { pattern: /(leaderboard|ranking|trophy)/i, route: "/leaderboard", label: "Leaderboard" },
    { pattern: /(activity|recent work|sessions)/i, route: "/activity", label: "Activity" },
    { pattern: /(time tracking|timer|focus)/i, route: "/time-tracking", label: "Time Tracking" },
    { pattern: /(task|kanban|todos?)/i, route: "/tasks", label: "Tasks" },
    { pattern: /(setting|preference|config)/i, route: "/settings", label: "Settings" },
    { pattern: /(profile|account)/i, route: "/profile", label: "Profile" },
  ]

  const detectNavIntent = (q: string) => NAV_INTENTS.find(i => i.pattern.test(q))

  const replyFor = (q: string): { content: string; category: string } => {
    const query = q.toLowerCase()
    
    // Smart keyword detection
    const keywords = {
      help: /help|assist|guide|support/i,
      features: /feature|function|capability|what.*do/i,
      navigation: /where|how.*find|navigate|go.*to/i,
      performance: /fast|speed|performance|optimize/i
    }

    const hit = KB.find(k => k.test(q))
    
    if (hit) {
      return { content: hit.answer, category: hit.category }
    }

    // Intelligent fallback responses based on context
    if (keywords.help.test(query)) {
      return {
        content: "I'm here to help! 🤝 Try exploring the sidebar sections: Dashboard for overview, Activity for tracking, Leaderboard for performance, and Settings for customization. What specific area interests you?",
        category: "help"
      }
    }

    if (keywords.features.test(query)) {
      return {
        content: "🌟 DevFlow offers powerful features: Real-time dashboards, team leaderboards, activity tracking, customizable themes, and comprehensive settings. Which feature would you like to explore first?",
        category: "features"
      }
    }

    if (keywords.navigation.test(query)) {
      return {
        content: "🧭 Navigation made easy! Use the sidebar to access Dashboard, Activity, Leaderboard (Trophy icon), and Settings. Each section offers unique insights and controls. Where would you like to go?",
        category: "navigation"
      }
    }

    return {
      content: "🤔 Interesting question! While I don't have that specific information yet, I can guide you through DevFlow's main features: Dashboard, Activity tracking, Leaderboard, and Settings. What aspect would you like to explore?",
      category: "general"
    }
  }

  const send = async (text: string) => {
    const q = text.trim()
    if (!q) return

    const now = Date.now()
    const userMsg: ChatMsg = { role: "user", content: q, ts: now }
    
    setMsgs(prev => [...prev, userMsg])
    setInput("")
    setShowSuggestions(false)
    setIsTyping(true)

    // Check for navigation intent and act
    const nav = detectNavIntent(q)
    if (nav) {
      await new Promise(resolve => setTimeout(resolve, 500))
      const ack: ChatMsg = {
        role: "assistant",
        content: `🧭 Navigating to ${nav.label}...`,
        ts: now + 1,
        category: "navigation",
      }
      setMsgs(prev => [...prev, ack])
      setIsTyping(false)
      router.push(nav.route)
      return
    }

    // Simulate intelligent processing delay
    await new Promise(resolve => setTimeout(resolve, 600 + Math.random() * 800))

    const response = replyFor(q)
    const assistantMsg: ChatMsg = { 
      role: "assistant", 
      content: response.content, 
      ts: now + 1,
      category: response.category
    }

    setMsgs(prev => [...prev, assistantMsg])
    setIsTyping(false)
  }

  const clearChat = () => {
    setMsgs([])
    setShowSuggestions(true)
    setIsTyping(false)
  }

  const TypingIndicator = () => (
    <div className="flex items-start gap-3 animate-in slide-in-from-left-2">
      <div className="mt-1.5 rounded-full bg-primary/10 p-2 text-primary">
        <Bot className="h-4 w-4" />
      </div>
      <div className="rounded-2xl bg-muted px-4 py-3 shadow-sm">
        <div className="flex items-center gap-1">
          <div className="flex gap-1">
            <div className="h-2 w-2 bg-muted-foreground/60 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            <div className="h-2 w-2 bg-muted-foreground/60 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
            <div className="h-2 w-2 bg-muted-foreground/60 rounded-full animate-bounce"></div>
          </div>
          <span className="ml-2 text-xs text-muted-foreground">thinking...</span>
        </div>
      </div>
    </div>
  )

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Enhanced Chat Panel */}
      {open && (
        <div className="w-[380px] md:w-[440px] animate-in slide-in-from-bottom-4 duration-300 ease-out">
          <div className="overflow-hidden rounded-2xl border border-border/50 bg-background/95 backdrop-blur-xl shadow-2xl ring-1 ring-black/5">
            {/* Gradient Header */}
            <div className="relative bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 px-5 py-4">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent"></div>
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 ring-2 ring-primary/20 backdrop-blur-sm">
                    <Sparkles className="h-5 w-5 text-primary animate-pulse" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
                      DevFlow Assistant
                    </div>
                    <div className="text-xs text-muted-foreground flex items-center gap-1">
                      <div className="h-1.5 w-1.5 bg-green-500 rounded-full animate-pulse"></div>
                      Online & Ready
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={clearChat}
                    className="h-8 w-8 rounded-lg hover:bg-muted/50"
                  >
                    <BarChart3 className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setOpen(false)} 
                    className="h-8 w-8 rounded-lg hover:bg-muted/50"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Enhanced Messages Area */}
            <ScrollArea className="h-[320px] relative">
              <div className="space-y-4 p-5">
                {msgs.map((m, idx) => (
                  <div key={`${m.ts}-${idx}`} className={cn(
                    "flex items-start gap-3 animate-in slide-in-from-bottom-2",
                    m.role === "user" ? "flex-row-reverse" : ""
                  )}>
                    {m.role === "assistant" ? (
                      <div className="mt-1.5 rounded-full bg-primary/10 p-2 text-primary ring-2 ring-primary/20">
                        <Bot className="h-4 w-4" />
                      </div>
                    ) : (
                      <div className="mt-1.5 rounded-full bg-muted p-2 ring-2 ring-muted-foreground/10">
                        <User className="h-4 w-4 text-muted-foreground" />
                      </div>
                    )}
                    <div className={cn(
                      "max-w-[280px] rounded-2xl px-4 py-3 shadow-sm transition-all hover:shadow-md",
                      m.role === "assistant" 
                        ? "bg-muted border border-border/50" 
                        : "bg-primary text-primary-foreground"
                    )}>
                      <div className="text-sm leading-relaxed">{m.content}</div>
                      {m.category && m.role === "assistant" && (
                        <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-xs text-primary">
                          <Zap className="h-3 w-3" />
                          {m.category}
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {isTyping && <TypingIndicator />}

                {/* Smart Suggestions */}
                {showSuggestions && msgs.length <= 1 && (
                  <div className="space-y-3 animate-in fade-in-50 duration-500">
                    <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                      Quick Actions
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {ENHANCED_SUGGESTIONS.map((s, idx) => {
                        const Icon = s.icon
                        return (
                          <Button
                            key={s.text}
                            variant="outline"
                            size="sm"
                            onClick={() => send(s.text)}
                            className={cn(
                              "h-auto flex-col gap-2 rounded-xl border-dashed p-3 text-left transition-all hover:border-solid hover:shadow-md animate-in fade-in-0 slide-in-from-bottom-2",
                              `animation-delay-${idx * 100}ms`
                            )}
                          >
                            <Icon className="h-4 w-4 text-muted-foreground" />
                            <span className="text-xs leading-tight">{s.text}</span>
                          </Button>
                        )
                      })}
                    </div>
                  </div>
                )}

                <div ref={endRef} />
              </div>
            </ScrollArea>

            {/* Enhanced Input Area */}
            <div className="border-t border-border/50 bg-muted/30 p-4">
              <div className="flex items-end gap-3">
                <div className="relative flex-1">
                  <Textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask me anything about DevFlow..."
                    className="min-h-[44px] resize-none rounded-xl border-0 bg-background pr-12 shadow-sm ring-1 ring-border/50 focus:ring-2 focus:ring-primary/30 transition-all"
                    rows={1}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault()
                        send(input)
                      }
                    }}
                  />
                  <div className="absolute bottom-2 right-2">
                    <Button 
                      onClick={() => send(input)} 
                      size="sm"
                      disabled={!input.trim() || isTyping}
                      className="h-8 w-8 rounded-lg shadow-sm hover:shadow-md transition-all"
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Circular Toggle Button */}
      <Button
        onClick={() => setOpen(!open)}
        size="icon"
        aria-label={open ? "Close chat" : "Open chat"}
        className={cn(
          "relative h-14 w-14 rounded-full shadow-lg ring-1 ring-black/10 backdrop-blur-sm transition-all hover:shadow-xl hover:scale-105 active:scale-95",
          "bg-primary text-primary-foreground",
          !open && "opacity-80 hover:opacity-100"
        )}
      >
        {open ? (
          <X className="h-6 w-6" />
        ) : (
          <MessageCircle className="h-6 w-6" />
        )}
        {!open && (
          <div className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-500 animate-pulse">
            <div className="absolute inset-0 rounded-full bg-red-500 animate-ping"></div>
          </div>
        )}
      </Button>
    </div>
  )
}