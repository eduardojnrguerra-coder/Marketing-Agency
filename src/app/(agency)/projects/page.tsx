import { FolderKanban, GitBranch, Milestone, TimerReset } from "lucide-react";
import { PageHeader } from "@/components/modules/page-header";
import { ModuleMetricStrip } from "@/components/modules/module-metric-strip";
import { RecordList } from "@/components/modules/record-list";
import { StatusBadge } from "@/components/modules/status-badge";
import { Progress } from "@/components/ui/progress";
import { campaigns, projects, tasks } from "@/lib/demo-data";
import { calculateBudgetBurn, calculateHourBurn, calculateProjectedMargin } from "@/lib/finance";
import { formatCurrency } from "@/lib/utils";

export default function ProjectsPage() {
  return (
    <div>
      <PageHeader
        title="Projects and Campaigns"
        eyebrow="Delivery operating system"
        description="Purpose-built agency delivery with campaign briefs, milestones, dependencies, recurring work, deliverables, budget burn, blockers, client-visible notes, and profitability."
        icon={FolderKanban}
        primaryAction="Create project"
        secondaryAction="Open workload"
      />
      <ModuleMetricStrip
        metrics={[
          { label: "Active budget", value: formatCurrency(projects.reduce((total, project) => total + project.budget, 0)), detail: "Across retainers, projects, and campaigns." },
          { label: "At-risk work", value: `${projects.filter((project) => project.status === "At risk").length}`, detail: "Projects with blockers or margin compression." },
          { label: "Total blockers", value: `${projects.reduce((total, project) => total + project.blockers, 0)}`, detail: "Escalated delivery impediments." },
          { label: "Avg margin", value: `${Math.round(projects.reduce((total, project) => total + project.margin, 0) / projects.length)}%`, detail: "Current gross margin across delivery." }
        ]}
      />
      <div className="grid gap-5 xl:grid-cols-[1fr_390px]">
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <div key={project.id} className="rounded-lg border bg-card p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold">{project.name}</p>
                  <p className="text-xs text-muted-foreground">{project.client} - {project.serviceLine}</p>
                </div>
                <StatusBadge status={project.status} />
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
                <div>
                  <p className="text-xs text-muted-foreground">Budget burn</p>
                  <p className="font-semibold">{calculateBudgetBurn(project)}%</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Hour burn</p>
                  <p className="font-semibold">{calculateHourBurn(project)}%</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Projected margin</p>
                  <p className="font-semibold">{calculateProjectedMargin(project)}%</p>
                </div>
              </div>
              <Progress value={Math.min(calculateBudgetBurn(project), 100)} className="mt-4" />
              <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                <span>{project.owner}</span>
                <span>{project.dueDate}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="space-y-5">
          <RecordList
            title="Task bottlenecks"
            description="Assigned delivery work with priority, billability, and due date."
            items={tasks.map((task) => ({
              title: task.title,
              subtitle: `${task.client} - ${task.assignee}`,
              meta: `${task.estimatedHours}h est / ${task.actualHours}h actual`,
              status: task.status,
              detail: task.dueDate
            }))}
          />
          <RecordList
            title="Campaign control"
            description="Campaign objectives, channels, spend, launch timing, and KPI progress."
            items={campaigns.map((campaign) => ({
              title: campaign.name,
              subtitle: `${campaign.objective} - ${campaign.channels.join(", ")}`,
              meta: `${formatCurrency(campaign.spend)} spent of ${formatCurrency(campaign.budget)}`,
              status: `${campaign.kpiProgress}% KPI progress`,
              detail: `ROI ${campaign.roi}x`
            }))}
          />
        </div>
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        {[
          { icon: GitBranch, title: "Dependencies", text: "Project phases preserve blockers, predecessor work, launch dependencies, and approval gates." },
          { icon: Milestone, title: "Milestones", text: "Campaigns and projects can track kickoff, creative lock, launch, report, and renewal moments." },
          { icon: TimerReset, title: "Recurring delivery", text: "Retainers use recurring deliverables and task templates with budget and hour burn rollups." }
        ].map((item) => (
          <div key={item.title} className="rounded-lg border bg-card p-5">
            <item.icon className="h-5 w-5 text-primary" />
            <h3 className="mt-4 font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
