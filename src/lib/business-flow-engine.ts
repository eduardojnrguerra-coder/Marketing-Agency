import type { SimulationState } from "./simulation-engine";

export type FlowStage =
  | "Deal"
  | "Onboarding"
  | "Project"
  | "Tasks"
  | "Time"
  | "Profitability"
  | "Approvals"
  | "Reporting"
  | "Health"
  | "Renewal";

export interface BusinessFlowItem {
  id: string;
  stage: FlowStage;
  client: string;
  title: string;
  status: "Healthy" | "Watch" | "Blocked" | "At risk" | "Complete";
  description: string;
  impact: string;
  href: string;
}

export interface UnifiedBusinessFlow {
  items: BusinessFlowItem[];
  blockedCount: number;
  connectedRevenue: number;
  renewalRevenueAtRisk: number;
}

export function createEmptyBusinessFlow(): UnifiedBusinessFlow {
  return {
    items: [],
    blockedCount: 0,
    connectedRevenue: 0,
    renewalRevenueAtRisk: 0
  };
}

export function deriveUnifiedBusinessFlow(state: SimulationState): UnifiedBusinessFlow {
  const items: BusinessFlowItem[] = [];

  for (const deal of state.deals) {
    if (deal.stage === "Won") {
      const client = state.clients.find((item) => item.name === deal.company);
      const project = state.projects.find((item) => item.client === deal.company);
      const generatedTasks = state.tasks.filter((task) => task.client === deal.company);

      items.push({
        id: `flow-deal-${deal.id}`,
        stage: "Deal",
        client: deal.company,
        title: `${deal.company} closed won`,
        status: "Complete",
        description: `${deal.serviceInterest.join(", ")} deal converted at ${deal.value.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })}.`,
        impact: "Sales data is now available for onboarding, project setup, budgets, and billing.",
        href: "/crm"
      });

      items.push({
        id: `flow-onboarding-${deal.id}`,
        stage: "Onboarding",
        client: deal.company,
        title: `Onboarding created for ${deal.company}`,
        status: generatedTasks.some((task) => task.title.toLowerCase().includes("access")) ? "Watch" : "Healthy",
        description: "Kickoff, access collection, stakeholder setup, KPI definition, and billing setup are generated from the closed deal.",
        impact: "Owner can see whether the sales promise is becoming an executable account plan.",
        href: "/onboarding"
      });

      if (project) {
        items.push({
          id: `flow-project-${project.id}`,
          stage: "Project",
          client: project.client,
          title: `${project.name} created`,
          status: project.status === "At risk" ? "At risk" : "Healthy",
          description: `${project.serviceLine} work created with ${project.estimatedHours}h estimated and ${project.budget.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })} budget.`,
          impact: "Delivery, time, approvals, and profitability now roll up to the same client and revenue record.",
          href: "/projects"
        });
      }

      if (generatedTasks.length) {
        items.push({
          id: `flow-tasks-${deal.id}`,
          stage: "Tasks",
          client: deal.company,
          title: `${generatedTasks.length} template tasks generated`,
          status: generatedTasks.some((task) => task.status === "Blocked") ? "Blocked" : "Healthy",
          description: "Tasks are generated from service templates and assigned into delivery queues.",
          impact: "Task effort becomes time, time becomes cost, and cost changes project margin.",
          href: "/team-hub"
        });
      }

      if (client) {
        items.push({
          id: `flow-renewal-${client.id}`,
          stage: "Renewal",
          client: client.name,
          title: `${client.name} renewal clock started`,
          status: client.healthScore < 68 ? "At risk" : "Healthy",
          description: `Health is ${client.healthScore}, margin is ${client.grossMargin}%, renewal date is ${client.renewalDate}.`,
          impact: "Reporting quality, delivery speed, approvals, and profitability now determine renewal confidence.",
          href: "/clients"
        });
      }
    }
  }

  for (const project of state.projects) {
    const client = state.clients.find((item) => item.name === project.client);
    const clientApprovals = state.approvals.filter((approval) => approval.client === project.client && approval.status !== "Approved");
    const overdueApprovals = clientApprovals.filter((approval) => approval.dueDate <= state.simulationDate);

    items.push({
      id: `flow-profitability-${project.id}`,
      stage: "Profitability",
      client: project.client,
      title: `${project.name} profitability feed`,
      status: project.margin < 35 ? "At risk" : "Healthy",
      description: `${project.actualHours}h tracked against ${project.estimatedHours}h estimated; margin is ${project.margin}%.`,
      impact: "Time logged against tasks updates actual cost and changes dashboard profitability.",
      href: "/finance"
    });

    if (clientApprovals.length) {
      items.push({
        id: `flow-approval-${project.id}`,
        stage: "Approvals",
        client: project.client,
        title: `${clientApprovals.length} approval gates affect delivery speed`,
        status: overdueApprovals.length ? "Blocked" : "Watch",
        description: overdueApprovals.length ? `${overdueApprovals.length} approvals are overdue and slowing delivery.` : "Approvals are active and should be watched.",
        impact: "Approval drag increases project blockers, delays reporting, and can reduce client health.",
        href: "/approvals"
      });
    }

    items.push({
      id: `flow-reporting-${project.id}`,
      stage: "Reporting",
      client: project.client,
      title: `${project.client} reporting signal`,
      status: project.status === "At risk" || overdueApprovals.length ? "Watch" : "Healthy",
      description: "Delivery completion, approval state, budget burn, and KPI confidence are feeding report readiness.",
      impact: "A strong report improves client confidence; a weak or delayed report lowers renewal confidence.",
      href: "/reporting"
    });

    if (client) {
      items.push({
        id: `flow-health-${client.id}-${project.id}`,
        stage: "Health",
        client: client.name,
        title: `${client.name} health recalculated`,
        status: client.healthScore < 68 ? "At risk" : client.healthScore < 78 ? "Watch" : "Healthy",
        description: `Health is ${client.healthScore} after delivery, approvals, invoice, and margin signals.`,
        impact: "Client health determines retention priority and renewal strategy.",
        href: "/clients"
      });
    }
  }

  const blockedCount = items.filter((item) => ["Blocked", "At risk"].includes(item.status)).length;

  return {
    items: items.slice(0, 14),
    blockedCount,
    connectedRevenue: state.clients.reduce((total, client) => total + client.mrr, 0),
    renewalRevenueAtRisk: state.clients
      .filter((client) => client.healthScore < 68 || client.healthStatus === "At risk")
      .reduce((total, client) => total + client.mrr * 3, 0)
  };
}
