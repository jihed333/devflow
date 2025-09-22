"use client"
import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ChromeGrid } from "@/components/ui/chrome-grid"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import Link from "next/link"
import { useI18n } from "@/lib/i18n"
import { Activity, BarChart3, Trophy, Settings, ShieldCheck, MessageCircle, Sparkles } from "lucide-react"

export default function Home() {
  const { t } = useI18n()
  const heroRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLElement>(null)

  // Smooth 3D scroll transition between hero and content
  useEffect(() => {
    const heroEl = heroRef.current
    const contentEl = contentRef.current
    if (!heroEl || !contentEl) return

    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const vh = window.innerHeight || 1
        const y = Math.max(0, Math.min(window.scrollY, vh))
        const p = y / vh // 0..1

        // Hero moves slightly back, tilts, scales and soft-blurs as you scroll
        heroEl.style.transform = `translateZ(${(-200 * p).toFixed(1)}px) rotateX(${(5 * p).toFixed(2)}deg) scale(${(1 - 0.06 * p).toFixed(3)})`
        heroEl.style.transformOrigin = "center top"
        heroEl.style.filter = `blur(${(6 * p).toFixed(2)}px)`
        heroEl.style.opacity = `${(1 - 0.2 * p).toFixed(3)}`

        // Content raises up and settles into place with subtle depth
        contentEl.style.transform = `translateY(${(80 * (1 - p)).toFixed(1)}px) rotateX(${(-3 * p).toFixed(2)}deg) translateZ(${(60 * p).toFixed(1)}px)`
        contentEl.style.transformOrigin = "center top"
        contentEl.style.opacity = `${(0.1 + 0.9 * p).toFixed(3)}`

        ticking = false
      })
    }

    // Initialize once
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])
  return (
    <div className="bg-transparent text-foreground scene-3d">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div ref={heroRef} className="relative min-h-[100vh] w-full bg-black hero-3d transform-gpu">
          <div className="absolute inset-0">
            <ChromeGrid />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/70" />

          <header className="pointer-events-none absolute left-0 right-0 top-0 z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
            <div className="text-white/90 font-semibold tracking-wide">{t("landing.brand")}</div>
            <div className="space-x-3">
              <Link href="/login" className="pointer-events-auto">
                <Button variant="outline" className="border-[#FFA600] text-[#FFA600] hover:bg-[#FFA600]/10">
                  {t("landing.signIn")}
                </Button>
              </Link>
              <Link href="/dashboard" className="pointer-events-auto">
                <Button className="bg-[#FFA600] text-black hover:bg-[#FFA600]/10">
                  {t("landing.enterDashboard")}
                </Button>
              </Link>
            </div>
          </header>

          <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
            <div className="px-6 text-center">
              <h1 className="mb-4 text-4xl font-semibold tracking-tight text-white md:text-6xl">{t("landing.title")}</h1>
              <p className="mx-auto mb-8 max-w-2xl text-white/70">{t("landing.subtitle")}</p>
              <div className="flex items-center justify-center gap-3">
                <Link href="/dashboard" className="pointer-events-auto">
                  <Button size="lg" className="bg-[#FFA600] text-black hover:bg-[#FFA600]/10">{t("landing.getStarted")}</Button>
                </Link>
                <Link href="/login" className="pointer-events-auto">
                  <Button size="lg" variant="outline" className="border-[#FFA600] text-[#FFA600] hover:bg-[#FFA600]/10">{t("landing.signIn")}</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx global>{`
        .scene-3d {
          perspective: 1000px;
          perspective-origin: center top;
        }
        .hero-3d, .content-3d {
          transform-style: preserve-3d;
          backface-visibility: hidden;
          will-change: transform, opacity, filter;
        }
        .hero-3d {
          transition: transform 360ms cubic-bezier(0.22, 1, 0.36, 1), opacity 360ms ease, filter 360ms ease;
        }
        .content-3d {
          transition: transform 420ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease;
        }
      `}</style>

      {/* FEATURES GRID */}
      <section ref={contentRef} className="relative z-20 mx-auto max-w-7xl px-6 py-16 md:py-24 content-3d transform-gpu">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            <Sparkles className="h-3.5 w-3.5" /> What you get
          </div>
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">A complete productivity cockpit</h2>
          <p className="mt-3 text-muted-foreground">All the essentials for focused work and team insights, designed to feel fast and effortless.</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Card className="transition-all hover:shadow-lg">
            <CardHeader className="space-y-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <BarChart3 className="h-5 w-5" />
              </div>
              <CardTitle>Dashboard</CardTitle>
              <CardDescription>Beautiful overviews of your day. Track metrics, trends, and goals at a glance.</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/dashboard"><Button variant="secondary">View dashboard</Button></Link>
            </CardContent>
          </Card>

          <Card className="transition-all hover:shadow-lg">
            <CardHeader className="space-y-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Activity className="h-5 w-5" />
              </div>
              <CardTitle>Activity</CardTitle>
              <CardDescription>Dive into recent work. See sessions, focus time, commits, and more.</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/activity"><Button variant="secondary">Explore activity</Button></Link>
            </CardContent>
          </Card>

          <Card className="transition-all hover:shadow-lg">
            <CardHeader className="space-y-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Trophy className="h-5 w-5" />
              </div>
              <CardTitle>Leaderboard</CardTitle>
              <CardDescription>Celebrate top performers and healthy competition with filters and rankings.</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/leaderboard"><Button variant="secondary">Open leaderboard</Button></Link>
            </CardContent>
          </Card>

          <Card className="transition-all hover:shadow-lg">
            <CardHeader className="space-y-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Settings className="h-5 w-5" />
              </div>
              <CardTitle>Settings</CardTitle>
              <CardDescription>Personalize your workspace, notifications, and theme preferences.</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/settings"><Button variant="secondary">Adjust settings</Button></Link>
            </CardContent>
          </Card>

          <Card className="transition-all hover:shadow-lg">
            <CardHeader className="space-y-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <MessageCircle className="h-5 w-5" />
              </div>
              <CardTitle>Assistant</CardTitle>
              <CardDescription>Smart chatbot to help you discover features and answer questions.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="secondary" asChild><a href="#">Ask the assistant</a></Button>
            </CardContent>
          </Card>

          <Card className="transition-all hover:shadow-lg">
            <CardHeader className="space-y-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <CardTitle>Privacy-first</CardTitle>
              <CardDescription>Thoughtful defaults and clear controls for a safe, respectful experience.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="secondary">Learn more</Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* USE CASES TABS */}
      <section className="relative z-20 mx-auto max-w-7xl px-6 pb-16 md:pb-24">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">Built for teams of all sizes</h3>
            <p className="mt-2 text-muted-foreground">Switch perspectives to see how DevFlow fits your workflow.</p>
            <Tabs defaultValue="developers" className="mt-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="developers">Developers</TabsTrigger>
                <TabsTrigger value="managers">Managers</TabsTrigger>
                <TabsTrigger value="teams">Teams</TabsTrigger>
              </TabsList>
              <TabsContent value="developers" className="mt-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Deep focus, fewer clicks</CardTitle>
                    <CardDescription>See sessions, code activity, and personal trends. Make every day count.</CardDescription>
                  </CardHeader>
                </Card>
              </TabsContent>
              <TabsContent value="managers" className="mt-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Clarity without micromanagement</CardTitle>
                    <CardDescription>High-level insights, not surveillance. Lead with context and trust.</CardDescription>
                  </CardHeader>
                </Card>
              </TabsContent>
              <TabsContent value="teams" className="mt-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Celebrate progress</CardTitle>
                    <CardDescription>Healthy competition and shared wins keep momentum high.</CardDescription>
                  </CardHeader>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
          <div className="rounded-xl border bg-card p-6 shadow-sm">
            <div className="rounded-lg bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-6">
              <h4 className="text-lg font-medium">Try it now</h4>
              <p className="mt-1 text-sm text-muted-foreground">Jump straight into a live experience.</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link href="/dashboard"><Button>Open Dashboard</Button></Link>
                <Link href="/leaderboard"><Button variant="secondary">View Leaderboard</Button></Link>
                <Link href="/activity"><Button variant="outline">See Activity</Button></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative z-20 mx-auto max-w-4xl px-6 pb-24">
        <h3 className="mb-4 text-center text-2xl font-semibold tracking-tight md:text-3xl">Frequently asked questions</h3>
        <p className="mx-auto mb-8 max-w-2xl text-center text-muted-foreground">Answers to common questions about DevFlow’s features, data, and getting started.</p>
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger>Does DevFlow work in dark mode?</AccordionTrigger>
            <AccordionContent>
              Yes. DevFlow supports light and dark themes and follows your system preference. You can switch anytime.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>Is my data private?</AccordionTrigger>
            <AccordionContent>
              Absolutely. We use privacy-friendly metrics and give you clear controls to tailor what’s tracked.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>How do I get started locally?</AccordionTrigger>
            <AccordionContent>
              From the repo root, open the <code className="rounded bg-muted px-1">web</code> app, run <code className="rounded bg-muted px-1">npm install</code>, then <code className="rounded bg-muted px-1">npm run dev</code>.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      {/* FOOTER */}
      <footer className="border-t py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} DevFlow
      </footer>
    </div>
  )
}
