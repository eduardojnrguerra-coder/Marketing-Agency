import { automations, projects, approvals, clients, invoices } from "./demo-data";
import { calculateBudgetBurn, calculateProjectedMargin } from "./finance";

export interface AutomationSimulationResult {
  rule: string;
  fired: boolean;
  reason: string;
  actions: string[];
}

export function simulateOperationalAutomations(): AutomationSimulationResult[] {
  const lowMarginProject = projects.find(
    (project) => calculateProjectedMargin(project) < 30 || calculateBudgetBurn(project) > 75
  );
  const staleApproval = approvals.find((approval) => approval.status === "Client review" && approval.dueDate < "2026-04-15");
  const renewalRisk = clients.find((client) => client.healthStatus === "At risk" && client.renewalDate < "2026-05-15");
  const overdueInvoice = invoices.find((invoice) => invoice.status === "Overdue");

  return automations.map((automation) => {
    if (automation.id === "auto-2") {
      return {
        rule: automation.name,
        fired: Boolean(staleApproval),
        reason: staleApproval ? `${staleApproval.deliverable} is past due with the client.` : "No stale client approvals.",
        actions: automation.actions
      };
    }

    if (automation.id === "auto-3") {
      return {
        rule: automation.name,
        fired: Boolean(lowMarginProject),
        reason: lowMarginProject ? `${lowMarginProject.name} is trending below target margin.` : "All active projects are above margin threshold.",
        actions: automation.actions
      };
    }

    if (automation.id === "auto-1") {
      return {
        rule: automation.name,
        fired: false,
        reason: "No newly won deal in the current simulation window.",
        actions: automation.actions
      };
    }

    return {
      rule: automation.name,
      fired: Boolean(renewalRisk || overdueInvoice),
      reason: renewalRisk
        ? `${renewalRisk.name} has renewal and billing risk.`
        : overdueInvoice
          ? `${overdueInvoice.client} has an overdue invoice.`
          : "Reporting inputs are current.",
      actions: automation.actions
    };
  });
}

