"use client"

import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Line, LineChart, XAxis, YAxis, CartesianGrid, Pie, PieChart, Cell } from "recharts"
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"
import { Download, FileText, CalendarIcon, TrendingUp, Target, Award, AlertTriangle } from "lucide-react"
import { format } from "date-fns"
import { useState } from "react"

export default function ReportsPage() {
  const [date, setDate] = useState<Date>()

  const reportTemplates = [
    {
      id: "weekly-summary",
      name: "Weekly Team Summary",
      description: "Comprehensive weekly performance report",
      lastGenerated: "2024-05-20",
      frequency: "Weekly",
      recipients: 5,
    },
    {
      id: "project-status",
      name: "Project Status Report",
      description: "Detailed project health and progress analysis",
      lastGenerated: "2024-05-18",
      frequency: "Bi-weekly",
      recipients: 8,
    },
    {
      id: "productivity-metrics",
      name: "Productivity Metrics",
      description: "Individual and team productivity insights",
      lastGenerated: "2024-05-15",
      frequency: "Monthly",
      recipients: 3,
    },
    {
      id: "code-quality",
      name: "Code Quality Assessment",
      description: "Code review metrics and quality trends",
      lastGenerated: "2024-05-10",
      frequency: "Monthly",
      recipients: 6,
    },
  ]

  const performanceData = [
    { month: "Jan", productivity: 85, quality: 88, velocity: 42 },
    { month: "Feb", productivity: 87, quality: 90, velocity: 45 },
    { month: "Mar", productivity: 89, quality: 92, velocity: 48 },
    { month: "Apr", productivity: 91, quality: 89, velocity: 51 },
    { month: "May", productivity: 88, quality: 94, velocity: 47 },
  ]

  const projectDistribution = [
    { name: "DevFlow Frontend", value: 45, color: "hsl(var(--chart-1))" },
    { name: "API Integration", value: 30, color: "hsl(var(--chart-2))" },
    { name: "Mobile App", value: 20, color: "hsl(var(--chart-3))" },
    { name: "Documentation", value: 5, color: "hsl(var(--chart-4))" },
  ]

  const teamMetrics = [
    { metric: "Team Productivity", current: 89, target: 85, trend: "+4%" },
    { metric: "Code Quality Score", current: 94, target: 90, trend: "+2%" },
    { metric: "Sprint Velocity", current: 47, target: 45, trend: "+4%" },
    { metric: "Bug Resolution Time", current: 2.3, target: 3.0, trend: "-23%" },
    { metric: "Team Satisfaction", current: 8.4, target: 8.0, trend: "+5%" },
    { metric: "Knowledge Sharing", current: 86, target: 80, trend: "+8%" },
  ]

  const chartConfig = {
    productivity: { label: "Productivity", color: "hsl(var(--chart-1))" },
    quality: { label: "Quality", color: "hsl(var(--chart-2))" },
    velocity: { label: "Velocity", color: "hsl(var(--chart-3))" },
  } satisfies ChartConfig

  return (
    <div className="flex h-screen bg-background">
      <Sidebar className="hidden w-64 md:block" />

      <div className="flex flex-1 flex-col">
        <Header />

        <main className="flex-1 overflow-auto p-4 md:p-6">
          <div className="mx-auto max-w-7xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold">Reports & Analytics</h1>
                <p className="text-muted-foreground">Generate and manage team performance reports</p>
              </div>
              <div className="flex items-center gap-2">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {date ? format(date, "PPP") : "Select date range"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
                  </PopoverContent>
                </Popover>
                <Select defaultValue="team">
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Select scope" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="team">Team Level</SelectItem>
                    <SelectItem value="project">Project Level</SelectItem>
                    <SelectItem value="individual">Individual</SelectItem>
                  </SelectContent>
                </Select>
                <Button>
                  <Download className="mr-2 h-4 w-4" />
                  Export All
                </Button>
              </div>
            </div>

            <Tabs defaultValue="dashboard" className="space-y-6">
              <TabsList>
                <TabsTrigger value="dashboard">Executive Dashboard</TabsTrigger>
                <TabsTrigger value="templates">Report Templates</TabsTrigger>
                <TabsTrigger value="analytics">Advanced Analytics</TabsTrigger>
                <TabsTrigger value="custom">Custom Reports</TabsTrigger>
              </TabsList>

              <TabsContent value="dashboard" className="space-y-6">
                {/* Key Metrics Summary */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
                  {teamMetrics.map((metric, index) => (
                    <Card key={index}>
                      <CardContent className="p-4">
                        <div className="space-y-2">
                          <p className="text-sm font-medium text-muted-foreground">{metric.metric}</p>
                          <p className="text-2xl font-bold">
                            {metric.current}
                            {typeof metric.current === "number" && metric.current < 10 ? "" : "%"}
                          </p>
                          <div className="flex items-center text-success text-xs">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            <span>{metric.trend}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  {/* Performance Trends */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="h-5 w-5 text-primary" />
                        Performance Trends
                      </CardTitle>
                      <CardDescription>5-month performance overview</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ChartContainer config={chartConfig}>
                        <LineChart data={performanceData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="month" />
                          <YAxis />
                          <ChartTooltip content={<ChartTooltipContent />} />
                          <ChartLegend content={<ChartLegendContent />} />
                          <Line
                            type="monotone"
                            dataKey="productivity"
                            stroke="var(--color-productivity)"
                            strokeWidth={2}
                          />
                          <Line type="monotone" dataKey="quality" stroke="var(--color-quality)" strokeWidth={2} />
                          <Line type="monotone" dataKey="velocity" stroke="var(--color-velocity)" strokeWidth={2} />
                        </LineChart>
                      </ChartContainer>
                    </CardContent>
                  </Card>

                  {/* Project Time Distribution */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Target className="h-5 w-5 text-primary" />
                        Project Time Distribution
                      </CardTitle>
                      <CardDescription>Team effort allocation across projects</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[300px]">
                        <PieChart>
                          <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                          <Pie
                            data={projectDistribution}
                            dataKey="value"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            outerRadius={80}
                            fill="#8884d8"
                          >
                            {projectDistribution.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                        </PieChart>
                      </ChartContainer>
                      <div className="mt-4 grid grid-cols-2 gap-2">
                        {projectDistribution.map((project, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <div className="h-3 w-3 rounded-full" style={{ backgroundColor: project.color }}></div>
                            <span className="text-sm">
                              {project.name}: {project.value}%
                            </span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Executive Summary */}
                <Card>
                  <CardHeader>
                    <CardTitle>Executive Summary</CardTitle>
                    <CardDescription>Key insights and recommendations for leadership</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                      <div className="space-y-4">
                        <h3 className="font-semibold text-success">Achievements</h3>
                        <ul className="space-y-2 text-sm">
                          <li className="flex items-start gap-2">
                            <Award className="h-4 w-4 text-success mt-0.5" />
                            <span>Team productivity increased by 4% this month</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <Award className="h-4 w-4 text-success mt-0.5" />
                            <span>Code quality score reached 94%, exceeding target</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <Award className="h-4 w-4 text-success mt-0.5" />
                            <span>Zero critical bugs in production this sprint</span>
                          </li>
                        </ul>
                      </div>
                      <div className="space-y-4">
                        <h3 className="font-semibold text-accent">Areas for Improvement</h3>
                        <ul className="space-y-2 text-sm">
                          <li className="flex items-start gap-2">
                            <AlertTriangle className="h-4 w-4 text-accent mt-0.5" />
                            <span>Mobile app project behind schedule by 2 weeks</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <AlertTriangle className="h-4 w-4 text-accent mt-0.5" />
                            <span>Knowledge concentration risk in DevOps area</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <AlertTriangle className="h-4 w-4 text-accent mt-0.5" />
                            <span>Code review turnaround time increased</span>
                          </li>
                        </ul>
                      </div>
                      <div className="space-y-4">
                        <h3 className="font-semibold text-primary">Recommendations</h3>
                        <ul className="space-y-2 text-sm">
                          <li className="flex items-start gap-2">
                            <Target className="h-4 w-4 text-primary mt-0.5" />
                            <span>Allocate additional resources to mobile project</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <Target className="h-4 w-4 text-primary mt-0.5" />
                            <span>Implement cross-training for DevOps skills</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <Target className="h-4 w-4 text-primary mt-0.5" />
                            <span>Establish code review SLA guidelines</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="templates" className="space-y-6">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {reportTemplates.map((template) => (
                    <Card key={template.id}>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="flex items-center gap-2">
                            <FileText className="h-5 w-5 text-primary" />
                            {template.name}
                          </CardTitle>
                          <Badge variant="outline">{template.frequency}</Badge>
                        </div>
                        <CardDescription>{template.description}</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Last Generated</p>
                            <p className="font-medium">{template.lastGenerated}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Recipients</p>
                            <p className="font-medium">{template.recipients} people</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" className="flex-1">
                            Generate Now
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="analytics" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Advanced Analytics</CardTitle>
                    <CardDescription>Deep dive into team performance metrics and correlations</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-12 text-muted-foreground">
                      <TrendingUp className="h-12 w-12 mx-auto mb-4" />
                      <p>Advanced analytics dashboard coming soon</p>
                      <p className="text-sm">Predictive insights, correlation analysis, and custom metrics</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="custom" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Custom Report Builder</CardTitle>
                    <CardDescription>Create tailored reports with specific metrics and visualizations</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-12 text-muted-foreground">
                      <FileText className="h-12 w-12 mx-auto mb-4" />
                      <p>Custom report builder coming soon</p>
                      <p className="text-sm">Drag-and-drop interface for creating personalized reports</p>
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
