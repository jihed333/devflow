"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Calendar, CheckSquare, Filter, Plus, Search, User } from "lucide-react"

type Task = {
  id: string
  title: string
  description: string
  priority: "high" | "medium" | "low"
  status: "todo" | "in-progress" | "review" | "done"
  dueDate: string
  progress: number
  assignee: {
    name: string
    avatar: string
  }
  project: string
}

export default function TasksPage() {
  const [view, setView] = useState("kanban")
  const [searchQuery, setSearchQuery] = useState("")

  const tasks: Task[] = [
    {
      id: "1",
      title: "Implement user authentication",
      description: "Create login and registration forms with validation",
      priority: "high",
      status: "in-progress",
      dueDate: "2024-06-05",
      progress: 75,
      assignee: { name: "John Doe", avatar: "/placeholder.svg?height=32&width=32" },
      project: "DevFlow Frontend",
    },
    {
      id: "2",
      title: "Design dashboard wireframes",
      description: "Create wireframes for the main dashboard layout",
      priority: "medium",
      status: "todo",
      dueDate: "2024-06-07",
      progress: 0,
      assignee: { name: "John Doe", avatar: "/placeholder.svg?height=32&width=32" },
      project: "DevFlow Frontend",
    },
    {
      id: "3",
      title: "Setup CI/CD pipeline",
      description: "Configure automated testing and deployment",
      priority: "high",
      status: "review",
      dueDate: "2024-06-03",
      progress: 90,
      assignee: { name: "John Doe", avatar: "/placeholder.svg?height=32&width=32" },
      project: "DevOps",
    },
    {
      id: "4",
      title: "Write API documentation",
      description: "Document all API endpoints and usage examples",
      priority: "low",
      status: "done",
      dueDate: "2024-06-01",
      progress: 100,
      assignee: { name: "John Doe", avatar: "/placeholder.svg?height=32&width=32" },
      project: "Documentation",
    },
    {
      id: "5",
      title: "Optimize database queries",
      description: "Improve performance of slow database operations",
      priority: "medium",
      status: "todo",
      dueDate: "2024-06-10",
      progress: 0,
      assignee: { name: "John Doe", avatar: "/placeholder.svg?height=32&width=32" },
      project: "Backend",
    },
    {
      id: "6",
      title: "Implement dark mode",
      description: "Add dark theme support across the application",
      priority: "low",
      status: "in-progress",
      dueDate: "2024-06-12",
      progress: 30,
      assignee: { name: "John Doe", avatar: "/placeholder.svg?height=32&width=32" },
      project: "DevFlow Frontend",
    },
  ]

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "border-l-accent"
      case "medium":
        return "border-l-primary"
      case "low":
        return "border-l-secondary"
      default:
        return "border-l-muted"
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return <Badge variant="destructive">High</Badge>
      case "medium":
        return <Badge variant="default">Medium</Badge>
      case "low":
        return <Badge variant="secondary">Low</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "todo":
        return <Badge variant="outline">To Do</Badge>
      case "in-progress":
        return <Badge variant="default">In Progress</Badge>
      case "review":
        return <Badge variant="secondary">Review</Badge>
      case "done":
        return <Badge className="bg-success text-success-foreground">Done</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  const getTasksByStatus = (status: string) => {
    return tasks.filter((task) => task.status === status)
  }

  const filteredTasks = tasks.filter(
    (task) =>
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="flex h-screen bg-background">
      <Sidebar className="hidden w-64 md:block" />

      <div className="flex flex-1 flex-col">
        <Header />

        <main className="flex-1 overflow-auto p-4 md:p-6">
          <div className="mx-auto max-w-7xl">
            <div className="mb-6 flex items-center justify-between">
              <h1 className="text-2xl font-bold">Task Management</h1>
              <Button className="bg-primary hover:bg-primary/90">
                <Plus className="mr-2 h-4 w-4" />
                New Task
              </Button>
            </div>

            <div className="mb-6 flex items-center gap-4">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search tasks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8"
                />
              </div>
              <Button variant="outline">
                <Filter className="mr-2 h-4 w-4" />
                Filter
              </Button>
            </div>

            <Tabs value={view} onValueChange={setView} className="space-y-6">
              <TabsList>
                <TabsTrigger value="kanban">Kanban Board</TabsTrigger>
                <TabsTrigger value="list">List View</TabsTrigger>
                <TabsTrigger value="calendar">Calendar</TabsTrigger>
              </TabsList>

              <TabsContent value="kanban" className="space-y-6">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
                  {["todo", "in-progress", "review", "done"].map((status) => (
                    <Card key={status}>
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-sm font-medium capitalize">{status.replace("-", " ")}</CardTitle>
                          <Badge variant="outline">{getTasksByStatus(status).length}</Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        {getTasksByStatus(status).map((task) => (
                          <div
                            key={task.id}
                            className={`task-card rounded-md border ${getPriorityColor(task.priority)} border-l-4 bg-card p-3 shadow-sm`}
                          >
                            <div className="space-y-2">
                              <div className="flex items-start justify-between">
                                <h4 className="text-sm font-medium leading-tight">{task.title}</h4>
                                {getPriorityBadge(task.priority)}
                              </div>
                              <p className="text-xs text-muted-foreground line-clamp-2">{task.description}</p>

                              {task.progress > 0 && (
                                <div className="space-y-1">
                                  <Progress value={task.progress} className="h-1" />
                                  <span className="text-xs text-muted-foreground">{task.progress}% complete</span>
                                </div>
                              )}

                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                  <Calendar className="h-3 w-3" />
                                  <span>{task.dueDate}</span>
                                </div>
                                <Avatar className="h-5 w-5">
                                  <AvatarImage src={task.assignee.avatar || "/placeholder.svg"} />
                                  <AvatarFallback className="text-xs">
                                    {task.assignee.name
                                      .split(" ")
                                      .map((n) => n[0])
                                      .join("")}
                                  </AvatarFallback>
                                </Avatar>
                              </div>
                            </div>
                          </div>
                        ))}
                        <Button
                          variant="ghost"
                          size="sm"
                          className="w-full justify-start text-xs text-muted-foreground"
                        >
                          <Plus className="mr-1 h-3 w-3" />
                          Add Task
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="list" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>All Tasks</CardTitle>
                    <CardDescription>Manage and track all your tasks</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {filteredTasks.map((task) => (
                        <div key={task.id} className="flex items-center justify-between rounded-lg border p-4">
                          <div className="flex items-center gap-4">
                            <CheckSquare className="h-5 w-5 text-muted-foreground" />
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <h4 className="font-medium">{task.title}</h4>
                                {getPriorityBadge(task.priority)}
                                {getStatusBadge(task.status)}
                              </div>
                              <p className="text-sm text-muted-foreground">{task.description}</p>
                              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <Calendar className="h-3 w-3" />
                                  Due: {task.dueDate}
                                </span>
                                <span className="flex items-center gap-1">
                                  <User className="h-3 w-3" />
                                  {task.assignee.name}
                                </span>
                                <span>{task.project}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            {task.progress > 0 && (
                              <div className="flex items-center gap-2">
                                <Progress value={task.progress} className="w-20 h-2" />
                                <span className="text-xs text-muted-foreground">{task.progress}%</span>
                              </div>
                            )}
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={task.assignee.avatar || "/placeholder.svg"} />
                              <AvatarFallback>
                                {task.assignee.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="calendar" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5" />
                      Task Calendar
                    </CardTitle>
                    <CardDescription>View tasks by due date</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-12 text-muted-foreground">
                      <Calendar className="h-12 w-12 mx-auto mb-4" />
                      <p>Calendar view coming soon</p>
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
