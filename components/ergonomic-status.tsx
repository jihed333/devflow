"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { AlertTriangle, ThumbsUp } from "lucide-react"

export function ErgonomicStatus() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ThumbsUp className="h-5 w-5 text-primary" />
          Ergonomic Status
        </CardTitle>
        <CardDescription>Current posture quality and recommendations</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Current Posture Score</span>
              <span className="text-sm font-medium">72/100</span>
            </div>
            <Progress value={72} className="h-2" />
            <div className="flex items-center gap-2 text-xs text-amber-500">
              <AlertTriangle className="h-3 w-3" />
              <span>Your posture needs attention</span>
            </div>
          </div>

          <div className="rounded-md bg-muted p-3">
            <h4 className="mb-2 text-sm font-medium">Improvement Suggestions</h4>
            <ul className="space-y-1 text-xs">
              <li className="flex items-start gap-2">
                <div className="mt-0.5 h-2 w-2 rounded-full bg-accent"></div>
                <span>Raise your monitor to eye level</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="mt-0.5 h-2 w-2 rounded-full bg-accent"></div>
                <span>Keep your back straight against the chair</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="mt-0.5 h-2 w-2 rounded-full bg-primary"></div>
                <span>Take a short break in 15 minutes</span>
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-medium">Recent Posture History</h4>
            <div className="flex h-10 w-full gap-0.5">
              {Array.from({ length: 24 }).map((_, i) => (
                <div
                  key={i}
                  className={`h-full flex-1 rounded-sm ${
                    i >= 0 && i <= 5
                      ? "bg-success"
                      : i >= 6 && i <= 12
                        ? "bg-primary"
                        : i >= 13 && i <= 18
                          ? "bg-accent"
                          : "bg-primary"
                  }`}
                  style={{
                    height: `${
                      i >= 0 && i <= 5 ? "100%" : i >= 6 && i <= 12 ? "80%" : i >= 13 && i <= 18 ? "60%" : "90%"
                    }`,
                  }}
                  title={`${i * 10} minutes ago`}
                />
              ))}
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>4 hours ago</span>
              <span>2 hours ago</span>
              <span>Now</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
