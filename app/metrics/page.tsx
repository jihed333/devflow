"use client"

import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { XAxis, YAxis, CartesianGrid, LineChart, Line, PieChart, Pie, Cell } from "recharts"
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"
import { TrendingUp, Code, Brain, Target, Award, Clock } from "lucide-react"

export default function MetricsPage() {
  const skillData = [
    { skill: "JavaScript", current: 85, target: 90 },
    { skill: "TypeScript", current: 78, target: 85 },
    { skill: "React", current: 82, target: 88 },
    { skill: "Node.js", current: 70, target: 80 },
    { skill: "Python", current: 60, target: 75 },
    { skill: "Docker", current: 55, target: 70 },
  ]

  const productivityData = [
    { week: "Week 1", tasks: 12, quality: 85, velocity: 78 },
    { week: "Week 2", tasks: 15, quality: 88, velocity: 82 },
    { week: "Week 3", tasks: 18, quality: 92, velocity: 85 },
    { week: "Week 4", tasks: 14, quality: 89, velocity: 80 },
  ]

  const technologyUsage = [
    { name: "TypeScript", value: 35, color: "hsl(var(--chart-1))" },
    { name: "JavaScript", value: 25, color: "hsl(var(--chart-2))" },
    { name: "Python", value: 20, color: "hsl(var(--chart-3))" },
    { name: "HTML/CSS", value: 15, color: "hsl(var(--chart-4))" },
    { name: "Other", value: 5, color: "hsl(var(--chart-5))" },
  ]

  const chartConfig = {
    tasks: { label: "Tasks", color: "hsl(var(--chart-1))" },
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
            <h1 className="mb-6 text-2xl font-bold">Detailed Metrics</h1>

            <Tabs defaultValue="productivity" className="space-y-6">
              <TabsList>
                <TabsTrigger value="productivity">Productivity</TabsTrigger>
                <TabsTrigger value="skills">Skills</TabsTrigger>
                <TabsTrigger value="wellbeing">Wellbeing</TabsTrigger>
                <TabsTrigger value="growth">Growth</TabsTrigger>
              </TabsList>

              <TabsContent value="productivity" className="space-y-6">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="h-5 w-5 text-primary" />
                        Productivity Trends
                      </CardTitle>
                      <CardDescription>Weekly productivity metrics over time</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ChartContainer config={chartConfig}>
                        <LineChart data={productivityData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="week" />
                          <YAxis />
                          <ChartTooltip content={<ChartTooltipContent />} />
                          <ChartLegend content={<ChartLegendContent />} />
                          <Line type="monotone" dataKey="tasks" stroke="var(--color-tasks)" strokeWidth={2} />
                          <Line type="monotone" dataKey="quality" stroke="var(--color-quality)" strokeWidth={2} />
                          <Line type="monotone" dataKey="velocity" stroke="var(--color-velocity)" strokeWidth={2} />
                        </LineChart>
                      </ChartContainer>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Code className="h-5 w-5 text-primary" />
                        Technology Usage
                      </CardTitle>
                      <CardDescription>Time distribution across technologies</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[300px]">
                        <PieChart>
                          <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                          <Pie
                            data={technologyUsage}
                            dataKey="value"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            outerRadius={80}
                            fill="#8884d8"
                          >
                            {technologyUsage.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                        </PieChart>
                      </ChartContainer>
                      <div className="mt-4 grid grid-cols-2 gap-2">
                        {technologyUsage.map((tech, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <div className="h-3 w-3 rounded-full" style={{ backgroundColor: tech.color }}></div>
                            <span className="text-sm">
                              {tech.name}: {tech.value}%
                            </span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Target className="h-5 w-5 text-primary" />
                        Task Efficiency
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-primary">92%</div>
                          <p className="text-sm text-muted-foreground">Completion Rate</p>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>On Time</span>
                            <span>85%</span>
                          </div>
                          <Progress value={85} className="h-2" />
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Quality Score</span>
                            <span>89%</span>
                          </div>
                          <Progress value={89} className="h-2" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Clock className="h-5 w-5 text-primary" />
                        Time Management
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex justify-between">
                          <span className="text-sm">Deep Work Sessions</span>
                          <Badge variant="secondary">4.2/day</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Context Switches</span>
                          <Badge variant="outline">3.1/hour</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Break Adherence</span>
                          <Badge variant="secondary">78%</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Overtime Hours</span>
                          <Badge variant="destructive">2.5h/week</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Award className="h-5 w-5 text-primary" />
                        Achievements
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                            <span className="text-white text-xs">🔥</span>
                          </div>
                          <div>
                            <p className="text-sm font-medium">7-day Streak</p>
                            <p className="text-xs text-muted-foreground">Consistent daily goals</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="h-8 w-8 rounded-full bg-success flex items-center justify-center">
                            <span className="text-white text-xs">⚡</span>
                          </div>
                          <div>
                            <p className="text-sm font-medium">Flow Master</p>
                            <p className="text-xs text-muted-foreground">3+ hour focus session</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center">
                            <span className="text-white text-xs">🎯</span>
                          </div>
                          <div>
                            <p className="text-sm font-medium">Goal Crusher</p>
                            <p className="text-xs text-muted-foreground">Exceeded weekly target</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="skills" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Brain className="h-5 w-5 text-primary" />
                      Skill Development
                    </CardTitle>
                    <CardDescription>Track your progress across different technologies</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {skillData.map((skill, index) => (
                        <div key={index} className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-sm font-medium">{skill.skill}</span>
                            <span className="text-sm text-muted-foreground">
                              {skill.current}% / {skill.target}%
                            </span>
                          </div>
                          <div className="relative">
                            <Progress value={skill.current} className="h-2" />
                            <div
                              className="absolute top-0 h-2 w-1 bg-accent rounded"
                              style={{ left: `${skill.target}%` }}
                              title={`Target: ${skill.target}%`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="wellbeing" className="space-y-6">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <Card>
                    <CardHeader>
                      <CardTitle>Work-Life Balance</CardTitle>
                      <CardDescription>Monitor your work patterns and balance</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Daily Work Hours</span>
                            <span>7.5h / 8h target</span>
                          </div>
                          <Progress value={94} className="h-2" />
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Break Adherence</span>
                            <span>78%</span>
                          </div>
                          <Progress value={78} className="h-2" />
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Weekend Work</span>
                            <span>2.5h (Low)</span>
                          </div>
                          <Progress value={25} className="h-2" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Health Metrics</CardTitle>
                      <CardDescription>Physical and mental wellbeing indicators</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex justify-between">
                          <span className="text-sm">Posture Score</span>
                          <Badge variant="secondary">Good (78/100)</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Stress Level</span>
                          <Badge variant="outline">Low</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Eye Strain Risk</span>
                          <Badge variant="secondary">Moderate</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Activity Level</span>
                          <Badge variant="secondary">Active</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="growth" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Professional Growth</CardTitle>
                    <CardDescription>Track your career development and learning progress</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                      <div className="space-y-4">
                        <h4 className="font-medium">Learning Goals</h4>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-sm">Complete React Course</span>
                            <Badge variant="secondary">75%</Badge>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm">Master TypeScript</span>
                            <Badge variant="outline">45%</Badge>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm">Learn Docker</span>
                            <Badge variant="outline">20%</Badge>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <h4 className="font-medium">Certifications</h4>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-sm">AWS Developer</span>
                            <Badge className="bg-success text-success-foreground">Completed</Badge>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm">React Certification</span>
                            <Badge variant="secondary">In Progress</Badge>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm">Kubernetes Admin</span>
                            <Badge variant="outline">Planned</Badge>
                          </div>
                        </div>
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
