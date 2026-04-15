import { Clock3 } from "lucide-react";
import { PageHeader } from "@/components/modules/page-header";
import { ModuleMetricStrip } from "@/components/modules/module-metric-strip";
import { RecordList } from "@/components/modules/record-list";
import { tasks, team } from "@/lib/demo-data";

export default function TimePage() {
  const billableTasks = tasks.filter((task) => task.billable);

  return (
    <div>
      <PageHeader
        title="Time Tracking"
        eyebrow="Billable intelligence"
        description="Timers, manual entries, weekly timesheets, client/project/service allocation, billable splits, utilization, approvals, reminders, and lock periods."
        icon={Clock3}
        primaryAction="Start timer"
        secondaryAction="Submit timesheet"
      />
      <ModuleMetricStrip
        metrics={[
          { label: "Billable work", value: `${billableTasks.length}/${tasks.length}`, detail: "Tasks currently marked billable." },
          { label: "Weekly logged", value: "286h", detail: "Current team week." },
          { label: "Unsubmitted", value: "4 people", detail: "Reminder automation ready." },
          { label: "Utilization spread", value: `${Math.min(...team.map((user) => user.utilization))}-${Math.max(...team.map((user) => user.utilization))}%`, detail: "Lowest to highest utilization." }
        ]}
      />
      <RecordList
        title="Timesheet focus queue"
        description="Time entries connect to profitability, billing, project burn, and utilization."
        items={tasks.map((task) => ({
          title: task.title,
          subtitle: `${task.client} - ${task.project}`,
          meta: `${task.actualHours}h logged / ${task.estimatedHours}h estimate`,
          status: task.billable ? "Billable" : "Non-billable",
          detail: task.assignee
        }))}
      />
    </div>
  );
}

