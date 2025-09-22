"use client"

import type React from "react"
import {
  type LucideIcon,
  BarChart3,
  Clock,
  CheckSquare,
  User,
  Settings,
  Home,
  Activity,
  Users,
  Target,
  GitBranch,
  Calendar,
  Trophy,
} from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { usePathname } from "next/navigation"
import { useI18n } from "@/lib/i18n"

interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> {
  isCollapsed?: boolean
}

interface SidebarItemProps {
  icon: LucideIcon
  title: string
  path: string
  isActive?: boolean
}

export function Sidebar({ className, isCollapsed = false }: SidebarProps) {
  const pathname = usePathname()
  const isManagerRoute = pathname?.startsWith("/manager")
  const { t } = useI18n()

  return (
    <div className={cn("flex h-full flex-col border-r bg-card", className)}>
      <div className="flex h-14 items-center border-b px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-full bg-primary"></div>
          {!isCollapsed && (
            <span className="font-semibold hover:underline">{isManagerRoute ? "DevFlow Insight - PM" : "DevFlow Insight"}</span>
          )}
        </Link>
      </div>
      <div className="flex-1 overflow-auto py-2">
        <nav className="grid gap-1 px-2">
          {isManagerRoute ? (
            <>
              <SidebarItem icon={Home} title={t("nav.pmDashboard")} path="/manager" isActive={pathname === "/manager"} />
              <SidebarItem
                icon={Users}
                title={t("nav.teamPerformance")}
                path="/manager/team"
                isActive={pathname === "/manager/team"}
              />
              <SidebarItem
                icon={Target}
                title={t("nav.projectHealth")}
                path="/manager/projects"
                isActive={pathname === "/manager/projects"}
              />
              <SidebarItem
                icon={GitBranch}
                title={t("nav.codeReviews")}
                path="/manager/reviews"
                isActive={pathname === "/manager/reviews"}
              />
              <SidebarItem
                icon={BarChart3}
                title={t("nav.analytics")}
                path="/manager/analytics"
                isActive={pathname === "/manager/analytics"}
              />
              <SidebarItem
                icon={Calendar}
                title={t("nav.planning")}
                path="/manager/planning"
                isActive={pathname === "/manager/planning"}
              />
              <SidebarItem
                icon={Activity}
                title={t("nav.reports")}
                path="/manager/reports"
                isActive={pathname === "/manager/reports"}
              />
              <SidebarItem icon={Settings} title={t("nav.settings")} path="/settings" isActive={pathname === "/settings"} />
            </>
          ) : (
            <>
              <SidebarItem icon={Home} title={t("nav.dashboard")} path="/dashboard" isActive={pathname === "/dashboard"} />
              <SidebarItem icon={Activity} title={t("nav.activity")} path="/activity" isActive={pathname === "/activity"} />
              <SidebarItem icon={BarChart3} title={t("nav.metrics")} path="/metrics" isActive={pathname === "/metrics"} />
              <SidebarItem icon={Trophy} title={t("nav.leaderboard")} path="/leaderboard" isActive={pathname === "/leaderboard"} />
              <SidebarItem
                icon={Clock}
                title={t("nav.timeTracking")}
                path="/time-tracking"
                isActive={pathname === "/time-tracking"}
              />
              <SidebarItem icon={CheckSquare} title={t("nav.tasks")} path="/tasks" isActive={pathname === "/tasks"} />
              <SidebarItem icon={User} title={t("nav.profile")} path="/profile" isActive={pathname === "/profile"} />
              <SidebarItem icon={Settings} title={t("nav.settings")} path="/settings" isActive={pathname === "/settings"} />
            </>
          )}
        </nav>
      </div>
      <div className="border-t p-4">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-muted">
            <img
              src="/placeholder.svg?height=32&width=32"
              alt="User avatar"
              className="h-full w-full rounded-full object-cover"
            />
          </div>
          {!isCollapsed && (
            <div className="flex flex-col">
              <span className="text-sm font-medium">{isManagerRoute ? "Sarah Wilson" : "Jihed Hagui"}</span>
              <span className="text-xs text-muted-foreground">{isManagerRoute ? "Project Manager" : "Developer"}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function SidebarItem({ icon: Icon, title, path, isActive }: SidebarItemProps) {
  return (
    <Link
      href={path}
      className={cn(
        "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors",
        isActive ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground",
      )}
    >
      <Icon className="h-4 w-4" />
      <span>{title}</span>
    </Link>
  )
}
