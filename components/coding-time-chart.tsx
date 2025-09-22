"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Code2 } from "lucide-react"
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const data = [
  { hour: "9 AM", javascript: 25, typescript: 15, python: 5, html: 10 },
  { hour: "10 AM", javascript: 30, typescript: 20, python: 10, html: 5 },
  { hour: "11 AM", javascript: 20, typescript: 25, python: 15, html: 0 },
  { hour: "12 PM", javascript: 10, typescript: 15, python: 5, html: 5 },
  { hour: "1 PM", javascript: 5, typescript: 10, python: 0, html: 0 },
  { hour: "2 PM", javascript: 15, typescript: 20, python: 10, html: 5 },
  { hour: "3 PM", javascript: 25, typescript: 30, python: 15, html: 10 },
  { hour: "4 PM", javascript: 35, typescript: 25, python: 10, html: 5 },
  { hour: "5 PM", javascript: 20, typescript: 15, python: 5, html: 0 },
]

const chartConfig = {
  javascript: {
    label: "JavaScript",
    color: "hsl(var(--chart-1))",
  },
  typescript: {
    label: "TypeScript",
    color: "hsl(var(--chart-2))",
  },
  python: {
    label: "Python",
    color: "hsl(var(--chart-3))",
  },
  html: {
    label: "HTML/CSS",
    color: "hsl(var(--chart-4))",
  },
} satisfies ChartConfig

export function CodingTimeChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Code2 className="h-5 w-5 text-primary" />
          Coding Time Distribution
        </CardTitle>
        <CardDescription>Time spent coding by language (minutes)</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <BarChart
            data={data}
            margin={{
              top: 20,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="hour" />
            <YAxis />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Legend />
            <Bar dataKey="javascript" stackId="a" fill="var(--color-javascript)" />
            <Bar dataKey="typescript" stackId="a" fill="var(--color-typescript)" />
            <Bar dataKey="python" stackId="a" fill="var(--color-python)" />
            <Bar dataKey="html" stackId="a" fill="var(--color-html)" />
          </BarChart>
        </ChartContainer>
        <div className="mt-4 flex items-center justify-between text-sm">
          <div className="font-medium">
            Total Active Time: <span className="text-primary">5h 35m</span>
          </div>
          <div className="text-muted-foreground">
            vs. Yesterday: <span className="text-success">+45m</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
