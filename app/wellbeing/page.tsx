"use client"

import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Line, LineChart, XAxis, YAxis, CartesianGrid } from "recharts"
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Heart, Activity, Moon, Coffee, Zap, AlertTriangle, CheckCircle, Clock, Target, TrendingUp } from "lucide-react"

export default function WellbeingDashboard() {
  // Sample data for charts
  const weeklyTrends = [
    { day: "Mon", stress: 3, energy: 7, focus: 8, sleep: 7 },
    { day: "Tue", stress: 4, energy: 6, focus: 7, sleep: 6 },
    { day: "Wed", stress: 5, energy: 5, focus: 6, sleep: 6 },
    { day: "Thu", stress: 6, energy: 4, focus: 5, sleep: 5 },
    { day: "Fri", stress: 4, energy: 6, focus: 7, sleep: 7 },
    { day: "Sat", stress: 2, energy: 8, focus: 9, sleep: 8 },
    { day: "Sun", stress: 2, energy: 8, focus: 8, sleep: 8 },
  ]

  const breakData = [
    { time: "9:00", taken: true, duration: 5 },
    { time: "10:30", taken: true, duration: 10 },
    { time: "12:00", taken: true, duration: 30 },
    { time: "14:30", taken: false, duration: 0 },
    { time: "16:00", taken: true, duration: 15 },
    { time: "17:30", taken: false, duration: 0 },
  ]

  const chartConfig = {
    stress: { label: "Stress Level", color: "hsl(var(--chart-1))" },
    energy: { label: "Energy Level", color: "hsl(var(--chart-2))" },
    focus: { label: "Focus Quality", color: "hsl(var(--chart-3))" },
    sleep: { label: "Sleep Quality", color: "hsl(var(--chart-4))" },
  } satisfies ChartConfig

  const getStressLevel = (level: number) => {
    if (level <= 3) return { label: "Low", color: "text-success", bg: "bg-success" }
    if (level <= 6) return { label: "Moderate", color: "text-warning", bg: "bg-warning" }
    return { label: "High", color: "text-destructive", bg: "bg-destructive" }
  }

  const currentStress = 4
  const stressInfo = getStressLevel(currentStress)

  return (
    <div className="flex h-screen bg-background">
      <Sidebar className="hidden w-64 md:block" />

      <div className="flex flex-1 flex-col">
        <Header />

        <main className="flex-1 overflow-auto p-4 md:p-6">
          <div className="mx-auto max-w-7xl">
            <div className="mb-6">
              <h1 className="text-2xl font-bold">Wellbeing Dashboard</h1>
              <p className="text-muted-foreground">Monitor your health, stress, and work-life balance</p>
            </div>

            {/* Current Status Cards */}
            <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Stress Level</p>
                      <p className={`text-2xl font-bold ${stressInfo.color}`}>{stressInfo.label}</p>
                      <p className="text-xs text-muted-foreground">{currentStress}/10</p>
                    </div>
                    <Heart className={`h-8 w-8 ${stressInfo.color}`} />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Energy Level</p>
                      <p className="text-2xl font-bold text-success">Good</p>
                      <p className="text-xs text-muted-foreground">7/10</p>
                    </div>
                    <Zap className="h-8 w-8 text-success" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Sleep Quality</p>
                      <p className="text-2xl font-bold text-primary">7.2h</p>
                      <p className="text-xs text-muted-foreground">Last night</p>
                    </div>
                    <Moon className="h-8 w-8 text-primary" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Break Adherence</p>
                      <p className="text-2xl font-bold text-warning">67%</p>
                      <p className="text-xs text-muted-foreground">4/6 breaks taken</p>
                    </div>
                    <Coffee className="h-8 w-8 text-warning" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Tabs defaultValue="overview" className="space-y-6">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="ergonomics">Ergonomics</TabsTrigger>
                <TabsTrigger value="breaks">Break Management</TabsTrigger>
                <TabsTrigger value="balance">Work-Life Balance</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  {/* Weekly Trends */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="h-5 w-5 text-primary" />
                        Weekly Wellbeing Trends
                      </CardTitle>
                      <CardDescription>Track your stress, energy, focus, and sleep patterns</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ChartContainer config={chartConfig}>
                        <LineChart data={weeklyTrends}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="day" />
                          <YAxis domain={[0, 10]} />
                          <ChartTooltip content={<ChartTooltipContent />} />
                          <Line
                            type="monotone"
                            dataKey="stress"
                            stroke="var(--color-stress)"
                            strokeWidth={2}
                            name="Stress"
                          />
                          <Line
                            type="monotone"
                            dataKey="energy"
                            stroke="var(--color-energy)"
                            strokeWidth={2}
                            name="Energy"
                          />
                          <Line
                            type="monotone"
                            dataKey="focus"
                            stroke="var(--color-focus)"
                            strokeWidth={2}
                            name="Focus"
                          />
                          <Line
                            type="monotone"
                            dataKey="sleep"
                            stroke="var(--color-sleep)"
                            strokeWidth={2}
                            name="Sleep"
                          />
                        </LineChart>
                      </ChartContainer>
                    </CardContent>
                  </Card>

                  {/* Recommendations */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Target className="h-5 w-5 text-primary" />
                        Personalized Recommendations
                      </CardTitle>
                      <CardDescription>AI-powered suggestions to improve your wellbeing</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                        <CheckCircle className="h-5 w-5 text-success mt-0.5" />
                        <div>
                          <p className="text-sm font-medium">Take a 10-minute walk</p>
                          <p className="text-xs text-muted-foreground">
                            Your stress level is elevated. A short walk can help reduce cortisol levels.
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                        <AlertTriangle className="h-5 w-5 text-warning mt-0.5" />
                        <div>
                          <p className="text-sm font-medium">Adjust your workspace</p>
                          <p className="text-xs text-muted-foreground">
                            Poor posture detected. Consider raising your monitor to eye level.
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                        <Moon className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <p className="text-sm font-medium">Optimize sleep schedule</p>
                          <p className="text-xs text-muted-foreground">
                            Try going to bed 30 minutes earlier for better sleep quality.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Wellness Score */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5 text-primary" />
                      Overall Wellness Score
                    </CardTitle>
                    <CardDescription>Composite score based on all wellbeing metrics</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-primary">7.2</div>
                        <p className="text-sm text-muted-foreground">Overall Score</p>
                        <Badge variant="secondary" className="mt-2">
                          Good
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Physical Health</span>
                          <span>75%</span>
                        </div>
                        <Progress value={75} className="h-2" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Mental Wellbeing</span>
                          <span>68%</span>
                        </div>
                        <Progress value={68} className="h-2" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Work-Life Balance</span>
                          <span>82%</span>
                        </div>
                        <Progress value={82} className="h-2" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="ergonomics" className="space-y-6">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  {/* Posture Monitoring */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Posture Monitoring</CardTitle>
                      <CardDescription>Real-time posture analysis and feedback</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center">
                        <div className="text-4xl font-bold text-warning">72%</div>
                        <p className="text-sm text-muted-foreground">Current Posture Score</p>
                        <Badge variant="secondary" className="mt-2">
                          Needs Improvement
                        </Badge>
                      </div>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-sm">Head Position</span>
                          <Badge variant="outline">Good</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Shoulder Alignment</span>
                          <Badge variant="secondary">Fair</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Back Posture</span>
                          <Badge variant="destructive">Poor</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Exercise Suggestions */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Exercise Suggestions</CardTitle>
                      <CardDescription>Targeted exercises based on your posture data</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="p-3 rounded-lg border">
                          <p className="font-medium text-sm">Neck Stretches</p>
                          <p className="text-xs text-muted-foreground">5 minutes • Reduces neck tension</p>
                          <Button size="sm" className="mt-2">
                            Start Exercise
                          </Button>
                        </div>
                        <div className="p-3 rounded-lg border">
                          <p className="font-medium text-sm">Shoulder Rolls</p>
                          <p className="text-xs text-muted-foreground">3 minutes • Improves shoulder alignment</p>
                          <Button size="sm" className="mt-2">
                            Start Exercise
                          </Button>
                        </div>
                        <div className="p-3 rounded-lg border">
                          <p className="font-medium text-sm">Back Extension</p>
                          <p className="text-xs text-muted-foreground">5 minutes • Strengthens back muscles</p>
                          <Button size="sm" className="mt-2">
                            Start Exercise
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="breaks" className="space-y-6">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  {/* Break Schedule */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Today's Break Schedule</CardTitle>
                      <CardDescription>Recommended breaks and your adherence</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {breakData.map((breakItem, index) => (
                          <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-3 h-3 rounded-full ${breakItem.taken ? "bg-success" : "bg-muted"}`}
                              ></div>
                              <div>
                                <p className="text-sm font-medium">{breakItem.time}</p>
                                <p className="text-xs text-muted-foreground">
                                  {breakItem.taken ? `${breakItem.duration} min break` : "Missed break"}
                                </p>
                              </div>
                            </div>
                            {breakItem.taken ? (
                              <CheckCircle className="h-4 w-4 text-success" />
                            ) : (
                              <Clock className="h-4 w-4 text-muted-foreground" />
                            )}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Break Timer */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Break Timer</CardTitle>
                      <CardDescription>Next recommended break in 23 minutes</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold">23:45</div>
                        <p className="text-sm text-muted-foreground">Until next break</p>
                      </div>
                      <div className="space-y-2">
                        <Button className="w-full">Take Break Now</Button>
                        <Button variant="outline" className="w-full">
                          Snooze 10 min
                        </Button>
                      </div>
                      <div className="p-3 rounded-lg bg-muted/50">
                        <p className="text-sm font-medium">Suggested Activity</p>
                        <p className="text-xs text-muted-foreground">
                          Stand up and do some light stretching to improve circulation
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="balance" className="space-y-6">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  {/* Work Hours Analysis */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Work Hours Analysis</CardTitle>
                      <CardDescription>Daily work pattern and overtime tracking</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold">8.5h</div>
                          <p className="text-sm text-muted-foreground">Today's work time</p>
                          <Badge variant="secondary" className="mt-1">
                            30 min overtime
                          </Badge>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>This week</span>
                            <span>42.5h / 40h</span>
                          </div>
                          <Progress value={106} className="h-2" />
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>After-hours work</span>
                            <span>2.5h this week</span>
                          </div>
                          <Progress value={25} className="h-2" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Balance Score */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Work-Life Balance Score</CardTitle>
                      <CardDescription>Based on work hours, stress, and recovery time</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-success">8.2</div>
                        <p className="text-sm text-muted-foreground">Balance Score</p>
                        <Badge className="bg-success text-success-foreground mt-2">Excellent</Badge>
                      </div>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-sm">Boundary Respect</span>
                          <Badge variant="outline">Good</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Recovery Time</span>
                          <Badge className="bg-success text-success-foreground">Excellent</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Stress Management</span>
                          <Badge variant="secondary">Fair</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  )
}
