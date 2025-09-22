"use client"

import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Line, LineChart, XAxis, YAxis, CartesianGrid } from "recharts"
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Users, Search, Filter, TrendingUp, Clock, Target, Code } from "lucide-react"
import Link from "next/link"

export default function TeamPerformancePage() {
  const teamMembers = [
    {
      id: "alice",
      name: "Alice Johnson",
      role: "Senior Developer",
      avatar: "/placeholder.svg?height=60&width=60",
      status: "online",
      productivity: 92,
      weeklyHours: 38.5,
      tasksCompleted: 12,
      codeQuality: 94,
      collaborationScore: 88,
      focusTime: "6h 30m",
      commits: 24,
      reviews: 8,
      skills: ["React", "TypeScript", "Node.js"],
      currentProject: "DevFlow Frontend",
    },
    {
      id: "bob",
      name: "Bob Smith",
      role: "Frontend Developer",
      avatar: "/placeholder.svg?height=60&width=60",
      status: "focus",
      productivity: 88,
      weeklyHours: 40,
      tasksCompleted: 10,
      codeQuality: 91,
      collaborationScore: 85,
      focusTime: "5h 45m",
      commits: 18,
      reviews: 6,
      skills: ["React", "CSS", "JavaScript"],
      currentProject: "DevFlow Frontend",
    },
    {
      id: "charlie",
      name: "Charlie Brown",
      role: "Backend Developer",
      avatar: "/placeholder.svg?height=60&width=60",
      status: "online",
      productivity: 85,
      weeklyHours: 39,
      tasksCompleted: 9,
      codeQuality: 96,
      collaborationScore: 82,
      focusTime: "4h 20m",
      commits: 21,
      reviews: 7,
      skills: ["Node.js", "Python", "PostgreSQL"],
      currentProject: "API Integration",
    },
    {
      id: "diana",
      name: "Diana Prince",
      role: "Full Stack Developer",
      avatar: "/placeholder.svg?height=60&width=60",
      status: "break",
      productivity: 90,
      weeklyHours: 37,
      tasksCompleted: 11,
      codeQuality: 93,
      collaborationScore: 90,
      focusTime: "7h 10m",
      commits: 26,
      reviews: 9,
      skills: ["React", "Node.js", "MongoDB"],
      currentProject: "DevFlow Frontend",
    },
  ]

  const productivityTrend = [
    { week: "Week 1", alice: 88, bob: 85, charlie: 82, diana: 87 },
    { week: "Week 2", alice: 90, bob: 86, charlie: 84, diana: 89 },
    { week: "Week 3", alice: 89, bob: 87, charlie: 83, diana: 88 },
    { week: "Week 4", alice: 92, bob: 88, charlie: 85, diana: 90 },
  ]

  const chartConfig = {
    alice: { label: "Alice", color: "hsl(var(--chart-1))" },
    bob: { label: "Bob", color: "hsl(var(--chart-2))" },
    charlie: { label: "Charlie", color: "hsl(var(--chart-3))" },
    diana: { label: "Diana", color: "hsl(var(--chart-4))" },
  } satisfies ChartConfig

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
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold">Team Performance</h1>
                <p className="text-muted-foreground">Detailed performance analytics for your development team</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search team members..." className="pl-8 w-64" />
                </div>
                <Select defaultValue="all">
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Filter by role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Roles</SelectItem>
                    <SelectItem value="senior">Senior Developer</SelectItem>
                    <SelectItem value="frontend">Frontend Developer</SelectItem>
                    <SelectItem value="backend">Backend Developer</SelectItem>
                    <SelectItem value="fullstack">Full Stack Developer</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline">
                  <Filter className="mr-2 h-4 w-4" />
                  More Filters
                </Button>
              </div>
            </div>

            <Tabs defaultValue="overview" className="space-y-6">
              <TabsList>
                <TabsTrigger value="overview">Team Overview</TabsTrigger>
                <TabsTrigger value="productivity">Productivity Trends</TabsTrigger>
                <TabsTrigger value="skills">Skills Matrix</TabsTrigger>
                <TabsTrigger value="workload">Workload Analysis</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                {/* Team Members Grid */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                  {teamMembers.map((member) => (
                    <Link key={member.id} href={`/manager/team/${member.id}`}>
                      <Card className="cursor-pointer transition-all hover:shadow-md hover:-translate-y-1">
                        <CardHeader className="pb-3">
                          <div className="flex items-center gap-3">
                            <div className="relative">
                              <Avatar className="h-12 w-12">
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
                            <div className="flex-1">
                              <h3 className="font-semibold text-sm">{member.name}</h3>
                              <p className="text-xs text-muted-foreground">{member.role}</p>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="space-y-2">
                            <div className="flex justify-between text-xs">
                              <span>Productivity</span>
                              <span className="font-medium">{member.productivity}%</span>
                            </div>
                            <Progress value={member.productivity} className="h-1.5" />
                          </div>

                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div>
                              <p className="text-muted-foreground">Tasks</p>
                              <p className="font-medium">{member.tasksCompleted}</p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Quality</p>
                              <p className="font-medium">{member.codeQuality}%</p>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-1">
                            {member.skills.slice(0, 2).map((skill) => (
                              <Badge key={skill} variant="outline" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                            {member.skills.length > 2 && (
                              <Badge variant="outline" className="text-xs">
                                +{member.skills.length - 2}
                              </Badge>
                            )}
                          </div>

                          {getStatusBadge(member.status)}
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>

                {/* Team Summary Cards */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <Target className="h-5 w-5 text-primary" />
                        <div>
                          <p className="text-sm font-medium">Avg Productivity</p>
                          <p className="text-2xl font-bold">89%</p>
                          <div className="flex items-center text-success text-xs">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            +3% from last week
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <Clock className="h-5 w-5 text-primary" />
                        <div>
                          <p className="text-sm font-medium">Avg Focus Time</p>
                          <p className="text-2xl font-bold">5h 51m</p>
                          <div className="flex items-center text-success text-xs">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            +12m from last week
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <Code className="h-5 w-5 text-primary" />
                        <div>
                          <p className="text-sm font-medium">Code Quality</p>
                          <p className="text-2xl font-bold">94%</p>
                          <div className="flex items-center text-success text-xs">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            +1% from last week
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <Users className="h-5 w-5 text-primary" />
                        <div>
                          <p className="text-sm font-medium">Team Collaboration</p>
                          <p className="text-2xl font-bold">86%</p>
                          <div className="flex items-center text-success text-xs">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            +2% from last week
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="productivity" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-primary" />
                      Productivity Trends
                    </CardTitle>
                    <CardDescription>Weekly productivity scores for each team member</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ChartContainer config={chartConfig}>
                      <LineChart data={productivityTrend}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="week" />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Line type="monotone" dataKey="alice" stroke="var(--color-alice)" strokeWidth={2} />
                        <Line type="monotone" dataKey="bob" stroke="var(--color-bob)" strokeWidth={2} />
                        <Line type="monotone" dataKey="charlie" stroke="var(--color-charlie)" strokeWidth={2} />
                        <Line type="monotone" dataKey="diana" stroke="var(--color-diana)" strokeWidth={2} />
                      </LineChart>
                    </ChartContainer>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <Card>
                    <CardHeader>
                      <CardTitle>Performance Metrics</CardTitle>
                      <CardDescription>Key performance indicators comparison</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {teamMembers.map((member) => (
                          <div key={member.id} className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="font-medium">{member.name}</span>
                              <span>{member.productivity}%</span>
                            </div>
                            <Progress value={member.productivity} className="h-2" />
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Weekly Activity Summary</CardTitle>
                      <CardDescription>Hours worked and tasks completed</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {teamMembers.map((member) => (
                          <div key={member.id} className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <Avatar className="h-8 w-8">
                                <AvatarImage src={member.avatar || "/placeholder.svg"} />
                                <AvatarFallback className="text-xs">
                                  {member.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                              <span className="text-sm font-medium">{member.name}</span>
                            </div>
                            <div className="text-right text-sm">
                              <p className="font-medium">{member.weeklyHours}h</p>
                              <p className="text-muted-foreground">{member.tasksCompleted} tasks</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="skills" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Skills Matrix</CardTitle>
                    <CardDescription>Team expertise distribution across technologies</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left p-2">Team Member</th>
                            <th className="text-center p-2">React</th>
                            <th className="text-center p-2">TypeScript</th>
                            <th className="text-center p-2">Node.js</th>
                            <th className="text-center p-2">Python</th>
                            <th className="text-center p-2">CSS</th>
                            <th className="text-center p-2">PostgreSQL</th>
                            <th className="text-center p-2">MongoDB</th>
                          </tr>
                        </thead>
                        <tbody>
                          {teamMembers.map((member) => (
                            <tr key={member.id} className="border-b">
                              <td className="p-2">
                                <div className="flex items-center gap-2">
                                  <Avatar className="h-6 w-6">
                                    <AvatarImage src={member.avatar || "/placeholder.svg"} />
                                    <AvatarFallback className="text-xs">
                                      {member.name
                                        .split(" ")
                                        .map((n) => n[0])
                                        .join("")}
                                    </AvatarFallback>
                                  </Avatar>
                                  <span className="text-sm font-medium">{member.name}</span>
                                </div>
                              </td>
                              <td className="text-center p-2">
                                {member.skills.includes("React") ? (
                                  <Badge className="bg-success text-success-foreground">Expert</Badge>
                                ) : (
                                  <span className="text-muted-foreground">-</span>
                                )}
                              </td>
                              <td className="text-center p-2">
                                {member.skills.includes("TypeScript") ? (
                                  <Badge className="bg-success text-success-foreground">Expert</Badge>
                                ) : (
                                  <span className="text-muted-foreground">-</span>
                                )}
                              </td>
                              <td className="text-center p-2">
                                {member.skills.includes("Node.js") ? (
                                  <Badge className="bg-success text-success-foreground">Expert</Badge>
                                ) : (
                                  <span className="text-muted-foreground">-</span>
                                )}
                              </td>
                              <td className="text-center p-2">
                                {member.skills.includes("Python") ? (
                                  <Badge className="bg-success text-success-foreground">Expert</Badge>
                                ) : (
                                  <span className="text-muted-foreground">-</span>
                                )}
                              </td>
                              <td className="text-center p-2">
                                {member.skills.includes("CSS") ? (
                                  <Badge className="bg-success text-success-foreground">Expert</Badge>
                                ) : (
                                  <span className="text-muted-foreground">-</span>
                                )}
                              </td>
                              <td className="text-center p-2">
                                {member.skills.includes("PostgreSQL") ? (
                                  <Badge className="bg-success text-success-foreground">Expert</Badge>
                                ) : (
                                  <span className="text-muted-foreground">-</span>
                                )}
                              </td>
                              <td className="text-center p-2">
                                {member.skills.includes("MongoDB") ? (
                                  <Badge className="bg-success text-success-foreground">Expert</Badge>
                                ) : (
                                  <span className="text-muted-foreground">-</span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="workload" className="space-y-6">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <Card>
                    <CardHeader>
                      <CardTitle>Workload Distribution</CardTitle>
                      <CardDescription>Current task allocation across team members</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {teamMembers.map((member) => (
                          <div key={member.id} className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="font-medium">{member.name}</span>
                              <span>{member.tasksCompleted}/15 tasks</span>
                            </div>
                            <Progress value={(member.tasksCompleted / 15) * 100} className="h-2" />
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Capacity Utilization</CardTitle>
                      <CardDescription>Weekly hours vs. capacity</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {teamMembers.map((member) => (
                          <div key={member.id} className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <Avatar className="h-8 w-8">
                                <AvatarImage src={member.avatar || "/placeholder.svg"} />
                                <AvatarFallback className="text-xs">
                                  {member.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                              <span className="text-sm font-medium">{member.name}</span>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-medium">{member.weeklyHours}/40h</p>
                              <p className="text-xs text-muted-foreground">
                                {Math.round((member.weeklyHours / 40) * 100)}% utilized
                              </p>
                            </div>
                          </div>
                        ))}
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
