"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckSquare, Clock, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"

type Task = {
  id: string
  title: string
  priority: "high" | "medium" | "low"
  dueDate?: string
  assignee?: {
    name: string
    avatar: string
  }
}

type Column = {
  id: string
  title: string
  tasks: Task[]
}

const initialColumns: Column[] = [
  {
    id: "todo",
    title: "To Do",
    tasks: [
      {
        id: "t1",
        title: "Create login page design",
        priority: "high",
        dueDate: "Today",
        assignee: { name: "John Doe", avatar: "/placeholder.svg?height=32&width=32" },
      },
      {
        id: "t2",
        title: "Implement user profile API",
        priority: "medium",
        dueDate: "Tomorrow",
        assignee: { name: "John Doe", avatar: "/placeholder.svg?height=32&width=32" },
      },
      {
        id: "t3",
        title: "Write documentation",
        priority: "low",
        dueDate: "Jun 5",
        assignee: { name: "John Doe", avatar: "/placeholder.svg?height=32&width=32" },
      },
    ],
  },
  {
    id: "in-progress",
    title: "In Progress",
    tasks: [
      {
        id: "t4",
        title: "Implement dashboard charts",
        priority: "high",
        dueDate: "Today",
        assignee: { name: "John Doe", avatar: "/placeholder.svg?height=32&width=32" },
      },
      {
        id: "t5",
        title: "Fix navigation bug",
        priority: "medium",
        dueDate: "Tomorrow",
        assignee: { name: "John Doe", avatar: "/placeholder.svg?height=32&width=32" },
      },
    ],
  },
  {
    id: "done",
    title: "Done",
    tasks: [
      {
        id: "t6",
        title: "Setup project structure",
        priority: "high",
        dueDate: "Jun 1",
        assignee: { name: "John Doe", avatar: "/placeholder.svg?height=32&width=32" },
      },
      {
        id: "t7",
        title: "Create component library",
        priority: "medium",
        dueDate: "Jun 1",
        assignee: { name: "John Doe", avatar: "/placeholder.svg?height=32&width=32" },
      },
    ],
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

export function TaskKanban() {
  const [columns, setColumns] = useState<Column[]>(initialColumns)

  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CheckSquare className="h-5 w-5 text-primary" />
          Task Management
        </CardTitle>
        <CardDescription>Manage your tasks and track progress</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 gap-4">
          {columns.map((column) => (
            <div key={column.id} className="flex flex-col space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium">{column.title}</h3>
                <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium">{column.tasks.length}</span>
              </div>

              <div className="flex flex-col space-y-2">
                {column.tasks.map((task) => (
                  <div
                    key={task.id}
                    className={`task-card rounded-md border ${getPriorityColor(task.priority)} border-l-4 bg-card p-3 shadow-sm`}
                  >
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium">{task.title}</h4>

                      <div className="flex items-center justify-between">
                        {task.dueDate && (
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            <span>{task.dueDate}</span>
                          </div>
                        )}

                        {task.assignee && (
                          <div className="h-5 w-5 rounded-full bg-muted">
                            <img
                              src={task.assignee.avatar || "/placeholder.svg"}
                              alt={task.assignee.name}
                              className="h-full w-full rounded-full object-cover"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                <Button variant="ghost" size="sm" className="justify-start text-xs text-muted-foreground">
                  <Plus className="mr-1 h-3 w-3" />
                  Add Task
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
