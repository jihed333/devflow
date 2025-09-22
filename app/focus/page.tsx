"use client"

import { useState, useEffect } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Line, LineChart, XAxis, YAxis, CartesianGrid, Bar, BarChart } from "recharts"
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Play, Pause, Target, Clock, Zap, TrendingUp, Brain, Coffee, RotateCcw } from "lucide-react"

export default function FocusModePage() {
  const [isRunning, setIsRunning] = useState(false)
  const [timeLeft, setTimeLeft] = useState(25 * 60) // 25 minutes in seconds
  const [sessionType, setSessionType] = useState<"focus" | "short-break" | "long-break">("focus")
  const [currentTask, setCurrentTask] = useState("Implement user authentication")
  const [sessionsCompleted, setSessionsCompleted] = useState(3)

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((timeLeft) => timeLeft - 1)
      }, 1000)
    } else if (timeLeft === 0) {
      setIsRunning(false)
      // Auto-switch session type when timer completes
      if (sessionType === "focus") {
        setSessionsCompleted((prev) => prev + 1)
        setSessionType(sessionsCompleted % 4 === 3 ? "long-break" : "short-break")
        setTimeLeft(sessionsCompleted % 4 === 3 ? 15 * 60 : 5 * 60)
      } else {
        setSessionType("focus")
        setTimeLeft(25 * 60)
      }
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isRunning, timeLeft, sessionType, sessionsCompleted])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const getSessionDuration = (type: string) => {
    switch (type) {
      case "focus":
        return 25 * 60
      case "short-break":
        return 5 * 60
      case "long-break":
        return 15 * 60
      default:
        return 25 * 60
    }
  }

  const resetTimer = () => {
    setIsRunning(false)
    setTimeLeft(getSessionDuration(sessionType))
  }

  const startTimer = () => setIsRunning(true)
  const pauseTimer = () => setIsRunning(false)

  // Sample data for charts
  const focusData = [
    { day: "Mon", sessions: 6, productivity: 85 },
    { day: "Tue", sessions: 8, productivity: 92 },
    { day: "Wed", sessions: 5, productivity: 78 },
    { day: "Thu", sessions: 7, productivity: 88 },
    { day: "Fri", sessions: 6, productivity: 82 },
    { day: "Sat", sessions: 4, productivity: 90 },
    { day: "Sun", sessions: 3, productivity: 95 },
  ]

  const interruptionData = [
    { hour: "9 AM", interruptions: 2 },
    { hour: "10 AM", interruptions: 1 },
    { hour: "11 AM", interruptions: 3 },
    { hour: "12 PM", interruptions: 0 },
    { hour: "1 PM", interruptions: 0 },
    { hour: "2 PM", interruptions: 1 },
    { hour: "3 PM", interruptions: 2 },
    { hour: "4 PM", interruptions: 1 },
    { hour: "5 PM", interruptions: 0 },
  ]

  const chartConfig = {
    sessions: { label: "Sessions", color: "hsl(var(--chart-1))" },
    productivity: { label: "Productivity", color: "hsl(var(--chart-2))" },
    interruptions: { label: "Interruptions", color: "hsl(var(--chart-3))" },
  } satisfies ChartConfig

  const getSessionColor = () => {
    switch (sessionType) {
      case "focus":
        return "text-primary"
      case "short-break":
        return "text-success"
      case "long-break":
        return "text-warning"
      default:
        return "text-primary"
    }
  }

  const getSessionLabel = () => {
    switch (sessionType) {
      case "focus":
        return "Focus Session"
      case "short-break":
        return "Short Break"
      case "long-break":
        return "Long Break"
      default:
        return "Focus Session"
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar className="hidden w-64 md:block" />

      <div className="flex flex-1 flex-col">
        <Header />

        <main className="flex-1 overflow-auto p-4 md:p-6">
          <div className="mx-auto max-w-7xl">
            <div className="mb-6">
              <h1 className="text-2xl font-bold">Focus Mode</h1>
              <p className="text-muted-foreground">Maximize your productivity with focused work sessions</p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {/* Timer Section */}
              <div className="lg:col-span-2 space-y-6">
                {/* Main Timer */}
                <Card>
                  <CardHeader className="text-center">
                    <CardTitle className={`text-2xl ${getSessionColor()}`}>{getSessionLabel()}</CardTitle>
                    <CardDescription>
                      {sessionType === "focus" ? `Working on: ${currentTask}` : "Take a well-deserved break"}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="text-center">
                      <div className={`text-6xl font-bold ${getSessionColor()}`}>{formatTime(timeLeft)}</div>
                      <Progress
                        value={((getSessionDuration(sessionType) - timeLeft) / getSessionDuration(sessionType)) * 100}
                        className="mt-4 h-2"
                      />
                    </div>

                    <div className="flex justify-center gap-4">
                      {!isRunning ? (
                        <Button onClick={startTimer} size="lg" className="gap-2">
                          <Play className="h-5 w-5" />
                          Start
                        </Button>
                      ) : (
                        <Button onClick={pauseTimer} size="lg" variant="secondary" className="gap-2">
                          <Pause className="h-5 w-5" />
                          Pause
                        </Button>
                      )}
                      <Button onClick={resetTimer} size="lg" variant="outline" className="gap-2">
                        <RotateCcw className="h-5 w-5" />
                        Reset
                      </Button>
                    </div>

                    {sessionType === "focus" && (
                      <div className="space-y-3">
                        <label className="text-sm font-medium">Current Task</label>
                        <Select value={currentTask} onValueChange={setCurrentTask}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Implement user authentication">Implement user authentication</SelectItem>
                            <SelectItem value="Build dashboard components">Build dashboard components</SelectItem>
                            <SelectItem value="API optimization">API optimization</SelectItem>
                            <SelectItem value="Database migration">Database migration</SelectItem>
                            <SelectItem value="Code review">Code review</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Focus Analytics */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-primary" />
                      Focus Analytics
                    </CardTitle>
                    <CardDescription>Track your focus sessions and productivity trends</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ChartContainer config={chartConfig}>
                      <LineChart data={focusData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="day" />
                        <YAxis yAxisId="left" />
                        <YAxis yAxisId="right" orientation="right" />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Bar yAxisId="left" dataKey="sessions" fill="var(--color-sessions)" name="Sessions" />
                        <Line
                          yAxisId="right"
                          type="monotone"
                          dataKey="productivity"
                          stroke="var(--color-productivity)"
                          strokeWidth={2}
                          name="Productivity %"
                        />
                      </LineChart>
                    </ChartContainer>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar Stats */}
              <div className="space-y-6">
                {/* Today's Progress */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5 text-primary" />
                      Today's Progress
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-primary">{sessionsCompleted}</div>
                      <p className="text-sm text-muted-foreground">Sessions Completed</p>
                      <Badge variant="secondary" className="mt-2">
                        Goal: 8 sessions
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Daily Goal</span>
                        <span>{sessionsCompleted}/8</span>
                      </div>
                      <Progress value={(sessionsCompleted / 8) * 100} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Focus Time</span>
                        <span>{sessionsCompleted * 25} min</span>
                      </div>
                      <Progress value={((sessionsCompleted * 25) / 200) * 100} className="h-2" />
                    </div>
                  </CardContent>
                </Card>

                {/* Session Types */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-primary" />
                      Session Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Brain className="h-4 w-4 text-primary" />
                          <span className="text-sm">Focus Session</span>
                        </div>
                        <Badge variant="outline">25 min</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Coffee className="h-4 w-4 text-success" />
                          <span className="text-sm">Short Break</span>
                        </div>
                        <Badge variant="outline">5 min</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Coffee className="h-4 w-4 text-warning" />
                          <span className="text-sm">Long Break</span>
                        </div>
                        <Badge variant="outline">15 min</Badge>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full">
                      Customize Settings
                    </Button>
                  </CardContent>
                </Card>

                {/* Interruption Analysis */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="h-5 w-5 text-primary" />
                      Interruption Analysis
                    </CardTitle>
                    <CardDescription>Today's interruption patterns</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ChartContainer config={chartConfig}>
                      <BarChart data={interruptionData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="hour" />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Bar dataKey="interruptions" fill="var(--color-interruptions)" name="Interruptions" />
                      </BarChart>
                    </ChartContainer>
                    <div className="mt-4 text-center">
                      <div className="text-2xl font-bold text-warning">10</div>
                      <p className="text-sm text-muted-foreground">Total interruptions today</p>
                      <Badge variant="secondary" className="mt-1">
                        -20% from yesterday
                      </Badge>
                    </div>
                  </CardContent>
                </Card>

                {/* Focus Tips */}
                <Card>
                  <CardHeader>
                    <CardTitle>Focus Tips</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="p-3 rounded-lg bg-muted/50">
                      <p className="text-sm font-medium">Minimize Distractions</p>
                      <p className="text-xs text-muted-foreground">
                        Close unnecessary browser tabs and turn off non-essential notifications
                      </p>
                    </div>
                    <div className="p-3 rounded-lg bg-muted/50">
                      <p className="text-sm font-medium">Stay Hydrated</p>
                      <p className="text-xs text-muted-foreground">
                        Keep a water bottle nearby to maintain focus and energy levels
                      </p>
                    </div>
                    <div className="p-3 rounded-lg bg-muted/50">
                      <p className="text-sm font-medium">Take Real Breaks</p>
                      <p className="text-xs text-muted-foreground">
                        Step away from your screen during breaks to rest your eyes and mind
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
