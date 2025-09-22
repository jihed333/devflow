"use client"

import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { Trophy, Award, Flame, Crown, ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react"
import { useI18n } from "@/lib/i18n"
import { useEffect, useMemo, useState } from "react"

export default function LeaderboardPage() {
  const { t } = useI18n()
  const [timeframe, setTimeframe] = useState<string>("weekly")
  const [category, setCategory] = useState<string>("productivity")
  const [team, setTeam] = useState<string>("all")
  const [query, setQuery] = useState<string>("")
  const [sortKey, setSortKey] = useState<"score" | "time" | "focus" | "streak" | "name">("score")
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc")
  const [page, setPage] = useState<number>(1)
  const [rowsPerPage, setRowsPerPage] = useState<number>(10)
  const [loading, setLoading] = useState<boolean>(false)

  const currentUser = "John Doe"

  const baseData = useMemo(
    () => [
      { name: "Alice Johnson", initials: "AJ", myTeam: false, score: 980, timeMin: 450, focusPct: 92, streakDays: 12 },
      { name: "Mohamed Ali", initials: "MA", myTeam: true, score: 952, timeMin: 425, focusPct: 89, streakDays: 9 },
      { name: "Jean Dupont", initials: "JD", myTeam: true, score: 940, timeMin: 415, focusPct: 90, streakDays: 8 },
      { name: "Sarah Lee", initials: "SL", myTeam: false, score: 905, timeMin: 400, focusPct: 88, streakDays: 7 },
      { name: "John Doe", initials: "JD", myTeam: true, score: 890, timeMin: 380, focusPct: 86, streakDays: 6 },
      { name: "Priya Singh", initials: "PS", myTeam: true, score: 875, timeMin: 370, focusPct: 85, streakDays: 5 },
      { name: "Carlos Mendez", initials: "CM", myTeam: false, score: 860, timeMin: 360, focusPct: 84, streakDays: 6 },
      { name: "Chen Wei", initials: "CW", myTeam: false, score: 845, timeMin: 355, focusPct: 83, streakDays: 4 },
      { name: "Tom Müller", initials: "TM", myTeam: true, score: 832, timeMin: 350, focusPct: 82, streakDays: 3 },
      { name: "Amina Zahra", initials: "AZ", myTeam: true, score: 820, timeMin: 345, focusPct: 81, streakDays: 3 },
      { name: "Liam Brown", initials: "LB", myTeam: false, score: 810, timeMin: 340, focusPct: 80, streakDays: 2 },
      { name: "Emma Wilson", initials: "EW", myTeam: false, score: 805, timeMin: 338, focusPct: 79, streakDays: 2 },
      { name: "Youssef Ben", initials: "YB", myTeam: true, score: 798, timeMin: 335, focusPct: 79, streakDays: 2 },
      { name: "Sofia Rossi", initials: "SR", myTeam: false, score: 790, timeMin: 330, focusPct: 78, streakDays: 1 },
      { name: "Noah Kim", initials: "NK", myTeam: true, score: 785, timeMin: 328, focusPct: 78, streakDays: 1 },
      { name: "Olivia Martin", initials: "OM", myTeam: false, score: 780, timeMin: 326, focusPct: 77, streakDays: 1 },
      { name: "Lucas Silva", initials: "LS", myTeam: false, score: 775, timeMin: 324, focusPct: 77, streakDays: 1 },
      { name: "Maya Patel", initials: "MP", myTeam: true, score: 770, timeMin: 322, focusPct: 76, streakDays: 1 },
      { name: "Hiro Tanaka", initials: "HT", myTeam: false, score: 765, timeMin: 320, focusPct: 76, streakDays: 1 },
      { name: "Amir Hassan", initials: "AH", myTeam: true, score: 760, timeMin: 318, focusPct: 75, streakDays: 1 },
      { name: "Zara Khan", initials: "ZK", myTeam: false, score: 755, timeMin: 316, focusPct: 75, streakDays: 1 },
      { name: "Emily Clark", initials: "EC", myTeam: true, score: 750, timeMin: 314, focusPct: 74, streakDays: 1 },
      { name: "Robert King", initials: "RK", myTeam: false, score: 745, timeMin: 312, focusPct: 74, streakDays: 1 },
      { name: "Fatima Noor", initials: "FN", myTeam: true, score: 740, timeMin: 310, focusPct: 73, streakDays: 1 },
      { name: "Diego Perez", initials: "DP", myTeam: false, score: 735, timeMin: 308, focusPct: 73, streakDays: 1 },
    ],
    []
  )

  // Simulate fetching when filters change
  useEffect(() => {
    setLoading(true)
    const id = setTimeout(() => setLoading(false), 400)
    setPage(1)
    return () => clearTimeout(id)
  }, [timeframe, category, team])

  const filtered = useMemo(() => {
    const list = baseData.filter((d) => (team === "mine" ? d.myTeam : true))
    const q = query.trim().toLowerCase()
    return q ? list.filter((d) => d.name.toLowerCase().includes(q)) : list
  }, [baseData, team, query])

  const sorted = useMemo(() => {
    const copy = [...filtered]
    copy.sort((a, b) => {
      let va: number | string
      let vb: number | string
      switch (sortKey) {
        case "score":
          va = a.score
          vb = b.score
          break
        case "time":
          va = a.timeMin
          vb = b.timeMin
          break
        case "focus":
          va = a.focusPct
          vb = b.focusPct
          break
        case "streak":
          va = a.streakDays
          vb = b.streakDays
          break
        case "name":
          va = a.name
          vb = b.name
          break
      }
      if (va < vb) return sortDir === "asc" ? -1 : 1
      if (va > vb) return sortDir === "asc" ? 1 : -1
      return 0
    })
    return copy
  }, [filtered, sortKey, sortDir])

  const totalPages = Math.max(1, Math.ceil(sorted.length / rowsPerPage))
  const currentPage = Math.min(page, totalPages)
  const startIndex = (currentPage - 1) * rowsPerPage
  const pageItems = sorted.slice(startIndex, startIndex + rowsPerPage)

  const top = sorted[0]
  const teamAvg = Math.round(sorted.reduce((acc, d) => acc + d.score, 0) / Math.max(1, sorted.length))
  const yourRank = sorted.findIndex((d) => d.name === currentUser) + 1

  const fmtTime = (min: number) => {
    const h = Math.floor(min / 60)
    const m = min % 60
    return `${h}h ${m}m`
  }

  const sortBy = (key: typeof sortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"))
    } else {
      setSortKey(key)
      setSortDir(key === "name" ? "asc" : "desc")
    }
  }

  const SortIcon = ({ active }: { active: boolean }) =>
    active ? (sortDir === "asc" ? <ArrowUp className="h-3.5 w-3.5" /> : <ArrowDown className="h-3.5 w-3.5" />) : (
      <ArrowUpDown className="h-3.5 w-3.5" />
    )

  return (
    <div className="flex h-screen bg-transparent">
      <Sidebar className="hidden w-64 md:block" />

      <div className="flex flex-1 flex-col">
        <Header />

        <main className="flex-1 overflow-auto p-4 md:p-6">
          <div className="mx-auto max-w-7xl">
            <div className="mb-6 flex flex-col gap-2">
              <h1 className="text-2xl font-bold flex items-center gap-2">
                <Trophy className="h-6 w-6 text-primary" /> {t("leaderboard.title")}
              </h1>
              <p className="text-muted-foreground">{t("leaderboard.subtitle")}</p>
            </div>

            <div className="mb-6 flex flex-col items-start justify-between gap-3 md:flex-row md:items-center">
              <div className="flex flex-wrap items-center gap-3">
                <div className="rounded-md border bg-card p-1">
                  <Tabs value={timeframe} onValueChange={setTimeframe}>
                    <TabsList>
                      <TabsTrigger value="daily">{t("leaderboard.daily")}</TabsTrigger>
                      <TabsTrigger value="weekly">{t("leaderboard.weekly")}</TabsTrigger>
                      <TabsTrigger value="monthly">{t("leaderboard.monthly")}</TabsTrigger>
                      <TabsTrigger value="all">{t("leaderboard.allTime")}</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>
                <div className="rounded-md border bg-card p-1">
                  <Tabs value={category} onValueChange={setCategory}>
                    <TabsList>
                      <TabsTrigger value="productivity">{t("leaderboard.productivity")}</TabsTrigger>
                      <TabsTrigger value="coding">{t("leaderboard.codingTime")}</TabsTrigger>
                      <TabsTrigger value="focus">{t("leaderboard.focusScore")}</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>
              </div>

              <div className="flex w-full items-center gap-3 md:w-auto">
                <div className="flex items-center gap-3">
                  <span className="text-sm text-muted-foreground">{t("leaderboard.teamFilter")}:</span>
                  <Select value={team} onValueChange={setTeam}>
                    <SelectTrigger className="w-[160px]">
                      <SelectValue placeholder={t("leaderboard.teamFilter") as any} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">{t("leaderboard.allTeams")}</SelectItem>
                      <SelectItem value="mine">{t("leaderboard.myTeam")}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="ml-auto w-full md:w-[240px]">
                  <Input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t("leaderboard.searchPlaceholder")}
                  />
                </div>
              </div>
            </div>

            {/* KPI Cards */}
            <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              <Card className="transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Crown className="h-5 w-5 text-primary" /> {t("leaderboard.topPerformer")}
                  </CardTitle>
                  <CardDescription>
                    {t("leaderboard.timeframe")}: {t(
                      timeframe === "daily"
                        ? "leaderboard.daily"
                        : timeframe === "weekly"
                        ? "leaderboard.weekly"
                        : timeframe === "monthly"
                        ? "leaderboard.monthly"
                        : "leaderboard.allTime"
                    )}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src="/placeholder.svg?height=40&width=40" alt="top" />
                      <AvatarFallback>{top ? top.initials : "--"}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{top ? top.name : "—"}</div>
                      <div className="text-sm text-muted-foreground">{top ? top.score : "—"} {t("leaderboard.points")}</div>
                    </div>
                  </div>
                  <Badge variant="secondary" className="gap-1">
                    <Award className="h-4 w-4" /> {t("leaderboard.score")}
                  </Badge>
                </CardContent>
              </Card>

              <Card className="transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
                <CardHeader>
                  <CardTitle>{t("leaderboard.teamAverage")}</CardTitle>
                  <CardDescription>{t("leaderboard.productivity")}</CardDescription>
                </CardHeader>
                <CardContent className="flex items-end justify-between">
                  <div>
                    <div className="text-3xl font-bold">{teamAvg}</div>
                    <div className="text-sm text-muted-foreground">{t("leaderboard.points")}</div>
                  </div>
                  <Badge variant="outline" className="gap-1">
                    <Flame className="h-4 w-4 text-primary" /> {t("leaderboard.streak")}: 7d
                  </Badge>
                </CardContent>
              </Card>

              <Card className="transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
                <CardHeader>
                  <CardTitle>{t("leaderboard.yourRank")}</CardTitle>
                  <CardDescription>{t("leaderboard.category")}: {t("leaderboard.productivity")}</CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-between">
                  <div className="text-3xl font-bold">{yourRank ? `#${yourRank}` : "—"}</div>
                  <Badge>{t("leaderboard.score")}: {sorted[yourRank - 1]?.score ?? "—"}</Badge>
                </CardContent>
              </Card>
            </div>

            {/* Table */}
            <Card className="transition-all duration-200 hover:shadow-md">
              <CardHeader>
                <CardTitle>{t("leaderboard.title")}</CardTitle>
                <CardDescription>
                  {t("leaderboard.timeframe")}: {t(timeframe === "daily" ? "leaderboard.daily" : timeframe === "weekly" ? "leaderboard.weekly" : timeframe === "monthly" ? "leaderboard.monthly" : "leaderboard.allTime")}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-3 flex items-center justify-between gap-3">
                  <div className="text-sm text-muted-foreground">
                    {t("leaderboard.rowsPerPage")}:
                  </div>
                  <Select
                    value={String(rowsPerPage)}
                    onValueChange={(v) => {
                      setRowsPerPage(Number(v))
                      setPage(1)
                    }}
                  >
                    <SelectTrigger className="w-[120px]"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {[5, 10, 20].map((n) => (
                        <SelectItem key={n} value={String(n)}>
                          {n}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[60px]">{t("leaderboard.rank")}</TableHead>
                      <TableHead>
                        <button onClick={() => sortBy("name")} className="flex items-center gap-1">
                          {t("leaderboard.developer")} <SortIcon active={sortKey === "name"} />
                        </button>
                      </TableHead>
                      <TableHead className="text-right">
                        <button onClick={() => sortBy("score")} className="ml-auto flex items-center gap-1">
                          {t("leaderboard.score")} <SortIcon active={sortKey === "score"} />
                        </button>
                      </TableHead>
                      <TableHead className="text-right">
                        <button onClick={() => sortBy("time")} className="ml-auto flex items-center gap-1">
                          {t("leaderboard.time")} <SortIcon active={sortKey === "time"} />
                        </button>
                      </TableHead>
                      <TableHead className="text-right">
                        <button onClick={() => sortBy("focus")} className="ml-auto flex items-center gap-1">
                          {t("leaderboard.focus")} <SortIcon active={sortKey === "focus"} />
                        </button>
                      </TableHead>
                      <TableHead className="text-right">
                        <button onClick={() => sortBy("streak")} className="ml-auto flex items-center gap-1">
                          {t("leaderboard.streak")} <SortIcon active={sortKey === "streak"} />
                        </button>
                      </TableHead>
                      <TableHead className="text-right">{t("leaderboard.badges")}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {loading
                      ? Array.from({ length: rowsPerPage }).map((_, i) => (
                          <TableRow key={`sk-${i}`}>
                            <TableCell className="font-medium">
                              <Skeleton className="h-4 w-10" />
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-3">
                                <Skeleton className="h-8 w-8 rounded-full" />
                                <Skeleton className="h-4 w-40" />
                              </div>
                            </TableCell>
                            <TableCell className="text-right"><Skeleton className="ml-auto h-4 w-14" /></TableCell>
                            <TableCell className="text-right"><Skeleton className="ml-auto h-4 w-14" /></TableCell>
                            <TableCell className="text-right"><Skeleton className="ml-auto h-4 w-12" /></TableCell>
                            <TableCell className="text-right"><Skeleton className="ml-auto h-4 w-10" /></TableCell>
                            <TableCell className="text-right"><Skeleton className="ml-auto h-4 w-12" /></TableCell>
                          </TableRow>
                        ))
                      : pageItems.length === 0
                      ? (
                          <TableRow>
                            <TableCell colSpan={7} className="h-24 text-center text-sm text-muted-foreground">
                              {t("leaderboard.noResults")}
                            </TableCell>
                          </TableRow>
                        )
                      : (
                          pageItems.map((d, i) => (
                            <TableRow key={`${d.name}-${i}`} className={d.name === currentUser ? "bg-muted/40" : undefined}>
                              <TableCell className="font-medium">#{startIndex + i + 1}</TableCell>
                              <TableCell>
                                <div className="flex items-center gap-3">
                                  <Avatar className="h-8 w-8">
                                    <AvatarImage src="/placeholder.svg?height=32&width=32" alt={d.name} />
                                    <AvatarFallback>{d.initials}</AvatarFallback>
                                  </Avatar>
                                  <div className="flex items-center gap-2">
                                    <span className="font-medium">{d.name}</span>
                                    {d.myTeam && <Badge variant="secondary">{t("leaderboard.myTeam")}</Badge>}
                                  </div>
                                </div>
                              </TableCell>
                              <TableCell className="text-right">{d.score}</TableCell>
                              <TableCell className="text-right">{fmtTime(d.timeMin)}</TableCell>
                              <TableCell className="text-right">{d.focusPct}%</TableCell>
                              <TableCell className="text-right">{d.streakDays}d</TableCell>
                              <TableCell className="text-right">
                                <div className="flex items-center justify-end gap-1">
                                  <Award className="h-4 w-4 text-primary" />
                                  <Flame className="h-4 w-4 text-orange-500" />
                                </div>
                              </TableCell>
                            </TableRow>
                          ))
                        )}
                  </TableBody>
                </Table>

                <div className="mt-4 flex flex-col items-center justify-between gap-3 md:flex-row">
                  <div className="text-sm text-muted-foreground">
                    {startIndex + 1}-{Math.min(startIndex + rowsPerPage, sorted.length)} / {sorted.length}
                  </div>
                  <Pagination>
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious
                          href="#"
                          onClick={(e) => {
                            e.preventDefault()
                            setPage((p) => Math.max(1, p - 1))
                          }}
                        />
                      </PaginationItem>
                      {Array.from({ length: totalPages }).slice(0, 5).map((_, idx) => {
                        const p = idx + 1
                        return (
                          <PaginationItem key={p}>
                            <PaginationLink
                              href="#"
                              isActive={p === currentPage}
                              onClick={(e) => {
                                e.preventDefault()
                                setPage(p)
                              }}
                            >
                              {p}
                            </PaginationLink>
                          </PaginationItem>
                        )
                      })}
                      <PaginationItem>
                        <PaginationNext
                          href="#"
                          onClick={(e) => {
                            e.preventDefault()
                            setPage((p) => Math.min(totalPages, p + 1))
                          }}
                        />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </div>
              </CardContent>
              </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
