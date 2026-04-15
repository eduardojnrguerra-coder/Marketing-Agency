import { MessagesSquare } from "lucide-react";
import { PageHeader } from "@/components/modules/page-header";
import { ModuleMetricStrip } from "@/components/modules/module-metric-strip";
import { RecordList } from "@/components/modules/record-list";
import { approvals, campaigns, clients, invoices, reports } from "@/lib/demo-data";
import { formatCurrency } from "@/lib/utils";

export default function ClientPortalPage() {
  const client = clients[0];
  const clientApprovals = approvals.filter((approval) => approval.client === client.name);

  return (
    <div>
      <PageHeader
        title={`${client.name} Portal`}
        eyebrow="Client-facing workspace"
        description="A secure, restricted view for approvals, project status, files, invoices, reports, requests, meeting notes, roadmap, and next steps."
        icon={MessagesSquare}
        primaryAction="Submit request"
        secondaryAction="Download report"
      />
      <ModuleMetricStrip
        metrics={[
          { label: "Client health", value: `${client.healthScore}`, detail: `${client.healthStatus} relationship status.` },
          { label: "Open approvals", value: `${clientApprovals.length}`, detail: "Waiting for review or comment." },
          { label: "Active services", value: `${client.services.length}`, detail: client.services.join(", ") },
          { label: "Monthly retainer", value: formatCurrency(client.mrr), detail: "Billing terms visible to authorized users." }
        ]}
      />
      <div className="grid gap-5 xl:grid-cols-2">
        <RecordList
          title="Approvals waiting"
          description="Client-friendly review mode with version, due date, and comments."
          items={clientApprovals.map((approval) => ({
            title: approval.deliverable,
            subtitle: `Version ${approval.version} - ${approval.currentStep}`,
            meta: `Due ${approval.dueDate}`,
            status: approval.status,
            detail: `${approval.comments} comments`
          }))}
        />
        <RecordList
          title="Reports and invoices"
          description="Clients can download polished reports and invoices without seeing internal data."
          items={[
            ...reports.filter((report) => report.audience === "Client").map((report) => ({
              title: report.name,
              subtitle: `${report.cadence} report`,
              meta: `Next ${report.nextRun}`,
              status: report.status,
              detail: report.owner
            })),
            ...invoices.filter((invoice) => invoice.client === client.name).map((invoice) => ({
              title: invoice.number,
              subtitle: "Invoice",
              meta: formatCurrency(invoice.amount),
              status: invoice.status,
              detail: invoice.dueDate
            }))
          ]}
        />
      </div>
      <div className="mt-5">
        <RecordList
          title="Campaign status"
          description="Client-readable summary of active campaign progress."
          items={campaigns.filter((campaign) => campaign.client === client.name).map((campaign) => ({
            title: campaign.name,
            subtitle: campaign.objective,
            meta: `${campaign.channels.join(", ")} - launch ${campaign.launchDate}`,
            status: `${campaign.kpiProgress}% KPI progress`,
            detail: `ROI ${campaign.roi}x`
          }))}
        />
      </div>
    </div>
  );
}

