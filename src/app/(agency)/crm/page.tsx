import { BriefcaseBusiness, CalendarClock, FileText, Target } from "lucide-react";
import { PageHeader } from "@/components/modules/page-header";
import { ModuleMetricStrip } from "@/components/modules/module-metric-strip";
import { OpportunityTable } from "@/components/modules/opportunity-table";
import { RecordList } from "@/components/modules/record-list";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { deals } from "@/lib/demo-data";
import { calculateWeightedPipeline } from "@/lib/finance";
import { formatCurrency } from "@/lib/utils";

export default function CRMPage() {
  const proposalValue = deals.filter((deal) => deal.proposalStatus === "Sent").reduce((total, deal) => total + deal.value, 0);

  return (
    <div>
      <PageHeader
        title="CRM and Sales Pipeline"
        eyebrow="Revenue operations"
        description="Agency-specific CRM that connects leads, deals, proposals, contracts, follow-ups, service interest, and won-deal handoff into onboarding and delivery."
        icon={BriefcaseBusiness}
        primaryAction="Create opportunity"
        secondaryAction="Generate proposal"
      />
      <ModuleMetricStrip
        metrics={[
          { label: "Open pipeline", value: formatCurrency(deals.reduce((total, deal) => total + deal.value, 0)), detail: "Total active opportunity value." },
          { label: "Weighted forecast", value: formatCurrency(calculateWeightedPipeline(deals)), detail: "Probability-adjusted revenue." },
          { label: "Proposal value", value: formatCurrency(proposalValue), detail: "Currently in buyer review." },
          { label: "Avg deal score", value: `${Math.round(deals.reduce((total, deal) => total + deal.score, 0) / deals.length)}`, detail: "Fit, urgency, budget, and authority." }
        ]}
      />

      <div className="grid gap-5 xl:grid-cols-[1fr_390px]">
        <OpportunityTable deals={deals} />
        <div className="space-y-5">
          <RecordList
            title="Next best follow-ups"
            description="High-value sales actions with proposal and stakeholder context."
            items={deals.map((deal) => ({
              title: deal.company,
              subtitle: deal.nextStep,
              meta: `${deal.owner} - ${deal.expectedCloseDate}`,
              status: deal.stage,
              detail: formatCurrency(deal.value)
            }))}
          />
          <Card>
            <CardHeader>
              <CardTitle>Won Deal Handoff</CardTitle>
              <CardDescription>Captured data that transfers into onboarding, delivery, finance, and reporting.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3 text-sm">
              {[
                { icon: Target, label: "Service interest", value: "Templates map into project scopes and recurring deliverables." },
                { icon: FileText, label: "Proposal terms", value: "Accepted pricing becomes retainers, milestones, or billing schedules." },
                { icon: CalendarClock, label: "Close date", value: "Triggers kickoff SLA and access collection timeline." }
              ].map((item) => (
                <div key={item.label} className="flex gap-3 rounded-lg border bg-background p-3">
                  <item.icon className="mt-0.5 h-4 w-4 text-primary" />
                  <div>
                    <p className="font-medium">{item.label}</p>
                    <p className="text-muted-foreground">{item.value}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

