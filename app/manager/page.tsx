"use client"

import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Bar, BarChart, Line, LineChart, XAxis, YAxis, CartesianGrid, Area, AreaChart } from "recharts"
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"
import {
  Users,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Clock,
  Target,
  Activity,
  Download,
  Filter,
  Bell,
} from "lucide-react"
import { CollaborationNetwork } from "@/components/collaboration-network"

export default function ProjectManagerDashboard() {
  // Sample data for charts
  const velocityData = [
    { sprint: "Sprint 1", velocity: 42, planned: 45 },
    { sprint: "Sprint 2", velocity: 38, planned: 40 },
    { sprint: "Sprint 3", velocity: 51, planned: 48 },
    { sprint: "Sprint 4", velocity: 47, planned: 50 },
    { sprint: "Sprint 5", velocity: 55, planned: 52 },
  ]

  const burndownData = [
    { day: "Day 1", ideal: 100, actual: 100 },
    { day: "Day 3", ideal: 85, actual: 92 },
    { day: "Day 5", ideal: 70, actual: 78 },
    { day: "Day 7", ideal: 55, actual: 65 },
    { day: "Day 9", ideal: 40, actual: 48 },
    { day: "Day 11", ideal: 25, actual: 32 },
    { day: "Day 13", ideal: 10, actual: 18 },
    { day: "Day 15", ideal: 0, actual: 5 },
  ]

  const teamActivityData = [
    { hour: "9 AM", alice: 8, bob: 6, charlie: 7, diana: 9 },
    { hour: "10 AM", alice: 9, bob: 8, charlie: 8, diana: 8 },
    { hour: "11 AM", alice: 7, bob: 9, charlie: 9, diana: 7 },
    { hour: "12 PM", alice: 4, bob: 5, charlie: 4, diana: 3 },
    { hour: "1 PM", alice: 2, bob: 3, charlie: 2, diana: 2 },
    { hour: "2 PM", alice: 8, bob: 7, charlie: 8, diana: 9 },
    { hour: "3 PM", alice: 9, bob: 8, charlie: 9, diana: 8 },
    { hour: "4 PM", alice: 8, bob: 9, charlie: 7, diana: 8 },
    { hour: "5 PM", alice: 6, bob: 7, charlie: 6, diana: 5 },
  ]

  const chartConfig = {
    velocity: { label: "Velocity", color: "hsl(var(--chart-1))" },
    planned: { label: "Planned", color: "hsl(var(--chart-2))" },
    ideal: { label: "Ideal", color: "hsl(var(--chart-3))" },
    actual: { label: "Actual", color: "hsl(var(--chart-1))" },
    alice: { label: "Alice", color: "hsl(var(--chart-1))" },
    bob: { label: "Bob", color: "hsl(var(--chart-2))" },
    charlie: { label: "Charlie", color: "hsl(var(--chart-3))" },
    diana: { label: "Diana", color: "hsl(var(--chart-4))" },
  } satisfies ChartConfig

  const teamMembers = [
    {
      name: "Alice Johnson",
      role: "Senior Developer",
      status: "online",
      currentTask: "Implementing user authentication",
      avatar: "/placeholder.svg?height=40&width=40",
      productivity: 92,
      tasksCompleted: 8,
      focusTime: "6h 30m",
    },
    {
      name: "Bob Smith",
      role: "Frontend Developer",
      status: "focus",
      currentTask: "Building dashboard components",
      avatar: "/placeholder.svg?height=40&width=40",
      productivity: 88,
      tasksCompleted: 6,
      focusTime: "5h 45m",
    },
    {
      name: "Charlie Brown",
      role: "Backend Developer",
      status: "online",
      currentTask: "API optimization",
      avatar: "/placeholder.svg?height=40&width=40",
      productivity: 85,
      tasksCompleted: 7,
      focusTime: "4h 20m",
    },
    {
      name: "Diana Prince",
      role: "Full Stack Developer",
      status: "break",
      currentTask: "Database migration",
      avatar: "/placeholder.svg?height=40&width=40",
      productivity: 90,
      tasksCompleted: 9,
      focusTime: "7h 10m",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online":
        return "bg-success"
      case "focus":
        return "bg-primary"
      case "break":
        return "bg-accent"
      case "offline":
        return "bg-muted"
      default:
        return "bg-muted"
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "online":
        return <Badge className="bg-success text-success-foreground">Online</Badge>
      case "focus":
        return <Badge variant="default">Focus Mode</Badge>
      case "break":
        return <Badge variant="secondary">On Break</Badge>
      case "offline":
        return <Badge variant="outline">Offline</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar className="hidden w-64 md:block" />

      <div className="flex flex-1 flex-col">
        <Header />

        <main className="flex-1 overflow-auto p-4 md:p-6">
          <div className="mx-auto max-w-7xl">
            {/* Header with controls */}
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold">Project Manager Dashboard</h1>
                <p className="text-muted-foreground">Monitor team performance and project health</p>
              </div>
              <div className="flex items-center gap-2">
                <Select defaultValue="team1">
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Select team" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="team1">Development Team</SelectItem>
                    <SelectItem value="team2">QA Team</SelectItem>
                    <SelectItem value="team3">DevOps Team</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline">
                  <Filter className="mr-2 h-4 w-4" />
                  Filter
                </Button>
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Export
                </Button>
                <Button variant="outline" size="icon">
                  <Bell className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* KPI Summary Ribbon */}
            <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-5">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Team Velocity</p>
                      <p className="text-2xl font-bold">55</p>
                      <p className="text-xs text-muted-foreground">Story Points</p>
                    </div>
                    <div className="flex items-center text-success">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      <span className="text-sm">+6%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Sprint Progress</p>
                      <p className="text-2xl font-bold">78%</p>
                      <p className="text-xs text-muted-foreground">Completed</p>
                    </div>
                    <div className="flex items-center text-success">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      <span className="text-sm">On Track</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Team Availability</p>
                      <p className="text-2xl font-bold">92%</p>
                      <p className="text-xs text-muted-foreground">Active Now</p>
                    </div>
                    <div className="flex items-center text-success">
                      <CheckCircle className="h-4 w-4 mr-1" />
                      <span className="text-sm">Excellent</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Code Quality</p>
                      <p className="text-2xl font-bold">94%</p>
                      <p className="text-xs text-muted-foreground">Review Score</p>
                    </div>
                    <div className="flex items-center text-success">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      <span className="text-sm">+2%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Deadline Risk</p>
                      <p className="text-2xl font-bold">Low</p>
                      <p className="text-xs text-muted-foreground">2 at risk</p>
                    </div>
                    <div className="flex items-center text-accent">
                      <AlertTriangle className="h-4 w-4 mr-1" />
                      <span className="text-sm">Monitor</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Tabs defaultValue="performance" className="space-y-6">
              <TabsList>
                <TabsTrigger value="performance">Team Performance</TabsTrigger>
                <TabsTrigger value="projects">Project Health</TabsTrigger>
                <TabsTrigger value="collaboration">Collaboration</TabsTrigger>
                <TabsTrigger value="realtime">Real-time Operations</TabsTrigger>
              </TabsList>

              <TabsContent value="performance" className="space-y-6">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  {/* Team Velocity Chart */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="h-5 w-5 text-primary" />
                        Team Velocity
                      </CardTitle>
                      <CardDescription>Sprint-by-sprint velocity tracking with forecasts</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ChartContainer config={chartConfig}>
                        <BarChart data={velocityData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="sprint" />
                          <YAxis />
                          <ChartTooltip content={<ChartTooltipContent />} />
                          <ChartLegend content={<ChartLegendContent />} />
                          <Bar dataKey="planned" fill="var(--color-planned)" name="Planned" />
                          <Bar dataKey="velocity" fill="var(--color-velocity)" name="Actual" />
                        </BarChart>
                      </ChartContainer>
                    </CardContent>
                  </Card>

                  {/* Team Activity Heatmap */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Activity className="h-5 w-5 text-primary" />
                        Team Activity Heatmap
                      </CardTitle>
                      <CardDescription>24-hour activity distribution across team members</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ChartContainer config={chartConfig}>
                        <AreaChart data={teamActivityData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="hour" />
                          <YAxis />
                          <ChartTooltip content={<ChartTooltipContent />} />
                          <Area
                            dataKey="alice"
                            stackId="1"
                            stroke="var(--color-alice)"
                            fill="var(--color-alice)"
                            fillOpacity={0.6}
                          />
                          <Area
                            dataKey="bob"
                            stackId="1"
                            stroke="var(--color-bob)"
                            fill="var(--color-bob)"
                            fillOpacity={0.6}
                          />
                          <Area
                            dataKey="charlie"
                            stackId="1"
                            stroke="var(--color-charlie)"
                            fill="var(--color-charlie)"
                            fillOpacity={0.6}
                          />
                          <Area
                            dataKey="diana"
                            stackId="1"
                            stroke="var(--color-diana)"
                            fill="var(--color-diana)"
                            fillOpacity={0.6}
                          />
                        </AreaChart>
                      </ChartContainer>
                    </CardContent>
                  </Card>
                </div>

                {/* Resource Allocation */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-primary" />
                      Resource Allocation
                    </CardTitle>
                    <CardDescription>Current workload distribution and capacity utilization</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {teamMembers.map((member, index) => (
                        <div key={index} className="flex items-center justify-between rounded-lg border p-4">
                          <div className="flex items-center gap-4">
                            <Avatar>
                              <AvatarImage src={member.avatar || "/placeholder.svg"} />
                              <AvatarFallback>
                                {member.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">{member.name}</p>
                              <p className="text-sm text-muted-foreground">{member.role}</p>
                              <p className="text-xs text-muted-foreground">{member.currentTask}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <p className="text-sm font-medium">Productivity: {member.productivity}%</p>
                              <p className="text-xs text-muted-foreground">
                                {member.tasksCompleted} tasks • {member.focusTime} focus
                              </p>
                            </div>
                            <div className="w-24">
                              <Progress value={member.productivity} className="h-2" />
                            </div>
                            {getStatusBadge(member.status)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="projects" className="space-y-6">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  {/* Sprint Burndown */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <TrendingDown className="h-5 w-5 text-primary" />
                        Sprint Burndown
                      </CardTitle>
                      <CardDescription>Current sprint progress vs. ideal burndown</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ChartContainer config={chartConfig}>
                        <LineChart data={burndownData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="day" />
                          <YAxis />
                          <ChartTooltip content={<ChartTooltipContent />} />
                          <ChartLegend content={<ChartLegendContent />} />
                          <Line
                            type="monotone"
                            dataKey="ideal"
                            stroke="var(--color-ideal)"
                            strokeDasharray="5 5"
                            name="Ideal"
                          />
                          <Line
                            type="monotone"
                            dataKey="actual"
                            stroke="var(--color-actual)"
                            strokeWidth={2}
                            name="Actual"
                          />
                        </LineChart>
                      </ChartContainer>
                    </CardContent>
                  </Card>

                  {/* Project Health Indicators */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Target className="h-5 w-5 text-primary" />
                        Project Health
                      </CardTitle>
                      <CardDescription>Key project health indicators and risks</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Deadline Adherence</span>
                          <span>87%</span>
                        </div>
                        <Progress value={87} className="h-2" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Scope Stability</span>
                          <span>92%</span>
                        </div>
                        <Progress value={92} className="h-2" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Quality Score</span>
                          <span>94%</span>
                        </div>
                        <Progress value={94} className="h-2" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Budget Utilization</span>
                          <span>78%</span>
                        </div>
                        <Progress value={78} className="h-2" />
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Risk Assessment */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-primary" />
                      Risk Assessment
                    </CardTitle>
                    <CardDescription>Current project risks and mitigation status</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between rounded-lg border p-4">
                        <div className="flex items-center gap-3">
                          <div className="h-3 w-3 rounded-full bg-accent"></div>
                          <div>
                            <p className="font-medium">API Integration Delay</p>
                            <p className="text-sm text-muted-foreground">
                              Third-party service dependency causing delays
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary">Medium Risk</Badge>
                          <Badge variant="outline">Mitigating</Badge>
                        </div>
                      </div>
                      <div className="flex items-center justify-between rounded-lg border p-4">
                        <div className="flex items-center gap-3">
                          <div className="h-3 w-3 rounded-full bg-success"></div>
                          <div>
                            <p className="font-medium">Resource Availability</p>
                            <p className="text-sm text-muted-foreground">Team member vacation overlap in Q2</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">Low Risk</Badge>
                          <Badge className="bg-success text-success-foreground">Resolved</Badge>
                        </div>
                      </div>
                      <div className="flex items-center justify-between rounded-lg border p-4">
                        <div className="flex items-center gap-3">
                          <div className="h-3 w-3 rounded-full bg-destructive"></div>
                          <div>
                            <p className="font-medium">Performance Requirements</p>
                            <p className="text-sm text-muted-foreground">
                              Current architecture may not meet scale requirements
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="destructive">High Risk</Badge>
                          <Badge variant="secondary">Planning</Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="collaboration" className="space-y-6">
                <CollaborationNetwork />
              </TabsContent>

              <TabsContent value="realtime" className="space-y-6">
                {/* Team Availability Board */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-primary" />
                      Team Availability Board
                    </CardTitle>
                    <CardDescription>Real-time team member status and current activities</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                      {teamMembers.map((member, index) => (
                        <div key={index} className="rounded-lg border p-4">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="relative">
                              <Avatar>
                                <AvatarImage src={member.avatar || "/placeholder.svg"} />
                                <AvatarFallback>
                                  {member.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                              <div
                                className={`absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-background ${getStatusColor(
                                  member.status,
                                )}`}
                              ></div>
                            </div>
                            <div>
                              <p className="font-medium text-sm">{member.name}</p>
                              <p className="text-xs text-muted-foreground">{member.role}</p>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <p className="text-xs font-medium">Current Task:</p>
                            <p className="text-xs text-muted-foreground">{member.currentTask}</p>
                            <div className="flex justify-between text-xs">
                              <span>Focus Time:</span>
                              <span className="font-medium">{member.focusTime}</span>
                            </div>
                            {getStatusBadge(member.status)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Active Task Distribution */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5 text-primary" />
                      Active Task Distribution
                    </CardTitle>
                    <CardDescription>Current workload balance and task allocation</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        <div className="text-center">
                          <div className="text-2xl font-bold">24</div>
                          <p className="text-sm text-muted-foreground">Active Tasks</p>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold">6</div>
                          <p className="text-sm text-muted-foreground">In Review</p>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold">3</div>
                          <p className="text-sm text-muted-foreground">Blocked</p>
                        </div>
                      </div>
                      <div className="space-y-3">
                        {teamMembers.map((member, index) => (
                          <div key={index} className="flex items-center justify-between">
                            <span className="text-sm font-medium">{member.name}</span>
                            <div className="flex items-center gap-2">
                              <div className="w-32">
                                <Progress value={(member.tasksCompleted / 10) * 100} className="h-2" />
                              </div>
                              <span className="text-sm text-muted-foreground">{member.tasksCompleted}/10</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  )
}
