"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Activity } from "lucide-react"

const timelineData = [
  { time: "9:00 AM", type: "coding", duration: "45m", project: "DevFlow Frontend" },
  { time: "9:45 AM", type: "meeting", duration: "30m", project: "Daily Standup" },
  { time: "10:15 AM", type: "coding", duration: "1h 15m", project: "DevFlow Frontend" },
  { time: "11:30 AM", type: "browsing", duration: "15m", project: "Research" },
  { time: "11:45 AM", type: "coding", duration: "1h 15m", project: "API Integration" },
  { time: "1:00 PM", type: "break", duration: "45m", project: "Lunch" },
  { time: "1:45 PM", type: "coding", duration: "2h", project: "Bug Fixes" },
  { time: "3:45 PM", type: "meeting", duration: "30m", project: "Code Review" },
  { time: "4:15 PM", type: "coding", duration: "1h 45m", project: "New Features" },
]

const getActivityColor = (type: string) => {
  switch (type) {
    case "coding":
      return "bg-secondary"
    case "meeting":
      return "bg-primary"
    case "browsing":
      return "bg-muted"
    case "break":
      return "bg-success"
    default:
      return "bg-muted"
  }
}

export function ActivityTimeline() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="h-5 w-5 text-primary" />
          Activity Timeline
        </CardTitle>
        <CardDescription>Today's activities and time allocation</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative space-y-4">
          <div className="absolute inset-y-0 left-3.5 w-px -translate-x-1/2 bg-muted"></div>

          {timelineData.map((item, index) => (
            <div key={index} className="flex gap-4">
              <div
                className={`relative mt-1 h-6 w-6 rounded-full ${getActivityColor(item.type)} flex items-center justify-center`}
              >
                {item.type === "coding" && <span className="text-xs text-white">{"</>"}</span>}
                {item.type === "meeting" && <span className="text-xs text-white">{"M"}</span>}
                {item.type === "browsing" && <span className="text-xs text-white">{"B"}</span>}
                {item.type === "break" && <span className="text-xs text-white">{"R"}</span>}
              </div>
              <div className="flex flex-1 flex-col space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{item.project}</span>
                  <span className="text-xs text-muted-foreground">{item.time}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground capitalize">{item.type}</span>
                  <span className="text-xs font-medium">{item.duration}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-secondary"></div>
            <span>Coding: 6h 15m</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-primary"></div>
            <span>Meetings: 1h</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-success"></div>
            <span>Breaks: 45m</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
