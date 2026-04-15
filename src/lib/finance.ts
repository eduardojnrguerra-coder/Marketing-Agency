import type { ClientSummary, InvoiceSummary, ProjectSummary, UserSummary } from "./types";

export function calculateGrossMargin(revenue: number, cost: number) {
  if (revenue <= 0) return 0;
  return Math.round(((revenue - cost) / revenue) * 100);
}

export function calculateBudgetBurn(project: ProjectSummary) {
  if (project.budget <= 0) return 0;
  return Math.round((project.actualCost / project.budget) * 100);
}

export function calculateHourBurn(project: ProjectSummary) {
  if (project.estimatedHours <= 0) return 0;
  return Math.round((project.actualHours / project.estimatedHours) * 100);
}

export function calculateProjectedMargin(project: ProjectSummary) {
  const pace = project.actualHours / Math.max(project.estimatedHours, 1);
  const projectedCost = pace > 0.72 ? project.actualCost / Math.max(pace, 0.01) : project.actualCost * 1.2;
  return calculateGrossMargin(project.budget, projectedCost);
}

export function calculateWeightedPipeline(deals: Array<{ value: number; probability: number }>) {
  return deals.reduce((total, deal) => total + deal.value * (deal.probability / 100), 0);
}

export function calculateInvoiceAging(invoices: InvoiceSummary[]) {
  return invoices.reduce<Record<InvoiceSummary["agingBucket"], number>>(
    (summary, invoice) => {
      summary[invoice.agingBucket] += invoice.amount - invoice.collected;
      return summary;
    },
    { Current: 0, "1-30": 0, "31-60": 0, "61-90": 0, "90+": 0 }
  );
}

export function calculateAgencyUtilization(team: UserSummary[]) {
  if (!team.length) return 0;
  return Math.round(team.reduce((total, user) => total + user.utilization, 0) / team.length);
}

export function calculateClientPortfolioMargin(clients: ClientSummary[]) {
  if (!clients.length) return 0;
  return Math.round(clients.reduce((total, client) => total + client.grossMargin, 0) / clients.length);
}

export function getProfitabilitySignal(margin: number) {
  if (margin >= 55) return "Excellent";
  if (margin >= 42) return "Healthy";
  if (margin >= 30) return "Watch";
  return "Critical";
}

export function getUtilizationSignal(utilization: number) {
  if (utilization > 96) return "Overbooked";
  if (utilization >= 78) return "Healthy";
  if (utilization >= 62) return "Available";
  return "Underloaded";
}
