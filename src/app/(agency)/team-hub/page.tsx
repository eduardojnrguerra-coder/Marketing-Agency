import { CircleGauge } from "lucide-react";
import { PageHeader } from "@/components/modules/page-header";
import { ModuleMetricStrip } from "@/components/modules/module-metric-strip";
import { RecordList } from "@/components/modules/record-list";
import { WorkloadHeatmap } from "@/components/modules/workload-heatmap";
import { approvals, tasks, team } from "@/lib/demo-data";

export default function TeamHubPage() {
  return (
    <div>
      <PageHeader
        title="Team Hub"
        eyebrow="Personal operating cockpit"
        description="Today priorities, overdue tasks, assigned projects, approval waits, time log reminders, team announcements, deadlines, and personal utilization."
        icon={CircleGauge}
        primaryAction="Start focus session"
        secondaryAction="Log time"
      />
      <ModuleMetricStrip
        metrics={[
          { label: "Today priority", value: `${tasks.filter((task) => task.priority === "Urgent" || task.priority === "High").length}`, detail: "High-impact tasks due soon." },
          { label: "Approvals waiting", value: `${approvals.length}`, detail: "Internal and client reviews." },
          { label: "Time reminder", value: "2.5h", detail: "Unlogged estimate from yesterday." },
          { label: "Personal utilization", value: `${team[4].utilization}%`, detail: `${team[4].name} is over target.` }
        ]}
      />
      <div className="grid gap-5 xl:grid-cols-[1fr_390px]">
        <RecordList
          title="Daily focus queue"
          description="Work prioritized by urgency, client risk, approval blockers, and due dates."
          items={tasks.map((task) => ({
            title: task.title,
            subtitle: `${task.client} - ${task.project}`,
            meta: `${task.assignee} - due ${task.dueDate}`,
            status: task.status,
            detail: task.priority
          }))}
        />
        <WorkloadHeatmap />
      </div>
    </div>
  );
}

