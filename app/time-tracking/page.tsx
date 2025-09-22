"use client"

import { useState, useEffect } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Play, Pause, Square, Clock, Plus, Edit, Trash2 } from "lucide-react"

type TimeEntry = {
  id: string
  task: string
  project: string
  duration: string
  startTime: string
  endTime: string
  category: "coding" | "meeting" | "research" | "break"
}

export default function TimeTrackingPage() {
  const [isRunning, setIsRunning] = useState(false)
  const [currentTime, setCurrentTime] = useState("00:00:00")
  const [currentTask, setCurrentTask] = useState("Working on dashboard components")
  const [selectedProject, setSelectedProject] = useState("DevFlow Frontend")

  const timeEntries: TimeEntry[] = [
    {
      id: "1",
      task: "Implement login page",
      project: "DevFlow Frontend",
      duration: "2h 15m",
      startTime: "9:00 AM",
      endTime: "11:15 AM",
      category: "coding",
    },
    {
      id: "2",
      task: "Daily standup meeting",
      project: "DevFlow Frontend",
      duration: "30m",
      startTime: "11:30 AM",
      endTime: "12:00 PM",
      category: "meeting",
    },
    {
      id: "3",
      task: "Research UI patterns",
      project: "DevFlow Frontend",
      duration: "45m",
      startTime: "1:00 PM",
      endTime: "1:45 PM",
      category: "research",
    },
    {
      id: "4",
      task: "Code review session",
      project: "API Integration",
      duration: "1h 30m",
      startTime: "2:00 PM",
      endTime: "3:30 PM",
      category: "coding",
    },
  ]

  // Simulate timer
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isRunning) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          const [hours, minutes, seconds] = prev.split(":").map(Number)
          const totalSeconds = hours * 3600 + minutes * 60 + seconds + 1
          const newHours = Math.floor(totalSeconds / 3600)
          const newMinutes = Math.floor((totalSeconds % 3600) / 60)
          const newSeconds = totalSeconds % 60
          return `${newHours.toString().padStart(2, "0")}:${newMinutes.toString().padStart(2, "0")}:${newSeconds.toString().padStart(2, "0")}`
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isRunning])

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "coding":
        return "bg-secondary"
      case "meeting":
        return "bg-primary"
      case "research":
        return "bg-accent"
      case "break":
        return "bg-success"
      default:
        return "bg-muted"
    }
  }

  const getCategoryBadgeVariant = (category: string) => {
    switch (category) {
      case "coding":
        return "secondary"
      case "meeting":
        return "default"
      case "research":
        return "outline"
      case "break":
        return "secondary"
      default:
        return "outline"
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar className="hidden w-64 md:block" />

      <div className="flex flex-1 flex-col">
        <Header />

        <main className="flex-1 overflow-auto p-4 md:p-6">
          <div className="mx-auto max-w-6xl">
            <h1 className="mb-6 text-2xl font-bold">Time Tracking</h1>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {/* Active Timer */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" />
                    Active Timer
                  </CardTitle>
                  <CardDescription>Track your current work session</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="text-center">
                    <div className="text-4xl font-mono font-bold text-primary">{currentTime}</div>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {isRunning ? "Timer running" : "Timer stopped"}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="current-task">Current Task</Label>
                      <Input
                        id="current-task"
                        value={currentTask}
                        onChange={(e) => setCurrentTask(e.target.value)}
                        placeholder="What are you working on?"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="project">Project</Label>
                      <Select value={selectedProject} onValueChange={setSelectedProject}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select project" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="DevFlow Frontend">DevFlow Frontend</SelectItem>
                          <SelectItem value="API Integration">API Integration</SelectItem>
                          <SelectItem value="Documentation">Documentation</SelectItem>
                          <SelectItem value="Bug Fixes">Bug Fixes</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex justify-center gap-2">
                    <Button
                      onClick={() => setIsRunning(!isRunning)}
                      className={isRunning ? "bg-accent hover:bg-accent/90" : "bg-success hover:bg-success/90"}
                    >
                      {isRunning ? <Pause className="mr-2 h-4 w-4" /> : <Play className="mr-2 h-4 w-4" />}
                      {isRunning ? "Pause" : "Start"}
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setIsRunning(false)
                        setCurrentTime("00:00:00")
                      }}
                    >
                      <Square className="mr-2 h-4 w-4" />
                      Stop
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Today's Summary */}
              <Card>
                <CardHeader>
                  <CardTitle>Today's Summary</CardTitle>
                  <CardDescription>Your time breakdown for today</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">Total Time</span>
                      <span className="text-sm font-bold">7h 30m</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Coding</span>
                      <span className="text-sm">5h 15m</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Meetings</span>
                      <span className="text-sm">1h 30m</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Research</span>
                      <span className="text-sm">45m</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-sm font-medium">Activity Timeline</div>
                    <div className="flex h-4 w-full gap-0.5">
                      <div className="h-full flex-1 rounded-sm bg-secondary" title="Coding: 9:00-11:15"></div>
                      <div className="h-full flex-1 rounded-sm bg-primary" title="Meeting: 11:30-12:00"></div>
                      <div className="h-full flex-1 rounded-sm bg-muted" title="Break: 12:00-1:00"></div>
                      <div className="h-full flex-1 rounded-sm bg-accent" title="Research: 1:00-1:45"></div>
                      <div className="h-full flex-1 rounded-sm bg-secondary" title="Coding: 2:00-3:30"></div>
                      <div className="h-full flex-1 rounded-sm bg-secondary" title="Coding: 3:30-5:00"></div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Time Entries */}
              <Card className="lg:col-span-3">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Recent Time Entries</CardTitle>
                      <CardDescription>Your logged time entries for today</CardDescription>
                    </div>
                    <Button size="sm">
                      <Plus className="mr-2 h-4 w-4" />
                      Add Entry
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {timeEntries.map((entry) => (
                      <div key={entry.id} className="flex items-center justify-between rounded-lg border p-4">
                        <div className="flex items-center gap-4">
                          <div className={`h-3 w-3 rounded-full ${getCategoryColor(entry.category)}`}></div>
                          <div className="space-y-1">
                            <p className="font-medium">{entry.task}</p>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <span>{entry.project}</span>
                              <span>•</span>
                              <span>
                                {entry.startTime} - {entry.endTime}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={getCategoryBadgeVariant(entry.category)}>{entry.category}</Badge>
                          <span className="font-medium">{entry.duration}</span>
                          <div className="flex gap-1">
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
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
