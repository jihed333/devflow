"use client"

import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Line, LineChart, XAxis, YAxis, CartesianGrid, Bar, BarChart } from "recharts"
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import {
  Target,
  Calendar,
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingUp,
  TrendingDown,
  Users,
  DollarSign,
  Plus,
} from "lucide-react"

export default function ProjectHealthPage() {
  const projects = [
    {
      id: "devflow-frontend",
      name: "DevFlow Frontend",
      status: "on-track",
      progress: 78,
      startDate: "2024-03-01",
      endDate: "2024-07-15",
      budget: 150000,
      spent: 98000,
      team: 4,
      tasksTotal: 45,
      tasksCompleted: 35,
      risks: 2,
      milestones: { completed: 3, total: 5 },
    },
    {
      id: "api-integration",
      name: "API Integration",
      status: "at-risk",
      progress: 65,
      startDate: "2024-02-15",
      endDate: "2024-06-30",
      budget: 80000,
      spent: 62000,
      team: 3,
      tasksTotal: 32,
      tasksCompleted: 21,
      risks: 4,
      milestones: { completed: 2, total: 4 },
    },
    {
      id: "mobile-app",
      name: "Mobile Application",
      status: "delayed",
      progress: 45,
      startDate: "2024-04-01",
      endDate: "2024-08-31",
      budget: 200000,
      spent: 75000,
      team: 5,
      tasksTotal: 60,
      tasksCompleted: 27,
      risks: 6,
      milestones: { completed: 1, total: 6 },
    },
  ]

  const burndownData = [
    { day: "Day 1", ideal: 100, devflow: 100, api: 100, mobile: 100 },
    { day: "Day 5", ideal: 85, devflow: 92, api: 88, mobile: 95 },
    { day: "Day 10", ideal: 70, devflow: 78, api: 75, mobile: 85 },
    { day: "Day 15", ideal: 55, devflow: 65, api: 68, mobile: 78 },
    { day: "Day 20", ideal: 40, devflow: 48, api: 55, mobile: 70 },
    { day: "Day 25", ideal: 25, devflow: 32, api: 45, mobile: 65 },
    { day: "Day 30", ideal: 10, devflow: 18, api: 35, mobile: 55 },
  ]

  const velocityData = [
    { sprint: "Sprint 1", devflow: 42, api: 28, mobile: 35 },
    { sprint: "Sprint 2", devflow: 38, api: 25, mobile: 32 },
    { sprint: "Sprint 3", devflow: 51, api: 30, mobile: 28 },
    { sprint: "Sprint 4", devflow: 47, api: 32, mobile: 30 },
    { sprint: "Sprint 5", devflow: 55, api: 35, mobile: 33 },
  ]

  const chartConfig = {
    ideal: { label: "Ideal", color: "hsl(var(--muted-foreground))" },
    devflow: { label: "DevFlow Frontend", color: "hsl(var(--chart-1))" },
    api: { label: "API Integration", color: "hsl(var(--chart-2))" },
    mobile: { label: "Mobile App", color: "hsl(var(--chart-3))" },
  } satisfies ChartConfig

  const getStatusColor = (status: string) => {
    switch (status) {
      case "on-track":
        return "bg-success"
      case "at-risk":
        return "bg-accent"
      case "delayed":
        return "bg-destructive"
      default:
        return "bg-muted"
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "on-track":
        return <Badge className="bg-success text-success-foreground">On Track</Badge>
      case "at-risk":
        return <Badge variant="secondary">At Risk</Badge>
      case "delayed":
        return <Badge variant="destructive">Delayed</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  const getRiskLevel = (risks: number) => {
    if (risks <= 2) return { level: "Low", color: "text-success" }
    if (risks <= 4) return { level: "Medium", color: "text-accent" }
    return { level: "High", color: "text-destructive" }
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar className="hidden w-64 md:block" />

      <div className="flex flex-1 flex-col">
        <Header />

        <main className="flex-1 overflow-auto p-4 md:p-6">
          <div className="mx-auto max-w-7xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold">Project Health Dashboard</h1>
                <p className="text-muted-foreground">Monitor project progress, risks, and key metrics</p>
              </div>
              <div className="flex items-center gap-2">
                <Select defaultValue="all">
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Filter projects" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Projects</SelectItem>
                    <SelectItem value="on-track">On Track</SelectItem>
                    <SelectItem value="at-risk">At Risk</SelectItem>
                    <SelectItem value="delayed">Delayed</SelectItem>
                  </SelectContent>
                </Select>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  New Project
                </Button>
              </div>
            </div>

            {/* Project Overview Cards */}
            <div className="mb-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {projects.map((project) => {
                const riskLevel = getRiskLevel(project.risks)
                return (
                  <Card key={project.id} className="cursor-pointer transition-all hover:shadow-md">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{project.name}</CardTitle>
                        {getStatusBadge(project.status)}
                      </div>
                      <CardDescription>
                        {project.startDate} - {project.endDate}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span className="font-medium">{project.progress}%</span>
                        </div>
                        <Progress value={project.progress} className="h-2" />
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Budget</p>
                          <p className="font-medium">
                            ${(project.spent / 1000).toFixed(0)}k / ${(project.budget / 1000).toFixed(0)}k
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Team Size</p>
                          <p className="font-medium">{project.team} members</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Tasks</p>
                          <p className="font-medium">
                            {project.tasksCompleted}/{project.tasksTotal}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Risk Level</p>
                          <p className={`font-medium ${riskLevel.color}`}>{riskLevel.level}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Milestones</span>
                        <span className="font-medium">
                          {project.milestones.completed}/{project.milestones.total}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            <Tabs defaultValue="burndown" className="space-y-6">
              <TabsList>
                <TabsTrigger value="burndown">Burndown Analysis</TabsTrigger>
                <TabsTrigger value="velocity">Team Velocity</TabsTrigger>
                <TabsTrigger value="risks">Risk Management</TabsTrigger>
                <TabsTrigger value="timeline">Timeline View</TabsTrigger>
              </TabsList>

              <TabsContent value="burndown" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingDown className="h-5 w-5 text-primary" />
                      Project Burndown Charts
                    </CardTitle>
                    <CardDescription>Progress tracking across all active projects</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ChartContainer config={chartConfig}>
                      <LineChart data={burndownData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="day" />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Line
                          type="monotone"
                          dataKey="ideal"
                          stroke="var(--color-ideal)"
                          strokeDasharray="5 5"
                          name="Ideal"
                        />
                        <Line
                          type="monotone"
                          dataKey="devflow"
                          stroke="var(--color-devflow)"
                          strokeWidth={2}
                          name="DevFlow Frontend"
                        />
                        <Line
                          type="monotone"
                          dataKey="api"
                          stroke="var(--color-api)"
                          strokeWidth={2}
                          name="API Integration"
                        />
                        <Line
                          type="monotone"
                          dataKey="mobile"
                          stroke="var(--color-mobile)"
                          strokeWidth={2}
                          name="Mobile App"
                        />
                      </LineChart>
                    </ChartContainer>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <Card>
                    <CardHeader>
                      <CardTitle>Deadline Adherence</CardTitle>
                      <CardDescription>Project timeline performance</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {projects.map((project) => (
                        <div key={project.id} className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="font-medium">{project.name}</span>
                            <span>{project.progress}% complete</span>
                          </div>
                          <Progress value={project.progress} className="h-2" />
                          <div className="flex justify-between text-xs text-muted-foreground">
                            <span>Started: {project.startDate}</span>
                            <span>Due: {project.endDate}</span>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Budget Utilization</CardTitle>
                      <CardDescription>Spending vs. allocated budget</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {projects.map((project) => (
                        <div key={project.id} className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="font-medium">{project.name}</span>
                            <span>
                              ${(project.spent / 1000).toFixed(0)}k / ${(project.budget / 1000).toFixed(0)}k
                            </span>
                          </div>
                          <Progress value={(project.spent / project.budget) * 100} className="h-2" />
                          <div className="flex justify-between text-xs text-muted-foreground">
                            <span>{Math.round((project.spent / project.budget) * 100)}% utilized</span>
                            <span>${((project.budget - project.spent) / 1000).toFixed(0)}k remaining</span>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="velocity" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-primary" />
                      Team Velocity Comparison
                    </CardTitle>
                    <CardDescription>Sprint velocity trends across projects</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ChartContainer config={chartConfig}>
                      <BarChart data={velocityData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="sprint" />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Bar dataKey="devflow" fill="var(--color-devflow)" name="DevFlow Frontend" />
                        <Bar dataKey="api" fill="var(--color-api)" name="API Integration" />
                        <Bar dataKey="mobile" fill="var(--color-mobile)" name="Mobile App" />
                      </BarChart>
                    </ChartContainer>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                  <Card>
                    <CardHeader>
                      <CardTitle>Velocity Trends</CardTitle>
                      <CardDescription>Sprint performance analysis</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">DevFlow Frontend</span>
                        <div className="flex items-center text-success text-sm">
                          <TrendingUp className="h-3 w-3 mr-1" />
                          +17% velocity
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">API Integration</span>
                        <div className="flex items-center text-success text-sm">
                          <TrendingUp className="h-3 w-3 mr-1" />
                          +25% velocity
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Mobile App</span>
                        <div className="flex items-center text-destructive text-sm">
                          <TrendingDown className="h-3 w-3 mr-1" />
                          -6% velocity
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Capacity Planning</CardTitle>
                      <CardDescription>Resource allocation efficiency</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {projects.map((project) => (
                        <div key={project.id} className="flex items-center justify-between">
                          <span className="text-sm font-medium">{project.name}</span>
                          <div className="text-right text-sm">
                            <p className="font-medium">{project.team} members</p>
                            <p className="text-muted-foreground">
                              {Math.round((project.tasksCompleted / project.tasksTotal) * 100)}% efficiency
                            </p>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Sprint Goals</CardTitle>
                      <CardDescription>Achievement vs. targets</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Story Points Delivered</span>
                          <span>142/150</span>
                        </div>
                        <Progress value={95} className="h-2" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Quality Gates Passed</span>
                          <span>8/9</span>
                        </div>
                        <Progress value={89} className="h-2" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Sprint Commitment</span>
                          <span>95%</span>
                        </div>
                        <Progress value={95} className="h-2" />
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="risks" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-primary" />
                      Risk Assessment Matrix
                    </CardTitle>
                    <CardDescription>Current project risks and mitigation strategies</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between rounded-lg border p-4">
                        <div className="flex items-center gap-3">
                          <div className="h-3 w-3 rounded-full bg-destructive"></div>
                          <div>
                            <p className="font-medium">Mobile App - Performance Issues</p>
                            <p className="text-sm text-muted-foreground">
                              App performance below acceptable thresholds on older devices
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="destructive">High Risk</Badge>
                          <Badge variant="secondary">In Progress</Badge>
                        </div>
                      </div>

                      <div className="flex items-center justify-between rounded-lg border p-4">
                        <div className="flex items-center gap-3">
                          <div className="h-3 w-3 rounded-full bg-accent"></div>
                          <div>
                            <p className="font-medium">API Integration - Third-party Dependencies</p>
                            <p className="text-sm text-muted-foreground">
                              External API rate limits affecting integration timeline
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary">Medium Risk</Badge>
                          <Badge variant="outline">Monitoring</Badge>
                        </div>
                      </div>

                      <div className="flex items-center justify-between rounded-lg border p-4">
                        <div className="flex items-center gap-3">
                          <div className="h-3 w-3 rounded-full bg-success"></div>
                          <div>
                            <p className="font-medium">DevFlow Frontend - Resource Availability</p>
                            <p className="text-sm text-muted-foreground">
                              Key team member vacation during critical sprint
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">Low Risk</Badge>
                          <Badge className="bg-success text-success-foreground">Mitigated</Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <Card>
                    <CardHeader>
                      <CardTitle>Risk Distribution</CardTitle>
                      <CardDescription>Risk levels across projects</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">High Risk Issues</span>
                          <Badge variant="destructive">3</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Medium Risk Issues</span>
                          <Badge variant="secondary">5</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Low Risk Issues</span>
                          <Badge variant="outline">4</Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Mitigated Risks</span>
                          <Badge className="bg-success text-success-foreground">8</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Mitigation Actions</CardTitle>
                      <CardDescription>Active risk mitigation strategies</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-success" />
                          <span className="text-sm">Performance optimization sprint planned</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-accent" />
                          <span className="text-sm">Alternative API provider evaluation</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-success" />
                          <span className="text-sm">Cross-training completed for coverage</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-accent" />
                          <span className="text-sm">Additional QA resources allocated</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="timeline" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-primary" />
                      Project Timeline Overview
                    </CardTitle>
                    <CardDescription>Gantt-style view of project schedules and milestones</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {projects.map((project) => (
                        <div key={project.id} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <h3 className="font-medium">{project.name}</h3>
                            <div className="flex items-center gap-2">
                              {getStatusBadge(project.status)}
                              <span className="text-sm text-muted-foreground">{project.progress}%</span>
                            </div>
                          </div>
                          <div className="relative">
                            <div className="h-6 w-full rounded-full bg-muted">
                              <div
                                className={`h-full rounded-full ${getStatusColor(project.status)}`}
                                style={{ width: `${project.progress}%` }}
                              ></div>
                            </div>
                            <div className="mt-1 flex justify-between text-xs text-muted-foreground">
                              <span>{project.startDate}</span>
                              <span>{project.endDate}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-4 text-sm">
                            <div className="flex items-center gap-1">
                              <Users className="h-3 w-3" />
                              <span>{project.team} members</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Target className="h-3 w-3" />
                              <span>
                                {project.milestones.completed}/{project.milestones.total} milestones
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              <DollarSign className="h-3 w-3" />
                              <span>${(project.spent / 1000).toFixed(0)}k spent</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <Card>
                    <CardHeader>
                      <CardTitle>Upcoming Milestones</CardTitle>
                      <CardDescription>Key deliverables and deadlines</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between rounded-lg border p-3">
                          <div>
                            <p className="font-medium">DevFlow Frontend Beta Release</p>
                            <p className="text-sm text-muted-foreground">June 15, 2024</p>
                          </div>
                          <Badge className="bg-success text-success-foreground">On Track</Badge>
                        </div>
                        <div className="flex items-center justify-between rounded-lg border p-3">
                          <div>
                            <p className="font-medium">API Integration Testing</p>
                            <p className="text-sm text-muted-foreground">June 30, 2024</p>
                          </div>
                          <Badge variant="secondary">At Risk</Badge>
                        </div>
                        <div className="flex items-center justify-between rounded-lg border p-3">
                          <div>
                            <p className="font-medium">Mobile App MVP</p>
                            <p className="text-sm text-muted-foreground">July 31, 2024</p>
                          </div>
                          <Badge variant="destructive">Delayed</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Resource Timeline</CardTitle>
                      <CardDescription>Team allocation across project phases</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Development Phase</span>
                            <span>12 developers</span>
                          </div>
                          <Progress value={75} className="h-2" />
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Testing Phase</span>
                            <span>6 QA engineers</span>
                          </div>
                          <Progress value={45} className="h-2" />
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Deployment Phase</span>
                            <span>3 DevOps engineers</span>
                          </div>
                          <Progress value={20} className="h-2" />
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
