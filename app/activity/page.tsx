"use client"

import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { FocusStateTracker } from "@/components/focus-state-tracker"
import { CodingTimeChart } from "@/components/coding-time-chart"
import { ActivityTimeline } from "@/components/activity-timeline"
import { ErgonomicStatus } from "@/components/ergonomic-status"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Activity, Target, Zap } from "lucide-react"

export default function ActivityPage() {
  return (
    <div className="flex h-screen bg-transparent">
      <Sidebar className="hidden w-64 md:block" />

      <div className="flex flex-1 flex-col">
        <Header />

        <main className="flex-1 overflow-auto p-4 md:p-6">
          <div className="mx-auto max-w-7xl">
            <h1 className="mb-6 text-2xl font-bold">Activity & Metrics</h1>

            {/* KPI Summary Bar */}
            <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Active Time Today</p>
                      <p className="text-2xl font-bold">6h 45m</p>
                    </div>
                    <div className="flex items-center text-success">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      <span className="text-sm">+12%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Focus Score</p>
                      <p className="text-2xl font-bold">85%</p>
                    </div>
                    <div className="flex items-center text-success">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      <span className="text-sm">+5%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Tasks Completed</p>
                      <p className="text-2xl font-bold">8</p>
                    </div>
                    <div className="flex items-center text-destructive">
                      <TrendingDown className="h-4 w-4 mr-1" />
                      <span className="text-sm">-2</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Flow State</p>
                      <p className="text-2xl font-bold">2h 30m</p>
                    </div>
                    <div className="flex items-center text-success">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      <span className="text-sm">+45m</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <FocusStateTracker />
              <ErgonomicStatus />
              <CodingTimeChart />
              <ActivityTimeline />
            </div>

            {/* Additional Metrics */}
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-primary" />
                    Daily Goals
                  </CardTitle>
                  <CardDescription>Track your progress towards daily targets</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Coding Time</span>
                      <span>6h 45m / 8h</span>
                    </div>
                    <Progress value={84} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Tasks Completed</span>
                      <span>8 / 10</span>
                    </div>
                    <Progress value={80} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Focus Sessions</span>
                      <span>4 / 6</span>
                    </div>
                    <Progress value={67} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5 text-primary" />
                    Weekly Trends
                  </CardTitle>
                  <CardDescription>Your productivity trends this week</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Average Daily Coding</span>
                    <Badge variant="secondary">6h 20m</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Peak Productivity Hour</span>
                    <Badge variant="secondary">10:00 AM</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Most Used Language</span>
                    <Badge variant="secondary">TypeScript</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Context Switches/Hour</span>
                    <Badge variant="outline">3.2</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-primary" />
                    Productivity Score
                  </CardTitle>
                  <CardDescription>Overall productivity assessment</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center space-y-4">
                    <div className="text-4xl font-bold text-primary">87</div>
                    <div className="space-y-2">
                      <Progress value={87} className="h-3" />
                      <p className="text-sm text-muted-foreground">
                        Excellent productivity! You're in the top 15% of developers.
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="font-medium">Focus Quality</p>
                        <p className="text-muted-foreground">92/100</p>
                      </div>
                      <div>
                        <p className="font-medium">Task Efficiency</p>
                        <p className="text-muted-foreground">83/100</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
