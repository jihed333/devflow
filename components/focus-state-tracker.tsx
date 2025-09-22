"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock, Zap } from "lucide-react"

export function FocusStateTracker() {
  const [focusValue, setFocusValue] = useState(65)
  const [flowDuration, setFlowDuration] = useState("02:45:18")

  // Simulate focus state changes
  useEffect(() => {
    const interval = setInterval(() => {
      setFocusValue((prev) => {
        const change = Math.random() > 0.5 ? 2 : -2
        const newValue = prev + change
        return Math.min(Math.max(newValue, 30), 95)
      })
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="h-5 w-5 text-primary" />
          Focus State Tracker
        </CardTitle>
        <CardDescription>Current focus level and flow state duration</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Current Focus Level</span>
              <span className="text-sm font-medium">{focusValue}%</span>
            </div>
            <div className="relative h-4 w-full overflow-hidden rounded-full bg-muted">
              <div
                className={`focus-state-indicator absolute inset-y-0 left-0 rounded-full ${
                  focusValue >= 80 ? "bg-success" : focusValue >= 50 ? "bg-primary" : "bg-accent"
                }`}
                style={{ width: `${focusValue}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Distracted</span>
              <span>Focused</span>
              <span>Flow State</span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Flow State Duration Today</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-muted-foreground" />
              <span className="text-2xl font-bold">{flowDuration}</span>
            </div>
            <div className="text-xs text-muted-foreground">
              <span>Daily Goal: 04:00:00 (69% achieved)</span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Flow State Timeline</span>
            </div>
            <div className="flex h-8 w-full gap-0.5">
              {Array.from({ length: 24 }).map((_, i) => (
                <div
                  key={i}
                  className={`h-full flex-1 rounded-sm ${
                    i >= 9 && i <= 11 ? "bg-success" : i >= 14 && i <= 16 ? "bg-primary" : "bg-muted"
                  }`}
                  title={`${i}:00 - ${i + 1}:00`}
                />
              ))}
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>12 AM</span>
              <span>6 AM</span>
              <span>12 PM</span>
              <span>6 PM</span>
              <span>12 AM</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
