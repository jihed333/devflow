"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Users, GitBranch, MessageSquare, BookOpen } from "lucide-react"

interface TeamMember {
  id: string
  name: string
  role: string
  x: number
  y: number
  connections: Connection[]
}

interface Connection {
  targetId: string
  strength: number
  type: "code_review" | "pair_programming" | "mentoring" | "collaboration"
}

export function CollaborationNetwork() {
  const [threshold, setThreshold] = useState([30])

  const teamMembers: TeamMember[] = [
    {
      id: "alice",
      name: "Alice Johnson",
      role: "Senior Developer",
      x: 200,
      y: 150,
      connections: [
        { targetId: "bob", strength: 85, type: "code_review" },
        { targetId: "charlie", strength: 70, type: "mentoring" },
        { targetId: "diana", strength: 60, type: "collaboration" },
      ],
    },
    {
      id: "bob",
      name: "Bob Smith",
      role: "Frontend Developer",
      x: 350,
      y: 100,
      connections: [
        { targetId: "alice", strength: 85, type: "code_review" },
        { targetId: "diana", strength: 75, type: "pair_programming" },
        { targetId: "charlie", strength: 45, type: "collaboration" },
      ],
    },
    {
      id: "charlie",
      name: "Charlie Brown",
      role: "Backend Developer",
      x: 350,
      y: 250,
      connections: [
        { targetId: "alice", strength: 70, type: "mentoring" },
        { targetId: "diana", strength: 80, type: "code_review" },
        { targetId: "bob", strength: 45, type: "collaboration" },
      ],
    },
    {
      id: "diana",
      name: "Diana Prince",
      role: "Full Stack Developer",
      x: 500,
      y: 175,
      connections: [
        { targetId: "bob", strength: 75, type: "pair_programming" },
        { targetId: "charlie", strength: 80, type: "code_review" },
        { targetId: "alice", strength: 60, type: "collaboration" },
      ],
    },
  ]

  const getConnectionColor = (type: string) => {
    switch (type) {
      case "code_review":
        return "#1E90FF"
      case "pair_programming":
        return "#FFA500"
      case "mentoring":
        return "#4CAF50"
      case "collaboration":
        return "#9C27B0"
      default:
        return "#666"
    }
  }

  const getConnectionIcon = (type: string) => {
    switch (type) {
      case "code_review":
        return <GitBranch className="h-4 w-4" />
      case "pair_programming":
        return <Users className="h-4 w-4" />
      case "mentoring":
        return <BookOpen className="h-4 w-4" />
      case "collaboration":
        return <MessageSquare className="h-4 w-4" />
      default:
        return <Users className="h-4 w-4" />
    }
  }

  const filteredConnections = teamMembers.flatMap((member) =>
    member.connections
      .filter((conn) => conn.strength >= threshold[0])
      .map((conn) => ({
        source: member,
        target: teamMembers.find((m) => m.id === conn.targetId)!,
        ...conn,
      })),
  )

  const collaborationStats = {
    totalConnections: teamMembers.reduce((acc, member) => acc + member.connections.length, 0),
    averageStrength: Math.round(
      teamMembers.reduce((acc, member) => acc + member.connections.reduce((sum, conn) => sum + conn.strength, 0), 0) /
        teamMembers.reduce((acc, member) => acc + member.connections.length, 0),
    ),
    strongConnections: teamMembers.reduce(
      (acc, member) => acc + member.connections.filter((conn) => conn.strength >= 70).length,
      0,
    ),
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {/* Network Visualization */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            Team Collaboration Network
          </CardTitle>
          <CardDescription>
            Interactive visualization of team member interactions and collaboration patterns
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium">Connection Threshold:</span>
              <div className="flex-1 max-w-xs">
                <Slider value={threshold} onValueChange={setThreshold} max={100} min={0} step={10} className="w-full" />
              </div>
              <span className="text-sm text-muted-foreground">{threshold[0]}%</span>
            </div>

            <div className="relative">
              <svg width="600" height="350" className="border rounded-lg bg-muted/10">
                {/* Render connections */}
                {filteredConnections.map((connection, index) => (
                  <line
                    key={index}
                    x1={connection.source.x}
                    y1={connection.source.y}
                    x2={connection.target.x}
                    y2={connection.target.y}
                    stroke={getConnectionColor(connection.type)}
                    strokeWidth={Math.max(1, connection.strength / 20)}
                    opacity={0.7}
                  />
                ))}

                {/* Render team members */}
                {teamMembers.map((member) => (
                  <g key={member.id}>
                    <circle
                      cx={member.x}
                      cy={member.y}
                      r="25"
                      fill="hsl(var(--primary))"
                      stroke="hsl(var(--background))"
                      strokeWidth="3"
                    />
                    <text
                      x={member.x}
                      y={member.y + 40}
                      textAnchor="middle"
                      className="text-xs font-medium fill-foreground"
                    >
                      {member.name.split(" ")[0]}
                    </text>
                    <text x={member.x} y={member.y + 52} textAnchor="middle" className="text-xs fill-muted-foreground">
                      {member.role.split(" ")[0]}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Collaboration Metrics & Legend */}
      <div className="space-y-6">
        {/* Metrics */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Collaboration Metrics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{collaborationStats.totalConnections}</div>
              <p className="text-sm text-muted-foreground">Total Connections</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{collaborationStats.averageStrength}%</div>
              <p className="text-sm text-muted-foreground">Average Strength</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{collaborationStats.strongConnections}</div>
              <p className="text-sm text-muted-foreground">Strong Connections (70%+)</p>
            </div>
          </CardContent>
        </Card>

        {/* Legend */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Connection Types</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-4 h-1 bg-[#1E90FF] rounded"></div>
              <div className="flex items-center gap-2">
                {getConnectionIcon("code_review")}
                <span className="text-sm">Code Review</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-1 bg-[#FFA500] rounded"></div>
              <div className="flex items-center gap-2">
                {getConnectionIcon("pair_programming")}
                <span className="text-sm">Pair Programming</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-1 bg-[#4CAF50] rounded"></div>
              <div className="flex items-center gap-2">
                {getConnectionIcon("mentoring")}
                <span className="text-sm">Mentoring</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-1 bg-[#9C27B0] rounded"></div>
              <div className="flex items-center gap-2">
                {getConnectionIcon("collaboration")}
                <span className="text-sm">General Collaboration</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Team Insights */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Team Insights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">Most Connected</span>
              <Badge variant="secondary">Alice Johnson</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Best Mentor</span>
              <Badge variant="secondary">Alice Johnson</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Top Reviewer</span>
              <Badge variant="secondary">Charlie Brown</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Collaboration Score</span>
              <Badge className="bg-success text-success-foreground">Excellent</Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
