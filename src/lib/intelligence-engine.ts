import type { SimulationState } from "./simulation-engine";

export type IntelligenceCategory = "Profitability" | "Approvals" | "Capacity" | "Cash" | "Retention" | "Growth";
export type IntelligenceType = "risk" | "opportunity";

export interface ExecutiveIntelligenceAction {
  id: string;
  rank: number;
  type: IntelligenceType;
  category: IntelligenceCategory;
  title: string;
  impactScore: number;
  impactLabel: "Critical" | "High" | "Medium";
  financialImpact: number;
  whyItMatters: string;
  suggestedAction: string;
  href: string;
  cta: string;
}

export interface ExecutiveIntelligence {
  topActions: ExecutiveIntelligenceAction[];
  riskCount: number;
  opportunityCount: number;
  totalFinancialImpact: number;
  generatedAt: string;
}

export function generateExecutiveIntelligence(state: SimulationState): ExecutiveIntelligence {
  const riskActions = detectRiskActions(state);
  const opportunityActions = detectOpportunityActions(state);
  const allActions = [...riskActions, ...opportunityActions]
    .sort((a, b) => b.impactScore - a.impactScore || b.financialImpact - a.financialImpact)
    .map((action, index) => ({ ...action, rank: index + 1 }));

  const topActions = allActions.slice(0, 5);

  return {
    topActions,
    riskCount: riskActions.length,
    opportunityCount: opportunityActions.length,
    totalFinancialImpact: topActions.reduce((total, action) => total + action.financialImpact, 0),
    generatedAt: state.simulationDate
  };
}

function detectRiskActions(state: SimulationState): Omit<ExecutiveIntelligenceAction, "rank">[] {
  const projectMarginRisks = state.projects
    .filter((project) => project.margin < 35 || project.actualCost / Math.max(project.budget, 1) > 0.84)
    .map((project) => {
      const budgetBurn = Math.round((project.actualCost / Math.max(project.budget, 1)) * 100);
      const recoveryValue = Math.max(0, Math.round(project.budget * 0.42 - (project.budget - project.actualCost)));
      return action({
        id: `profitability-${project.id}`,
        type: "risk",
        category: "Profitability",
        title: `Protect margin on ${project.name}`,
        impactScore: score(92, recoveryValue, project.margin < 28 ? 12 : 0),
        financialImpact: recoveryValue,
        whyItMatters: `${project.client} is running at ${project.margin}% margin with ${budgetBurn}% budget burn. If delivery continues at this pace, the project can erase target profit and consume senior capacity.`,
        suggestedAction: "Freeze nonessential revisions, review scope with the PM, and prepare a change order before the next production sprint.",
        href: "/projects",
        cta: "Open project"
      });
    });

  const overdueApprovalRisks = state.approvals
    .filter((approval) => approval.status !== "Approved" && approval.dueDate <= state.simulationDate)
    .map((approval) => {
      const client = state.clients.find((item) => item.name === approval.client);
      const financialImpact = Math.round((client?.mrr ?? 12000) * 0.35);
      return action({
        id: `approval-${approval.id}`,
        type: "risk",
        category: "Approvals",
        title: `Unblock ${approval.deliverable}`,
        impactScore: score(78, financialImpact, approval.comments > 20 ? 8 : 0),
        financialImpact,
        whyItMatters: `${approval.client} is delayed at ${approval.currentStep}. Approval drag is now visible to the client and can push launch timing, billing confidence, and account sentiment.`,
        suggestedAction: "Move feedback into one decision window, assign one accountable approver, and send a concise client review reminder.",
        href: "/approvals",
        cta: "Open approval"
      });
    });

  const overloadedStaffRisks = state.team
    .filter((member) => member.utilization > 96)
    .map((member) =>
      action({
        id: `capacity-${member.id}`,
        type: "risk",
        category: "Capacity",
        title: `Rebalance ${member.name}'s workload`,
        impactScore: score(74, (member.utilization - 90) * member.costRate * 8, member.utilization > 108 ? 10 : 0),
        financialImpact: Math.round((member.utilization - 90) * member.costRate * 8),
        whyItMatters: `${member.title} is at ${member.utilization}% utilization. This raises review latency, quality risk, and delivery slippage across high-value client work.`,
        suggestedAction: "Move review-heavy tasks to available team capacity or contractor bench and protect the next 48 hours for priority deliverables.",
        href: "/resources",
        cta: "Open capacity"
      })
    );

  const lateInvoiceRisks = state.invoices
    .filter((invoice) => invoice.status === "Overdue" || (invoice.status === "Partially paid" && invoice.dueDate <= state.simulationDate))
    .map((invoice) => {
      const outstanding = invoice.amount - invoice.collected;
      return action({
        id: `cash-${invoice.id}`,
        type: "risk",
        category: "Cash",
        title: `Collect ${invoice.number} from ${invoice.client}`,
        impactScore: score(86, outstanding),
        financialImpact: outstanding,
        whyItMatters: `${invoice.client} has ${outstanding.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })} outstanding. Cash drag hides delivery margin and can mask account dissatisfaction.`,
        suggestedAction: "Send the owner-level collection note, confirm payment date, and pause nonessential out-of-scope work until the balance is resolved.",
        href: "/finance",
        cta: "Open invoice"
      });
    });

  const churnRisks = state.clients
    .filter((client) => client.healthScore < 68 || client.healthStatus === "At risk" || client.overdueInvoices > 0)
    .map((client) =>
      action({
        id: `retention-${client.id}`,
        type: "risk",
        category: "Retention",
        title: `Run retention save plan for ${client.name}`,
        impactScore: score(90, client.mrr * 3, client.healthScore < 55 ? 12 : 0),
        financialImpact: client.mrr * 3,
        whyItMatters: `${client.name} has a ${client.healthScore} health score, ${client.grossMargin}% margin, ${client.openApprovals} open approvals, and ${client.overdueInvoices} overdue invoices. The next renewal window is exposed.`,
        suggestedAction: "Schedule an executive check-in, consolidate blockers, agree a 30-day recovery plan, and reset value narrative before renewal.",
        href: "/clients",
        cta: "Open client"
      })
    );

  return [...projectMarginRisks, ...overdueApprovalRisks, ...overloadedStaffRisks, ...lateInvoiceRisks, ...churnRisks];
}

function detectOpportunityActions(state: SimulationState): Omit<ExecutiveIntelligenceAction, "rank">[] {
  const upsells = state.clients
    .filter((client) => client.healthScore >= 82 && client.grossMargin >= 45)
    .slice(0, 3)
    .map((client) => {
      const service = suggestedService(client.services);
      return action({
        id: `upsell-${client.id}`,
        type: "opportunity",
        category: "Growth",
        title: `Pitch ${service} expansion to ${client.name}`,
        impactScore: score(68, client.mrr * 0.22 * 6, client.healthScore > 90 ? 8 : 0),
        financialImpact: Math.round(client.mrr * 0.22 * 6),
        whyItMatters: `${client.name} is healthy at ${client.healthScore} with ${client.grossMargin}% margin. Expansion is more likely while account sentiment and delivery performance are strong.`,
        suggestedAction: `Package a ${service} add-on with clear KPI ownership and present it in the next account review.`,
        href: "/clients",
        cta: "Open account"
      });
    });

  const renewals = state.clients
    .filter((client) => daysUntil(client.renewalDate, state.simulationDate) <= 75)
    .map((client) =>
      action({
        id: `renewal-${client.id}`,
        type: "opportunity",
        category: "Retention",
        title: `Secure renewal path for ${client.name}`,
        impactScore: score(82, client.mrr * 4, daysUntil(client.renewalDate, state.simulationDate) < 30 ? 10 : 0),
        financialImpact: client.mrr * 4,
        whyItMatters: `${client.name} renews in ${Math.max(0, daysUntil(client.renewalDate, state.simulationDate))} days. Renewal work should start before pricing and approval pressure compress the conversation.`,
        suggestedAction: "Prepare QBR proof, value delivered, next-quarter roadmap, and renewal options with a clear decision deadline.",
        href: "/clients",
        cta: "Open renewal"
      })
    );

  const priceIncreases = state.clients
    .filter((client) => client.grossMargin < 38 && client.healthScore >= 60)
    .map((client) =>
      action({
        id: `pricing-${client.id}`,
        type: "opportunity",
        category: "Profitability",
        title: `Raise pricing or narrow scope for ${client.name}`,
        impactScore: score(76, client.mrr * 0.12 * 12, client.grossMargin < 30 ? 10 : 0),
        financialImpact: Math.round(client.mrr * 0.12 * 12),
        whyItMatters: `${client.name} is below target margin at ${client.grossMargin}%. A pricing reset or scoped retainer protects profit without needing new sales volume.`,
        suggestedAction: "Create a renewal pricing tier with reduced included hours, clearer change-order rules, and a premium option tied to business outcomes.",
        href: "/finance",
        cta: "Open pricing"
      })
    );

  const serviceOpportunities = state.deals
    .filter((deal) => !["Won", "Lost"].includes(deal.stage) && deal.probability >= 60)
    .map((deal) =>
      action({
        id: `service-${deal.id}`,
        type: "opportunity",
        category: "Growth",
        title: `Convert ${deal.company} into a bundled service deal`,
        impactScore: score(72, deal.value * (deal.probability / 100), deal.stage === "Negotiation" ? 9 : 0),
        financialImpact: Math.round(deal.value * (deal.probability / 100)),
        whyItMatters: `${deal.company} is in ${deal.stage} at ${deal.probability}% probability. Bundling ${deal.serviceInterest.join(", ")} increases deal size and improves delivery continuity.`,
        suggestedAction: "Reframe the proposal around a 90-day launch system instead of standalone deliverables.",
        href: "/crm",
        cta: "Open deal"
      })
    );

  return [...upsells, ...renewals, ...priceIncreases, ...serviceOpportunities];
}

function action(input: Omit<ExecutiveIntelligenceAction, "rank" | "impactLabel">): Omit<ExecutiveIntelligenceAction, "rank"> {
  return {
    ...input,
    financialImpact: Math.max(0, Math.round(input.financialImpact)),
    impactLabel: input.impactScore >= 92 ? "Critical" : input.impactScore >= 74 ? "High" : "Medium"
  };
}

function score(base: number, financialImpact: number, bonus = 0) {
  const financialScore = Math.min(22, Math.round(financialImpact / 5000));
  return Math.min(100, base + financialScore + bonus);
}

function suggestedService(currentServices: string[]) {
  const candidates = ["SEO", "Lead generation", "Lifecycle email", "Executive reporting", "Conversion landing pages", "Video production"];
  return candidates.find((service) => !currentServices.some((current) => current.toLowerCase().includes(service.toLowerCase()))) ?? "strategy";
}

function daysUntil(date: string, fromDate: string) {
  const target = new Date(`${date}T00:00:00`).getTime();
  const origin = new Date(`${fromDate}T00:00:00`).getTime();
  return Math.ceil((target - origin) / 86_400_000);
}
