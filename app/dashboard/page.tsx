import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { FocusStateTracker } from "@/components/focus-state-tracker"
import { CodingTimeChart } from "@/components/coding-time-chart"
import { ActivityTimeline } from "@/components/activity-timeline"
import { TaskKanban } from "@/components/task-kanban"
import { ErgonomicStatus } from "@/components/ergonomic-status"

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-transparent">
      <Sidebar className="hidden w-64 md:block" />

      <div className="flex flex-1 flex-col">
        <Header />

        <main className="flex-1 overflow-auto p-4 md:p-6">
          <div className="mx-auto max-w-7xl">
            <h1 className="mb-6 text-2xl font-bold">Developer Dashboard</h1>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              <FocusStateTracker />
              <CodingTimeChart />
              <ActivityTimeline />
              <TaskKanban />
              <ErgonomicStatus />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
