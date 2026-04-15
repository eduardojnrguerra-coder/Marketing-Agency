import { GitCompareArrows, MessageCircle, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/modules/page-header";
import { ModuleMetricStrip } from "@/components/modules/module-metric-strip";
import { StatusBadge } from "@/components/modules/status-badge";
import { approvals } from "@/lib/demo-data";

export default function ApprovalsPage() {
  return (
    <div>
      <PageHeader
        title="Approvals and Proofing"
        eyebrow="Versioned review control"
        description="Internal review, client review, proof versions, change requests, comments, due dates, reminders, hidden drafts, comparison, and bottleneck reporting."
        icon={Sparkles}
        primaryAction="Request approval"
        secondaryAction="View proof room"
      />
      <ModuleMetricStrip
        metrics={[
          { label: "Open approvals", value: `${approvals.length}`, detail: "Internal and client review items." },
          { label: "Client-visible", value: `${approvals.filter((item) => item.isClientVisible).length}`, detail: "Proofs available in portal." },
          { label: "Changes requested", value: `${approvals.filter((item) => item.status === "Changes requested").length}`, detail: "Revisions waiting on production." },
          { label: "Total comments", value: `${approvals.reduce((total, approval) => total + approval.comments, 0)}`, detail: "Threaded proof feedback." }
        ]}
      />
      <div className="grid gap-5 xl:grid-cols-[1fr_390px]">
        <div className="grid gap-4 md:grid-cols-2">
          {approvals.map((approval) => (
            <div key={approval.id} className="rounded-lg border bg-card p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold">{approval.deliverable}</p>
                  <p className="text-xs text-muted-foreground">{approval.client} - version {approval.version}</p>
                </div>
                <StatusBadge status={approval.status} />
              </div>
              <div className="mt-4 rounded-lg border bg-background p-3">
                <div className="aspect-video rounded-md bg-[linear-gradient(135deg,rgba(38,184,135,.28),rgba(16,165,199,.18),rgba(226,54,114,.22))]" />
                <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                  <span>{approval.currentStep}</span>
                  <span>Due {approval.dueDate}</span>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                <span>{approval.comments} comments</span>
                <span>{approval.isClientVisible ? "Client visible" : "Internal draft"}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="space-y-5">
          {[
            { icon: GitCompareArrows, title: "Version comparison", text: "Every proof stores version, decision, comments, visibility, and status history." },
            { icon: MessageCircle, title: "Markup-ready comments", text: "Design, copy, video, landing page links, and social cards share one review language." },
            { icon: Sparkles, title: "Reminder logic", text: "Aging approvals trigger client reminders, AM alerts, and escalation into command center." }
          ].map((item) => (
            <div key={item.title} className="rounded-lg border bg-card p-5">
              <item.icon className="h-5 w-5 text-primary" />
              <h3 className="mt-4 font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

