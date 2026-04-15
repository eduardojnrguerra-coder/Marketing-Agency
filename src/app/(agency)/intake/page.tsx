import { FileInput, Route, ShieldCheck, WandSparkles } from "lucide-react";
import { PageHeader } from "@/components/modules/page-header";
import { ModuleMetricStrip } from "@/components/modules/module-metric-strip";
import { IntakeRequestForm } from "@/components/modules/intake-request-form";
import { RecordList } from "@/components/modules/record-list";
import { tasks } from "@/lib/demo-data";

export default function IntakePage() {
  return (
    <div>
      <PageHeader
        title="Creative Request Intake"
        eyebrow="Brief quality and routing"
        description="Structured internal and client intake with dynamic service fields, priority scoring, missing brief warnings, assets, approval path selection, and PM routing."
        icon={FileInput}
        primaryAction="Open request queue"
        secondaryAction="Edit form logic"
      />
      <ModuleMetricStrip
        metrics={[
          { label: "Triage queue", value: "11", detail: "Requests awaiting PM decision." },
          { label: "Incomplete briefs", value: "3", detail: "Missing assets, goal, or stakeholder." },
          { label: "Auto-routed", value: "72%", detail: "Assigned by service, load, and urgency." },
          { label: "Avg intake SLA", value: "6.4h", detail: "Submission to accepted brief." }
        ]}
      />
      <div className="grid gap-5 xl:grid-cols-[1fr_390px]">
        <IntakeRequestForm />
        <RecordList
          title="Triage intelligence"
          description="Requests connect to client, project, approval path, budget impact, and capacity."
          items={[
            { title: "Fieldstone urgent carousel revisions", subtitle: "Client direct - approval overdue", meta: "Priority score 94", status: "Urgent", detail: "Billable change" },
            { title: "Solace Meta offer test", subtitle: "Within retainer - assets ready", meta: "Priority score 78", status: "High", detail: "Auto-route paid ads" },
            { title: "Apex industry page copy", subtitle: "Missing product proof points", meta: "Priority score 58", status: "Incomplete", detail: "Needs client" },
            ...tasks.slice(0, 1).map((task) => ({ title: task.title, subtitle: task.client, meta: task.project, status: task.priority, detail: task.assignee }))
          ]}
        />
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        {[
          { icon: WandSparkles, title: "Dynamic service forms", text: "Paid ads, branding, SEO, web, content, video, and strategy collect different fields." },
          { icon: ShieldCheck, title: "Brief completeness", text: "Warnings prevent work from entering production without goals, assets, stakeholders, and approval route." },
          { icon: Route, title: "Auto-routing", text: "Requests route by service line, PM ownership, client, capacity, priority, and budget sensitivity." }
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

