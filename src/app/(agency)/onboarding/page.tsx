import { FileCheck2, KeyRound, ListChecks, Rocket } from "lucide-react";
import { PageHeader } from "@/components/modules/page-header";
import { ModuleMetricStrip } from "@/components/modules/module-metric-strip";
import { RecordList } from "@/components/modules/record-list";
import { Progress } from "@/components/ui/progress";
import { onboardingItems } from "@/lib/demo-data";

export default function OnboardingPage() {
  const done = onboardingItems.filter((item) => item.status === "Done").length;

  return (
    <div>
      <PageHeader
        title="Client Onboarding"
        eyebrow="Won-deal activation"
        description="A guided handoff from sales into account setup, kickoff, access collection, KPI definition, billing setup, and service-specific project templates."
        icon={FileCheck2}
        primaryAction="Launch onboarding"
        secondaryAction="View handoff notes"
      />
      <ModuleMetricStrip
        metrics={[
          { label: "Onboarding progress", value: `${Math.round((done / onboardingItems.length) * 100)}%`, detail: "Completed kickoff and intake work." },
          { label: "Client action items", value: `${onboardingItems.filter((item) => item.status === "Blocked").length}`, detail: "Items waiting on client or access." },
          { label: "SLA windows", value: "2 active", detail: "Kickoff and access collection timers." },
          { label: "Templates queued", value: "7", detail: "Service-specific delivery templates ready." }
        ]}
      />
      <div className="grid gap-5 xl:grid-cols-[1fr_390px]">
        <div className="rounded-lg border bg-card p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-semibold">Nova Athletics onboarding path</h3>
              <p className="text-sm text-muted-foreground">Social, video, and email retainer setup.</p>
            </div>
            <span className="text-sm font-semibold">68%</span>
          </div>
          <Progress value={68} />
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {[
              { icon: Rocket, title: "Kickoff prep", text: "Stakeholder list, goals, agenda, and internal handoff are linked." },
              { icon: KeyRound, title: "Access requests", text: "Meta, TikTok, Klaviyo, Drive, brand DAM, and analytics credentials tracked." },
              { icon: ListChecks, title: "Delivery generation", text: "Retainer, recurring deliverables, approval template, and report shell are created." }
            ].map((item) => (
              <div key={item.title} className="rounded-lg border bg-background p-4">
                <item.icon className="h-5 w-5 text-primary" />
                <p className="mt-3 text-sm font-semibold">{item.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
        <RecordList
          title="Onboarding checklist"
          description="Internal and client tasks with owner, status, and deadline."
          items={onboardingItems.map((item) => ({
            title: item.item,
            subtitle: item.client,
            meta: `${item.owner} - due ${item.dueDate}`,
            status: item.status
          }))}
        />
      </div>
    </div>
  );
}

