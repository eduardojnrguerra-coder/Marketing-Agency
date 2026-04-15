import {
  activities as baselineActivities,
  approvals as baselineApprovals,
  chartData as baselineChartData,
  clients as baselineClients,
  deals as baselineDeals,
  executiveMetrics as baselineExecutiveMetrics,
  invoices as baselineInvoices,
  projects as baselineProjects,
  risks as baselineRisks,
  tasks as baselineTasks,
  team as baselineTeam
} from "./demo-data";
import {
  calculateAgencyUtilization,
  calculateClientPortfolioMargin,
  calculateGrossMargin,
  calculateInvoiceAging,
  calculateWeightedPipeline
} from "./finance";
import {
  createEmptyBusinessFlow,
  deriveUnifiedBusinessFlow,
  type UnifiedBusinessFlow
} from "./business-flow-engine";
import {
  UnifiedFlowEngine,
  extractCrossModuleData,
  calculateFlowHealth,
  type FlowEvent,
  type CrossModuleData
} from "./unified-flow-engine";
import type {
  ActivityItem,
  ApprovalSummary,
  ClientSummary,
  DealSummary,
  InvoiceSummary,
  ProjectSummary,
  RiskSignal,
  TaskSummary,
  UserSummary
} from "./types";

type ExecutiveMetrics = typeof baselineExecutiveMetrics;
export type SimulationChartData = typeof baselineChartData;

export interface SystemThought {
  id: string;
  message: string;
  severity: "info" | "success" | "warning" | "critical";
  createdAt: string;
}

export interface SimulationState {
  tick: number;
  simulationDate: string;
  clients: ClientSummary[];
  deals: DealSummary[];
  projects: ProjectSummary[];
  team: UserSummary[];
  tasks: TaskSummary[];
  approvals: ApprovalSummary[];
  invoices: InvoiceSummary[];
  activities: ActivityItem[];
  risks: RiskSignal[];
  executiveMetrics: ExecutiveMetrics;
  chartData: SimulationChartData;
  systemThoughts: SystemThought[];
  businessFlow: UnifiedBusinessFlow;
  flowEvents: FlowEvent[];
  crossModuleData: Record<string, CrossModuleData>;
  flowHealthScore: number;
}

const dealStages = ["Qualified", "Discovery", "Proposal sent", "Negotiation", "Won", "Lost"];
const randomActors = ["Ava Martinez", "Daniel Mokoena", "Noah Williams", "Priya Nair", "Lena Ortiz", "Theo Brooks"];

export class AgencySimulationService {
  private timer: ReturnType<typeof setInterval> | null = null;

  start(onTick: () => void, intervalMs = 3600) {
    this.stop();
    this.timer = setInterval(onTick, intervalMs);
  }

  stop() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }
}

export function createInitialSimulationState(): SimulationState {
  const baseState = {
    tick: 0,
    simulationDate: "2026-04-14",
    clients: clone(baselineClients),
    deals: clone(baselineDeals),
    projects: clone(baselineProjects),
    team: clone(baselineTeam),
    tasks: clone(baselineTasks),
    approvals: clone(baselineApprovals),
    invoices: clone(baselineInvoices),
    activities: clone(baselineActivities),
    risks: clone(baselineRisks),
    executiveMetrics: baselineExecutiveMetrics,
    chartData: baselineChartData,
    businessFlow: createEmptyBusinessFlow(),
    systemThoughts: [
      {
        id: "thought-initial",
        message: "Agency OS is watching profitability, approvals, capacity, renewals, and collections.",
        severity: "info",
        createdAt: "now"
      }
    ] as SystemThought[]
  };

  const flowEngine = new UnifiedFlowEngine(baseState as SimulationState);
  const crossModuleDataMap = extractCrossModuleData(baseState as SimulationState);
  const crossModuleData: Record<string, CrossModuleData> = Object.fromEntries(crossModuleDataMap);
  const flowHealth = calculateFlowHealth(baseState as SimulationState, flowEngine);

  return deriveSimulationState({
    ...baseState,
    flowEvents: flowEngine.getEvents(),
    crossModuleData,
    flowHealthScore: flowHealth.overallHealth
  });
}

export function advanceSimulation(previous: SimulationState): SimulationState {
  const nextDate = addDays(previous.simulationDate, 1);
  const flowEngine = new UnifiedFlowEngine(previous);
  
  const state: SimulationState = {
    ...previous,
    tick: previous.tick + 1,
    simulationDate: nextDate,
    clients: clone(previous.clients),
    deals: clone(previous.deals),
    projects: clone(previous.projects),
    team: clone(previous.team),
    tasks: clone(previous.tasks),
    approvals: clone(previous.approvals),
    invoices: clone(previous.invoices),
    activities: clone(previous.activities),
    risks: clone(previous.risks),
    businessFlow: clone(previous.businessFlow),
    systemThoughts: clone(previous.systemThoughts),
    flowEvents: [...previous.flowEvents],
    crossModuleData: previous.crossModuleData,
    flowHealthScore: previous.flowHealthScore
  };

  const events: SystemThought[] = [];
  simulatePipelineMovement(state, events, flowEngine);
  simulateProjectDelivery(state, events, flowEngine);
  simulateTeamLoad(state, events);
  simulateApprovalQueue(state, events, flowEngine);
  simulateFinanceAndRevenue(state, events);
  updateClientHealthAndMargins(state, events, flowEngine);

  const crossModuleDataMap = extractCrossModuleData(state);
  const crossModuleData: Record<string, CrossModuleData> = Object.fromEntries(crossModuleDataMap);
  const flowHealth = calculateFlowHealth(state, flowEngine);
  
  state.flowEvents = flowEngine.getEvents();
  state.crossModuleData = crossModuleData;
  state.flowHealthScore = flowHealth.overallHealth;
  state.activities = [...events.map(toActivity), ...state.activities].slice(0, 12);
  state.systemThoughts = [...events, ...deriveSystemThoughts(state)].slice(0, 7);

  return deriveSimulationState(state);
}

function simulatePipelineMovement(state: SimulationState, events: SystemThought[], flowEngine: UnifiedFlowEngine) {
  const openDeals = state.deals.filter((deal) => !["Won", "Lost"].includes(deal.stage));
  if (!openDeals.length) return;

  const deal = pick(openDeals);
  const index = Math.max(0, dealStages.indexOf(deal.stage));
  const progressChance = deal.probability / 170 + 0.18;
  const roll = Math.random();

  if (roll < progressChance && index < dealStages.indexOf("Won") - 1) {
    deal.stage = dealStages[index + 1];
    deal.probability = clamp(deal.probability + randInt(6, 14), 0, 94);
    deal.proposalStatus = deal.stage === "Proposal sent" || deal.stage === "Negotiation" ? "Sent" : deal.proposalStatus;
    deal.nextStep = `Advance ${deal.serviceInterest[0]} commercial terms with ${deal.company}`;
    events.push(thought(`${deal.company} progressed to ${deal.stage}; weighted pipeline increased.`, "success"));
    return;
  }

  if (roll > 0.92 && deal.probability > 70) {
    deal.stage = "Won";
    deal.probability = 100;
    deal.proposalStatus = "Accepted";
    createClosedDealHandoff(state, deal, events, flowEngine);
    events.push(thought(`${deal.company} closed won and is ready for onboarding handoff.`, "success"));
    return;
  }

  if (roll < 0.08 && deal.probability < 50) {
    deal.stage = "Lost";
    deal.probability = 0;
    deal.proposalStatus = "Declined";
    deal.risk = "Budget and timing did not align.";
    events.push(thought(`${deal.company} moved to lost; forecast was cleaned up.`, "warning"));
  }
}

function createClosedDealHandoff(state: SimulationState, deal: DealSummary, events: SystemThought[], flowEngine: UnifiedFlowEngine) {
  const existingClient = state.clients.some((client) => client.name === deal.company);
  const monthlyFee = Math.round(deal.value / 6);
  const dueDate = addDays(state.simulationDate, 63);

  if (!existingClient) {
    state.clients = [
      {
        id: `client-${deal.id}`,
        name: deal.company,
        industry: "New growth account",
        owner: deal.owner,
        healthScore: 84,
        healthStatus: "Healthy",
        mrr: monthlyFee,
        grossMargin: 46,
        renewalDate: addDays(state.simulationDate, 180),
        services: deal.serviceInterest,
        openApprovals: 0,
        overdueInvoices: 0,
        logoTone: "bg-emerald-600"
      },
      ...state.clients
    ];
  }

  const project: ProjectSummary = {
    id: `project-${deal.id}`,
    name: `${deal.company} 90-day launch system`,
    client: deal.company,
    type: "Campaign",
    status: "Planning",
    margin: 46,
    budget: deal.value,
    actualCost: 0,
    estimatedHours: Math.round(deal.value / 180),
    actualHours: 0,
    dueDate,
    owner: "Ava Martinez",
    blockers: 0,
    serviceLine: deal.serviceInterest[0] ?? "Strategy"
  };

  if (!state.projects.some((item) => item.id === project.id)) {
    state.projects = [project, ...state.projects].slice(0, 10);
    flowEngine.emit("PROJECT_CREATED", "onboarding", {
      id: project.id,
      client: project.client,
      serviceLine: project.serviceLine,
      owner: project.owner,
      budget: project.budget
    });
  }

  const templateTasks: TaskSummary[] = [
    {
      id: `task-${deal.id}-kickoff`,
      title: `Kickoff and success metrics for ${deal.company}`,
      client: deal.company,
      project: project.name,
      status: "Ready",
      priority: "High",
      assignee: deal.owner,
      dueDate: addDays(state.simulationDate, 3),
      estimatedHours: 3,
      actualHours: 0,
      billable: true
    },
    {
      id: `task-${deal.id}-access`,
      title: `Collect access and brand assets for ${deal.company}`,
      client: deal.company,
      project: project.name,
      status: "Ready",
      priority: "High",
      assignee: "Daniel Mokoena",
      dueDate: addDays(state.simulationDate, 5),
      estimatedHours: 4,
      actualHours: 0,
      billable: false
    },
    {
      id: `task-${deal.id}-plan`,
      title: `Build ${project.serviceLine} delivery plan`,
      client: deal.company,
      project: project.name,
      status: "Backlog",
      priority: "Medium",
      assignee: "Ava Martinez",
      dueDate: addDays(state.simulationDate, 8),
      estimatedHours: 8,
      actualHours: 0,
      billable: true
    }
  ];

  state.tasks = [...templateTasks, ...state.tasks.filter((task) => !task.id.startsWith(`task-${deal.id}-`))].slice(0, 18);
  events.push(thought(`${deal.company} generated onboarding, project, template tasks, billing context, and renewal clock.`, "success"));
  
  flowEngine.emit("DEAL_CLOSED", "crm", {
    dealId: deal.id,
    company: deal.company,
    owner: deal.owner,
    serviceInterest: deal.serviceInterest,
    value: deal.value
  });
  
  flowEngine.emit("ONBOARDING_STARTED", "onboarding", {
    clientName: deal.company,
    owner: deal.owner,
    services: deal.serviceInterest,
    dealValue: deal.value
  });
  
  flowEngine.emit("TASKS_GENERATED", "projects", {
    projectId: project.id,
    clientName: project.client,
    serviceLine: project.serviceLine,
    taskCount: templateTasks.length
  });
}

function simulateProjectDelivery(state: SimulationState, events: SystemThought[], flowEngine: UnifiedFlowEngine) {
  const project = pick(state.projects);
  const extraHours = randFloat(2, 13);
  const approvalDrag = state.approvals.filter(
    (approval) => approval.client === project.client && approval.status !== "Approved" && approval.dueDate <= state.simulationDate
  ).length;
  const effectiveHours = Math.max(0.5, extraHours - approvalDrag * 1.4);
  const blendedCost = randFloat(82, 142);

  project.actualHours = round(project.actualHours + effectiveHours);
  project.actualCost = Math.round(project.actualCost + effectiveHours * blendedCost);
  project.margin = calculateGrossMargin(project.budget, project.actualCost);

  const hourBurn = project.actualHours / Math.max(project.estimatedHours, 1);
  const budgetBurn = project.actualCost / Math.max(project.budget, 1);
  const projectTasks = state.tasks.filter((task) => task.project === project.name && task.status !== "Done");

  if (projectTasks.length) {
    const task = pick(projectTasks);
    task.actualHours = round(task.actualHours + Math.min(effectiveHours, task.estimatedHours / 2));
    task.status = task.actualHours >= task.estimatedHours ? "Review" : "In progress";
    
    flowEngine.emit("TIME_LOGGED", "time", {
      taskId: task.id,
      projectId: project.id,
      clientName: project.client,
      hours: effectiveHours,
      costRate: blendedCost
    });
  }

  if (approvalDrag) {
    project.blockers = Math.min(project.blockers + approvalDrag, 8);
    project.status = "At risk";
    events.push(thought(`${project.name} slowed down because ${approvalDrag} approval gate${approvalDrag > 1 ? "s are" : " is"} overdue.`, "warning"));
    
    flowEngine.emit("APPROVAL_GATE", "approvals", {
      approvalStatus: "overdue",
      clientName: project.client,
      projectId: project.id,
      dragFactor: approvalDrag
    });
  }

  if (budgetBurn > 0.86 || project.margin < 30) {
    project.status = "At risk";
    project.blockers = Math.min(project.blockers + randInt(0, 1), 8);
    events.push(thought(`${project.name} is over budget pace at ${Math.round(budgetBurn * 100)}% burn and ${project.margin}% margin.`, "critical"));
  } else if (hourBurn > 0.68 && project.status !== "At risk") {
    project.status = "Active";
    events.push(thought(`${project.name} absorbed ${round(effectiveHours)}h of delivery time; margin recalculated to ${project.margin}%.`, "info"));
  }

  if (Math.random() > 0.78) {
    const task: TaskSummary = {
      id: `sim-task-${state.tick}-${state.tasks.length}`,
      title: `Resolve ${project.serviceLine} delivery blocker`,
      client: project.client,
      project: project.name,
      status: "Blocked",
      priority: project.status === "At risk" ? "Urgent" : "High",
      assignee: project.owner,
      dueDate: addDays(state.simulationDate, -1),
      estimatedHours: randInt(2, 7),
      actualHours: 0,
      billable: false
    };
    state.tasks = [task, ...state.tasks].slice(0, 16);
    events.push(thought(`Overdue task created: ${task.title} for ${project.client}.`, "warning"));
  }

  if (project.actualHours > 0 && project.actualHours % 50 < effectiveHours) {
    flowEngine.emit("DELIVERY_MILESTONE", "projects", {
      projectId: project.id,
      client: project.client,
      completionPercent: Math.round(hourBurn * 100),
      margin: project.margin,
      blockers: project.blockers
    });
  }
}

function simulateTeamLoad(state: SimulationState, events: SystemThought[]) {
  const member = pick(state.team);
  member.utilization = clamp(member.utilization + randInt(-4, 9), 48, 118);

  if (member.utilization >= 100) {
    events.push(thought(`${member.name} is overloaded at ${member.utilization}% utilization.`, "critical"));
  } else if (member.utilization <= 62) {
    events.push(thought(`${member.name} has available capacity at ${member.utilization}% utilization.`, "info"));
  }
}

function simulateApprovalQueue(state: SimulationState, events: SystemThought[], flowEngine: UnifiedFlowEngine) {
  const activeApprovals = state.approvals.filter((approval) => approval.status !== "Approved");
  if (!activeApprovals.length) return;

  const approval = pick(activeApprovals);
  approval.comments += randInt(0, 4);

  if (approval.dueDate <= state.simulationDate || Math.random() > 0.72) {
    approval.status = Math.random() > 0.5 ? "Changes requested" : "Client review";
    approval.dueDate = addDays(state.simulationDate, randInt(-1, 2));
    events.push(thought(`${approval.deliverable} is delayed in ${approval.currentStep}; approval risk increased.`, "warning"));
    
    flowEngine.emit("APPROVAL_GATE", "approvals", {
      approvalStatus: approval.status,
      clientName: approval.client,
      projectId: `project-${approval.client}`,
      dragFactor: 1
    });
  } else if (Math.random() > 0.82) {
    approval.status = "Approved";
    events.push(thought(`${approval.deliverable} was approved and cleared for production.`, "success"));
    
    flowEngine.emit("APPROVAL_GATE", "approvals", {
      approvalStatus: "approved",
      clientName: approval.client,
      projectId: `project-${approval.client}`,
      dragFactor: 0
    });
  }
}

function simulateFinanceAndRevenue(state: SimulationState, events: SystemThought[]) {
  const invoice = pick(state.invoices);
  if (invoice.status !== "Paid" && Math.random() > 0.62) {
    const payment = Math.min(invoice.amount - invoice.collected, randInt(2500, 14000));
    invoice.collected += payment;
    invoice.status = invoice.collected >= invoice.amount ? "Paid" : "Partially paid";
    events.push(thought(`${invoice.client} paid ${formatMoney(payment)}; collections updated.`, "success"));
  }

  if (Math.random() > 0.7) {
    const client = pick(state.clients);
    const delta = randInt(-900, 1800);
    client.mrr = Math.max(0, client.mrr + delta);
    events.push(thought(`${client.name} retainer forecast adjusted by ${formatMoney(delta)} for the simulated day.`, delta >= 0 ? "success" : "warning"));
  }
}

function updateClientHealthAndMargins(state: SimulationState, events: SystemThought[], flowEngine: UnifiedFlowEngine) {
  state.clients = state.clients.map((client) => {
    const clientProjects = state.projects.filter((project) => project.client === client.name);
    const openApprovals = state.approvals.filter((approval) => approval.client === client.name && approval.status !== "Approved").length;
    const overdueInvoices = state.invoices.filter((invoice) => invoice.client === client.name && invoice.status === "Overdue").length;
    const margin = clientProjects.length
      ? Math.round(clientProjects.reduce((total, project) => total + project.margin, 0) / clientProjects.length)
      : client.grossMargin;
    const atRiskProjects = clientProjects.filter((project) => project.status === "At risk").length;
    const reportPenalty = atRiskProjects || openApprovals > 3 ? 6 : -3;
    const score = clamp(92 - openApprovals * 4 - overdueInvoices * 9 - atRiskProjects * 11 - reportPenalty + Math.round((margin - 40) / 2), 18, 98);
    const healthStatus = getHealthStatus(score);
    const previousScore = client.healthScore;

    if (healthStatus === "At risk" && client.healthStatus !== "At risk") {
      events.push(thought(`${client.name} is at churn risk; health fell to ${score}.`, "critical"));
      
      flowEngine.emit("CLIENT_HEALTH_CHANGED", "clients", {
        clientName: client.name,
        healthScore: score,
        previousScore,
        healthStatus,
        margin,
        openApprovals,
        overdueInvoices,
        renewalDate: client.renewalDate
      });
    }

    if (previousScore !== score && Math.abs(score - previousScore) > 5) {
      flowEngine.emit("CLIENT_HEALTH_CHANGED", "clients", {
        clientName: client.name,
        healthScore: score,
        previousScore,
        healthStatus,
        margin,
        openApprovals,
        overdueInvoices
      });
    }

    return {
      ...client,
      openApprovals,
      overdueInvoices,
      grossMargin: margin,
      healthScore: score,
      healthStatus
    };
  });
}

function deriveSimulationState(state: SimulationState): SimulationState {
  const executiveMetrics: ExecutiveMetrics = {
    mrr: state.clients.reduce((total, client) => total + client.mrr, 0),
    pipelineValue: state.deals.filter((deal) => !["Won", "Lost"].includes(deal.stage)).reduce((total, deal) => total + deal.value, 0),
    weightedPipeline: calculateWeightedPipeline(state.deals.filter((deal) => !["Won", "Lost"].includes(deal.stage))),
    dealsWonThisMonth: baselineExecutiveMetrics.dealsWonThisMonth + state.deals.filter((deal) => deal.stage === "Won").length,
    projectedRevenue: Math.round(state.clients.reduce((total, client) => total + client.mrr, 0) + calculateWeightedPipeline(state.deals) / 3),
    billed: state.invoices.reduce((total, invoice) => total + invoice.amount, 0),
    collected: state.invoices.reduce((total, invoice) => total + invoice.collected, 0),
    averageClientMargin: calculateClientPortfolioMargin(state.clients),
    utilization: calculateAgencyUtilization(state.team),
    openApprovals: state.approvals.filter((approval) => approval.status !== "Approved").length,
    overdueInvoices: state.invoices.filter((invoice) => invoice.status === "Overdue").length,
    churnRiskClients: state.clients.filter((client) => ["At risk", "Critical"].includes(client.healthStatus)).length
  };

  return {
    ...state,
    executiveMetrics,
    risks: deriveRisks(state),
    chartData: deriveChartData(state, executiveMetrics),
    businessFlow: deriveUnifiedBusinessFlow(state)
  };
}

function deriveChartData(state: SimulationState, executiveMetrics: ExecutiveMetrics): SimulationChartData {
  const groupedPipeline = dealStages
    .filter((stage) => !["Won", "Lost"].includes(stage))
    .map((stage) => ({
      stage,
      value: state.deals.filter((deal) => deal.stage === stage).reduce((total, deal) => total + deal.value, 0)
    }))
    .filter((item) => item.value > 0);

  const serviceRevenue = Array.from(new Set(state.projects.map((project) => project.serviceLine))).map((service) => {
    const serviceProjects = state.projects.filter((project) => project.serviceLine === service);
    return {
      service,
      revenue: serviceProjects.reduce((total, project) => total + project.budget, 0),
      margin: Math.round(serviceProjects.reduce((total, project) => total + project.margin, 0) / serviceProjects.length)
    };
  });

  return {
    mrrTrend: [
      ...baselineChartData.mrrTrend.slice(-5),
      { month: `D${state.tick}`, mrr: executiveMetrics.mrr }
    ],
    revenueForecast: [
      { month: "Today", committed: executiveMetrics.mrr, projected: executiveMetrics.projectedRevenue },
      { month: "+30", committed: Math.round(executiveMetrics.mrr * 1.03), projected: Math.round(executiveMetrics.projectedRevenue * 1.08) },
      { month: "+60", committed: Math.round(executiveMetrics.mrr * 1.06), projected: Math.round(executiveMetrics.projectedRevenue * 1.13) },
      { month: "+90", committed: Math.round(executiveMetrics.mrr * 1.04), projected: Math.round(executiveMetrics.projectedRevenue * 1.18) }
    ],
    pipelineFunnel: groupedPipeline.length ? groupedPipeline : baselineChartData.pipelineFunnel,
    serviceRevenue,
    invoiceAging: Object.entries(calculateInvoiceAging(state.invoices)).map(([bucket, value]) => ({ bucket, value })),
    profitability: state.clients.map((client) => ({
      client: client.name,
      margin: client.grossMargin,
      mrr: client.mrr,
      health: client.healthScore
    }))
  };
}

function deriveRisks(state: SimulationState): RiskSignal[] {
  const projectRisks = state.projects
    .filter((project) => project.status === "At risk" || project.margin < 32 || project.actualCost / project.budget > 0.86)
    .map<RiskSignal>((project) => ({
      id: `risk-project-${project.id}`,
      title: `${project.name} margin risk`,
      detail: `${project.client} is at ${project.margin}% margin with ${Math.round((project.actualCost / project.budget) * 100)}% budget burn.`,
      owner: project.owner,
      severity: project.margin < 28 ? "Critical" : "High",
      module: "projects",
      recommendedAction: "Review scope, freeze nonessential revisions, and prepare a change order before the next production sprint."
    }));

  const clientRisks = state.clients
    .filter((client) => client.healthScore < 68)
    .map<RiskSignal>((client) => ({
      id: `risk-client-${client.id}`,
      title: `${client.name} churn risk`,
      detail: `Health is ${client.healthScore}, margin is ${client.grossMargin}%, with ${client.openApprovals} approvals open and ${client.overdueInvoices} overdue invoices.`,
      owner: client.owner,
      severity: client.healthScore < 52 ? "Critical" : "High",
      module: "clients",
      recommendedAction: "Create an account save plan, consolidate approvals, and schedule an executive check-in."
    }));

  const capacityRisks = state.team
    .filter((member) => member.utilization > 96)
    .map<RiskSignal>((member) => ({
      id: `risk-team-${member.id}`,
      title: `${member.name} overloaded`,
      detail: `${member.title} is at ${member.utilization}% utilization against a ${member.billableTarget}h billable target.`,
      owner: "Noah Williams",
      severity: member.utilization > 108 ? "Critical" : "High",
      module: "resources",
      recommendedAction: "Reassign review work to available capacity or contractor bench before deadlines slip."
    }));

  const approvalRisks = state.approvals
    .filter((approval) => approval.status !== "Approved" && approval.dueDate <= state.simulationDate)
    .map<RiskSignal>((approval) => ({
      id: `risk-approval-${approval.id}`,
      title: `${approval.deliverable} approval delayed`,
      detail: `${approval.client} is blocked at ${approval.currentStep} with ${approval.comments} comments on version ${approval.version}.`,
      owner: approval.approver,
      severity: "Medium",
      module: "approvals",
      recommendedAction: "Send a focused approval reminder and propose one consolidated decision window."
    }));

  return [...projectRisks, ...clientRisks, ...capacityRisks, ...approvalRisks].slice(0, 8);
}

function deriveSystemThoughts(state: SimulationState): SystemThought[] {
  const thoughts: SystemThought[] = [];
  const overBudget = state.projects.find((project) => project.actualCost / project.budget > 0.9);
  const churnRisk = state.clients.find((client) => client.healthScore < 65);
  const overloaded = state.team.find((member) => member.utilization > 100);
  const approvalDelay = state.approvals.find((approval) => approval.status !== "Approved" && approval.dueDate <= state.simulationDate);

  if (overBudget) {
    thoughts.push(thought(`${overBudget.name} is over budget pace; projected margin needs intervention.`, "critical"));
  }
  if (churnRisk) {
    thoughts.push(thought(`${churnRisk.name} is at churn risk because health and margin are both under pressure.`, "critical"));
  }
  if (overloaded) {
    thoughts.push(thought(`${overloaded.name} is overloaded; resource planning should shift work today.`, "warning"));
  }
  if (approvalDelay) {
    thoughts.push(thought(`${approvalDelay.deliverable} is delaying delivery and client communication should tighten.`, "warning"));
  }

  return thoughts;
}

function toActivity(event: SystemThought): ActivityItem {
  const actor = pick(randomActors);
  return {
    id: `activity-${event.id}`,
    actor,
    action: "observed",
    subject: event.message,
    module: event.message.includes("paid") || event.message.includes("retainer") ? "finance" : event.message.includes("approval") ? "approvals" : event.message.includes("utilization") ? "resources" : "command-center",
    timestamp: "just now",
    severity: event.severity === "critical" ? "critical" : event.severity === "warning" ? "warning" : event.severity === "success" ? "success" : "info"
  };
}

function thought(message: string, severity: SystemThought["severity"]): SystemThought {
  return {
    id: `thought-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    message,
    severity,
    createdAt: "just now"
  };
}

function getHealthStatus(score: number): ClientSummary["healthStatus"] {
  if (score >= 90) return "Excellent";
  if (score >= 78) return "Healthy";
  if (score >= 66) return "Watch";
  if (score >= 42) return "At risk";
  return "Critical";
}

function addDays(date: string, days: number) {
  const next = new Date(`${date}T00:00:00`);
  next.setDate(next.getDate() + days);
  return next.toISOString().slice(0, 10);
}

function pick<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function randInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randFloat(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

function round(value: number) {
  return Math.round(value * 10) / 10;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function formatMoney(value: number) {
  const sign = value < 0 ? "-" : "";
  return `${sign}$${Math.abs(value).toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
}
