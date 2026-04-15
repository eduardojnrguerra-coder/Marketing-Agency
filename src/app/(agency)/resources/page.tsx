import { UsersRound } from "lucide-react";
import { PageHeader } from "@/components/modules/page-header";
import { ModuleMetricStrip } from "@/components/modules/module-metric-strip";
import { WorkloadHeatmap } from "@/components/modules/workload-heatmap";
import { RecordList } from "@/components/modules/record-list";
import { projects, team } from "@/lib/demo-data";
import { calculateAgencyUtilization } from "@/lib/finance";

export default function ResourcesPage() {
  return (
    <div>
      <PageHeader
        title="Resource Planning and Capacity"
        eyebrow="Traffic control"
        description="Role-based scheduling, workload allocation, contractor load, leave-aware forecasting, service-line planning, and hiring warnings."
        icon={UsersRound}
        primaryAction="Rebalance workload"
        secondaryAction="Forecast capacity"
      />
      <ModuleMetricStrip
        metrics={[
          { label: "Agency utilization", value: `${calculateAgencyUtilization(team)}%`, detail: "Average utilization across the team." },
          { label: "Overbooked people", value: `${team.filter((member) => member.utilization > 96).length}`, detail: "Needs traffic manager review." },
          { label: "Available capacity", value: "74h", detail: "Next 2 weeks after booked work." },
          { label: "Hiring signal", value: "Creative", detail: "Repeated over-capacity in production review." }
        ]}
      />
      <div className="grid gap-5 xl:grid-cols-[1fr_390px]">
        <WorkloadHeatmap />
        <RecordList
          title="Staffing forecast"
          description="Future load by project, role, and margin pressure."
          items={projects.map((project) => ({
            title: project.name,
            subtitle: `${project.client} - ${project.serviceLine}`,
            meta: `${project.actualHours}h used of ${project.estimatedHours}h`,
            status: project.status,
            detail: `${project.margin}% margin`
          }))}
        />
      </div>
    </div>
  );
}

