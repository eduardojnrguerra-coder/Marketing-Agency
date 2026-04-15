import { BarChart3, Download, FileClock, Presentation } from "lucide-react";
import { PageHeader } from "@/components/modules/page-header";
import { ModuleMetricStrip } from "@/components/modules/module-metric-strip";
import { RecordList } from "@/components/modules/record-list";
import { reports } from "@/lib/demo-data";

export default function ReportingPage() {
  return (
    <div>
      <PageHeader
        title="Reporting and Analytics"
        eyebrow="Executive and client reporting"
        description="Saved dashboards, internal reports, client reports, scheduled reports, branded exports, KPI narratives, budget burn, retention, profitability, and service-line performance."
        icon={BarChart3}
        primaryAction="Build report"
        secondaryAction="Schedule exports"
      />
      <ModuleMetricStrip
        metrics={[
          { label: "Saved reports", value: `${reports.length}`, detail: "Client, executive, and internal templates." },
          { label: "Ready now", value: `${reports.filter((report) => report.status === "Ready").length}`, detail: "Can be exported or sent." },
          { label: "Client reports", value: `${reports.filter((report) => report.audience === "Client").length}`, detail: "Portal and PDF-ready." },
          { label: "Scheduled", value: `${reports.filter((report) => report.status === "Scheduled").length}`, detail: "Automation-ready cadence." }
        ]}
      />
      <div className="grid gap-5 xl:grid-cols-[1fr_390px]">
        <RecordList
          title="Report library"
          description="Presentation-ready reporting with owner, cadence, audience, and readiness."
          items={reports.map((report) => ({
            title: report.name,
            subtitle: `${report.audience} - ${report.cadence}`,
            meta: `${report.owner} - next ${report.nextRun}`,
            status: report.status
          }))}
        />
        <div className="space-y-5">
          {[
            { icon: Presentation, title: "Client narrative", text: "Wins, issues, work completed, KPI performance, budget used, and next steps." },
            { icon: Download, title: "Export layer", text: "PDF and CSV-ready data contracts with branded report metadata." },
            { icon: FileClock, title: "Scheduled delivery", text: "Report generation can be triggered by cadence, data readiness, and approval state." }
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
