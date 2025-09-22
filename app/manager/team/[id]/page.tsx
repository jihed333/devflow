"use client"

import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Line, LineChart, XAxis, YAxis, CartesianGrid, Bar, BarChart } from "recharts"
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import {
  TrendingUp,
  Code,
  GitCommit,
  Eye,
  Clock,
  Target,
  Award,
  Calendar,
  ArrowLeft,
  MessageSquare,
} from "lucide-react"
import Link from "next/link"

export default function TeamMemberDetailPage({ params }: { params: { id: string } }) {
  // Mock data for the team member
  const member = {
    id: params.id,
    name: "Alice Johnson",
    role: "Senior Developer",
    avatar: "/placeholder.svg?height=80&width=80",
    status: "online",
    email: "alice.johnson@company.com",
    joinDate: "2023-01-15",
    currentProject: "DevFlow Frontend",
    productivity: 92,
    weeklyHours: 38.5,
    tasksCompleted: 12,
    codeQuality: 94,
    collaborationScore: 88,
    focusTime: "6h 30m",
    commits: 24,
    reviews: 8,
    skills: ["React", "TypeScript", "Node.js", "Python", "GraphQL"],
    achievements: [
      { name: "Code Quality Champion", date: "2024-05-15", description: "Maintained 95%+ code quality for 3 months" },
      { name: "Team Collaborator", date: "2024-04-20", description: "Completed 50+ code reviews" },
      { name: "Sprint Hero", date: "2024-03-10", description: "Exceeded sprint goals by 120%" },
    ],
  }

  const productivityData = [
    { day: "Mon", productivity: 88, focus: 85, tasks: 3 },
    { day: "Tue", productivity: 92, focus: 90, tasks: 4 },
    { day: "Wed", productivity: 89, focus: 87, tasks: 2 },
    { day: "Thu", productivity: 95, focus: 93, tasks: 5 },
    { day: "Fri", productivity: 91, focus: 89, tasks: 3 },
    { day: "Sat", productivity: 0, focus: 0, tasks: 0 },
    { day: "Sun", productivity: 0, focus: 0, tasks: 0 },
  ]

  const codeMetrics = [
    { week: "Week 1", commits: 18, reviews: 6, quality: 91 },
    { week: "Week 2", commits: 22, reviews: 8, quality: 93 },
    { week: "Week 3", commits: 20, reviews: 7, quality: 95 },
    { week: "Week 4", commits: 24, reviews: 8, quality: 94 },
  ]

  const taskHistory = [
    {
      id: "1",
      title: "Implement user authentication",
      status: "completed",
      completedDate: "2024-05-20",
      timeSpent: "8h 30m",
      project: "DevFlow Frontend",
    },
    {
      id: "2",
      title: "Optimize database queries",
      status: "completed",
      completedDate: "2024-05-18",
      timeSpent: "6h 15m",
      project: "API Integration",
    },
    {
      id: "3",
      title: "Code review for mobile components",
      status: "completed",
      completedDate: "2024-05-17",
      timeSpent: "2h 45m",
      project: "Mobile App",
    },
    {
      id: "4",
      title: "Setup CI/CD pipeline",
      status: "in-progress",
      completedDate: null,
      timeSpent: "4h 20m",
      project: "DevOps",
    },
  ]

  const chartConfig = {
    productivity: { label: "Productivity", color: "hsl(var(--chart-1))" },
    focus: { label: "Focus Time", color: "hsl(var(--chart-2))" },
    tasks: { label: "Tasks", color: "hsl(var(--chart-3))" },
    commits: { label: "Commits", color: "hsl(var(--chart-1))" },
    reviews: { label: "Reviews", color: "hsl(var(--chart-2))" },
    quality: { label: "Quality", color: "hsl(var(--chart-3))" },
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
            {/* Header */}
            <div className="mb-6 flex items-center gap-4">
              <Link href="/manager/team">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Team
                </Button>
              </Link>
              <div className="flex-1">
                <h1 className="text-2xl font-bold">Team Member Profile</h1>
                <p className="text-muted-foreground">Detailed performance and activity overview</p>
              </div>
            </div>

            {/* Member Overview */}
            <Card className="mb-6">
              <CardContent className="p-6">
                <div className="flex items-start gap-6">
                  <div className="relative">
                    <Avatar className="h-20 w-20">
                      <AvatarImage src={member.avatar || "/placeholder.svg"} />
                      <AvatarFallback className="text-lg">
                        {member.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div
                      className={`absolute -bottom-1 -right-1 h-6 w-6 rounded-full border-2 border-background ${getStatusColor(
                        member.status,
                      )}`}
                    ></div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="text-xl font-bold">{member.name}</h2>
                      {getStatusBadge(member.status)}
                    </div>
                    <p className="text-muted-foreground mb-1">{member.role}</p>
                    <p className="text-sm text-muted-foreground mb-4">{member.email}</p>
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Current Project</p>
                        <p className="font-medium">{member.currentProject}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Join Date</p>
                        <p className="font-medium">{member.joinDate}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Weekly Hours</p>
                        <p className="font-medium">{member.weeklyHours}h</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Focus Time</p>
                        <p className="font-medium">{member.focusTime}</p>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="space-y-2">
                      <div>
                        <p className="text-sm text-muted-foreground">Productivity Score</p>
                        <p className="text-2xl font-bold text-primary">{member.productivity}%</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Code Quality</p>
                        <p className="text-lg font-semibold">{member.codeQuality}%</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Tabs defaultValue="performance" className="space-y-6">
              <TabsList>
                <TabsTrigger value="performance">Performance</TabsTrigger>
                <TabsTrigger value="code-metrics">Code Metrics</TabsTrigger>
                <TabsTrigger value="tasks">Task History</TabsTrigger>
                <TabsTrigger value="skills">Skills & Growth</TabsTrigger>
                <TabsTrigger value="achievements">Achievements</TabsTrigger>
              </TabsList>

              <TabsContent value="performance" className="space-y-6">
                {/* Key Metrics */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <Target className="h-5 w-5 text-primary" />
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">Tasks Completed</p>
                          <p className="text-2xl font-bold">{member.tasksCompleted}</p>
                          <p className="text-xs text-success">This week</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <GitCommit className="h-5 w-5 text-primary" />
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">Commits</p>
                          <p className="text-2xl font-bold">{member.commits}</p>
                          <p className="text-xs text-success">This week</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <Eye className="h-5 w-5 text-primary" />
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">Code Reviews</p>
                          <p className="text-2xl font-bold">{member.reviews}</p>
                          <p className="text-xs text-success">This week</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <Clock className="h-5 w-5 text-primary" />
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">Focus Time</p>
                          <p className="text-2xl font-bold">{member.focusTime}</p>
                          <p className="text-xs text-success">Daily avg</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <MessageSquare className="h-5 w-5 text-primary" />
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">Collaboration</p>
                          <p className="text-2xl font-bold">{member.collaborationScore}%</p>
                          <p className="text-xs text-success">Score</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Daily Performance Chart */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-primary" />
                      Daily Performance Trends
                    </CardTitle>
                    <CardDescription>Productivity, focus time, and task completion over the week</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ChartContainer config={chartConfig}>
                      <LineChart data={productivityData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="day" />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Line
                          type="monotone"
                          dataKey="productivity"
                          stroke="var(--color-productivity)"
                          strokeWidth={2}
                        />
                        <Line type="monotone" dataKey="focus" stroke="var(--color-focus)" strokeWidth={2} />
                        <Line type="monotone" dataKey="tasks" stroke="var(--color-tasks)" strokeWidth={2} />
                      </LineChart>
                    </ChartContainer>
                  </CardContent>
                </Card>

                {/* Performance Breakdown */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <Card>
                    <CardHeader>
                      <CardTitle>Performance Metrics</CardTitle>
                      <CardDescription>Key performance indicators with targets</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Productivity Score</span>
                          <span>{member.productivity}% / 85%</span>
                        </div>
                        <Progress value={member.productivity} className="h-2" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Code Quality</span>
                          <span>{member.codeQuality}% / 90%</span>
                        </div>
                        <Progress value={member.codeQuality} className="h-2" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Collaboration Score</span>
                          <span>{member.collaborationScore}% / 80%</span>
                        </div>
                        <Progress value={member.collaborationScore} className="h-2" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Weekly Summary</CardTitle>
                      <CardDescription>This week's activity overview</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex justify-between">
                        <span className="text-sm">Total Hours Worked</span>
                        <span className="font-medium">{member.weeklyHours}h</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Tasks Completed</span>
                        <span className="font-medium">{member.tasksCompleted}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Code Commits</span>
                        <span className="font-medium">{member.commits}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Code Reviews</span>
                        <span className="font-medium">{member.reviews}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Average Focus Time</span>
                        <span className="font-medium">{member.focusTime}</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="code-metrics" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Code className="h-5 w-5 text-primary" />
                      Code Metrics Trends
                    </CardTitle>
                    <CardDescription>Weekly commits, reviews, and quality scores</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ChartContainer config={chartConfig}>
                      <BarChart data={codeMetrics}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="week" />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Bar dataKey="commits" fill="var(--color-commits)" name="Commits" />
                        <Bar dataKey="reviews" fill="var(--color-reviews)" name="Reviews" />
                        <Bar dataKey="quality" fill="var(--color-quality)" name="Quality Score" />
                      </BarChart>
                    </ChartContainer>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                  <Card>
                    <CardHeader>
                      <CardTitle>Code Quality</CardTitle>
                      <CardDescription>Quality metrics and trends</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-primary">{member.codeQuality}%</div>
                        <p className="text-sm text-muted-foreground">Current Quality Score</p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Test Coverage</span>
                          <span>92%</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Code Complexity</span>
                          <span>Low</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Documentation</span>
                          <span>89%</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Contribution Stats</CardTitle>
                      <CardDescription>Development activity</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Lines of Code</span>
                          <span>2,847</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Files Modified</span>
                          <span>156</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Pull Requests</span>
                          <span>18</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Issues Resolved</span>
                          <span>12</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Review Activity</CardTitle>
                      <CardDescription>Code review participation</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Reviews Given</span>
                          <span>{member.reviews}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Reviews Received</span>
                          <span>6</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Avg Review Time</span>
                          <span>2.3 hours</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Approval Rate</span>
                          <span>94%</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="tasks" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Task History</CardTitle>
                    <CardDescription>Recent task completions and current work</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {taskHistory.map((task) => (
                        <div key={task.id} className="flex items-center justify-between rounded-lg border p-4">
                          <div className="flex items-center gap-4">
                            <div
                              className={`h-3 w-3 rounded-full ${
                                task.status === "completed" ? "bg-success" : "bg-primary"
                              }`}
                            ></div>
                            <div>
                              <p className="font-medium">{task.title}</p>
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <span>{task.project}</span>
                                <span>•</span>
                                <span>{task.timeSpent}</span>
                                {task.completedDate && (
                                  <>
                                    <span>•</span>
                                    <span>Completed {task.completedDate}</span>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>
                          <Badge variant={task.status === "completed" ? "default" : "secondary"}>
                            {task.status === "completed" ? "Completed" : "In Progress"}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="skills" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Technical Skills</CardTitle>
                    <CardDescription>Current expertise and growth areas</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {member.skills.map((skill) => (
                        <div key={skill} className="rounded-lg border p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium">{skill}</span>
                            <Badge variant="secondary">Expert</Badge>
                          </div>
                          <Progress value={Math.floor(Math.random() * 20) + 80} className="h-2" />
                          <p className="text-xs text-muted-foreground mt-1">
                            {Math.floor(Math.random() * 3) + 2} years experience
                          </p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Growth Recommendations</CardTitle>
                    <CardDescription>Suggested areas for skill development</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="rounded-lg border p-4">
                        <h4 className="font-medium mb-2">Cloud Architecture</h4>
                        <p className="text-sm text-muted-foreground mb-2">
                          Expand expertise in AWS/Azure for better scalability understanding
                        </p>
                        <Badge variant="outline">Recommended</Badge>
                      </div>
                      <div className="rounded-lg border p-4">
                        <h4 className="font-medium mb-2">Machine Learning</h4>
                        <p className="text-sm text-muted-foreground mb-2">
                          Basic ML concepts would complement current data processing skills
                        </p>
                        <Badge variant="outline">Optional</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="achievements" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Award className="h-5 w-5 text-primary" />
                      Achievements & Recognition
                    </CardTitle>
                    <CardDescription>Recent accomplishments and milestones</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {member.achievements.map((achievement, index) => (
                        <div key={index} className="flex items-start gap-4 rounded-lg border p-4">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
                            <Award className="h-5 w-5 text-primary-foreground" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium">{achievement.name}</h4>
                            <p className="text-sm text-muted-foreground mb-1">{achievement.description}</p>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <Calendar className="h-3 w-3" />
                              <span>Earned on {achievement.date}</span>
                            </div>
                          </div>
                        </div>
                      ))}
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
