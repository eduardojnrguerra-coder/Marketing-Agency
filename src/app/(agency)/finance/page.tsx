import { BadgeDollarSign } from "lucide-react";
import { PageHeader } from "@/components/modules/page-header";
import { ModuleMetricStrip } from "@/components/modules/module-metric-strip";
import { RecordList } from "@/components/modules/record-list";
import { clients, invoices, projects } from "@/lib/demo-data";
import { calculateBudgetBurn } from "@/lib/finance";
import { formatCurrency } from "@/lib/utils";

export default function FinancePage() {
  return (
    <div>
      <PageHeader
        title="Financial Operations"
        eyebrow="Profitability and billing"
        description="Estimates, proposals, retainers, billing schedules, invoices, payment tracking, expenses, contractor costs, revenue recognition, budget burn, and margin reporting."
        icon={BadgeDollarSign}
        primaryAction="Create invoice"
        secondaryAction="Review margins"
      />
      <ModuleMetricStrip
        metrics={[
          { label: "Billed", value: formatCurrency(invoices.reduce((total, invoice) => total + invoice.amount, 0)), detail: "Current invoice total." },
          { label: "Collected", value: formatCurrency(invoices.reduce((total, invoice) => total + invoice.collected, 0)), detail: "Cash received." },
          { label: "Overdue", value: formatCurrency(invoices.filter((invoice) => invoice.status === "Overdue").reduce((total, invoice) => total + invoice.amount - invoice.collected, 0)), detail: "Requires collections workflow." },
          { label: "Retainer MRR", value: formatCurrency(clients.reduce((total, client) => total + client.mrr, 0)), detail: "Recurring revenue base." }
        ]}
      />
      <div className="grid gap-5 xl:grid-cols-2">
        <RecordList
          title="Invoice aging and collections"
          description="Payment status, aging bucket, and collection amount."
          items={invoices.map((invoice) => ({
            title: invoice.number,
            subtitle: invoice.client,
            meta: `${formatCurrency(invoice.collected)} collected of ${formatCurrency(invoice.amount)}`,
            status: invoice.status,
            detail: invoice.agingBucket
          }))}
        />
        <RecordList
          title="Budget vs actual"
          description="Project profitability pressure appears before final billing."
          items={projects.map((project) => ({
            title: project.name,
            subtitle: project.client,
            meta: `${formatCurrency(project.actualCost)} cost / ${formatCurrency(project.budget)} budget`,
            status: `${project.margin}% margin`,
            detail: `${calculateBudgetBurn(project)}% burn`
          }))}
        />
      </div>
    </div>
  );
}

