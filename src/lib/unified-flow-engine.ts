import type { SimulationState } from "./simulation-engine";

export type FlowEventType =
  | "DEAL_CLOSED"
  | "ONBOARDING_STARTED"
  | "PROJECT_CREATED"
  | "TASKS_GENERATED"
  | "TIME_LOGGED"
  | "PROFITABILITY_UPDATED"
  | "APPROVAL_GATE"
  | "DELIVERY_MILESTONE"
  | "REPORT_GENERATED"
  | "CLIENT_HEALTH_CHANGED"
  | "RENEWAL_TRIGGERED";

export interface FlowEvent {
  id: string;
  type: FlowEventType;
  timestamp: string;
  sourceModule: string;
  targetModules: string[];
  payload: Record<string, unknown>;
  status: "pending" | "processing" | "completed" | "failed";
  cascadeResult?: string[];
}

export interface FlowConnection {
  from: {
    module: string;
    event: FlowEventType;
  };
  to: {
    module: string;
    action: string;
    dataMapping: Record<string, string>;
  };
  conditions?: Record<string, unknown>;
  enabled: boolean;
}

export interface ModuleState {
  id: string;
  name: string;
  isActive: boolean;
  inputEvents: FlowEventType[];
  outputEvents: FlowEventType[];
  connectedModules: string[];
  health: "healthy" | "warning" | "blocked";
  lastSync: string;
}

export class UnifiedFlowEngine {
  private events: FlowEvent[] = [];
  private connections: FlowConnection[] = [];
  private moduleStates: Map<string, ModuleState> = new Map();
  private state: SimulationState;

  constructor(initialState: SimulationState) {
    this.state = initialState;
    this.initializeConnections();
    this.initializeModuleStates();
  }

  private initializeConnections() {
    this.connections = [
      {
        from: { module: "crm", event: "DEAL_CLOSED" },
        to: {
          module: "onboarding",
          action: "createOnboarding",
          dataMapping: {
            clientName: "company",
            owner: "owner",
            services: "serviceInterest",
            dealValue: "value"
          }
        },
        enabled: true
      },
      {
        from: { module: "onboarding", event: "ONBOARDING_STARTED" },
        to: {
          module: "projects",
          action: "createProject",
          dataMapping: {
            clientName: "clientName",
            owner: "owner",
            serviceLine: "primaryService"
          }
        },
        enabled: true
      },
      {
        from: { module: "projects", event: "PROJECT_CREATED" },
        to: {
          module: "team-hub",
          action: "generateTasksFromTemplates",
          dataMapping: {
            projectId: "id",
            clientName: "client",
            serviceLine: "serviceLine"
          }
        },
        enabled: true
      },
      {
        from: { module: "team-hub", event: "TASKS_GENERATED" },
        to: {
          module: "time",
          action: "enableTimeTracking",
          dataMapping: {
            tasks: "tasks",
            projectId: "projectId"
          }
        },
        enabled: true
      },
      {
        from: { module: "time", event: "TIME_LOGGED" },
        to: {
          module: "finance",
          action: "updateProfitability",
          dataMapping: {
            actualHours: "hours",
            blendedCost: "costRate",
            projectId: "projectId"
          }
        },
        enabled: true
      },
      {
        from: { module: "finance", event: "PROFITABILITY_UPDATED" },
        to: {
          module: "command-center",
          action: "recalculateDashboard",
          dataMapping: {
            margin: "margin",
            mrr: "mrr"
          }
        },
        enabled: true
      },
      {
        from: { module: "projects", event: "DELIVERY_MILESTONE" },
        to: {
          module: "approvals",
          action: "checkApprovalGates",
          dataMapping: {
            projectId: "id",
            clientName: "client"
          }
        },
        conditions: { hasDeliverables: true },
        enabled: true
      },
      {
        from: { module: "approvals", event: "APPROVAL_GATE" },
        to: {
          module: "projects",
          action: "updateDeliverySpeed",
          dataMapping: {
            approvalStatus: "status",
            clientName: "client",
            dragFactor: "dragFactor"
          }
        },
        enabled: true
      },
      {
        from: { module: "projects", event: "DELIVERY_MILESTONE" },
        to: {
          module: "reporting",
          action: "generateReportSignal",
          dataMapping: {
            projectId: "id",
            clientName: "client",
            completion: "completionPercent"
          }
        },
        enabled: true
      },
      {
        from: { module: "reporting", event: "REPORT_GENERATED" },
        to: {
          module: "clients",
          action: "updateClientHealth",
          dataMapping: {
            clientName: "client",
            reportQuality: "quality",
            deliveryScore: "deliveryScore"
          }
        },
        enabled: true
      },
      {
        from: { module: "clients", event: "CLIENT_HEALTH_CHANGED" },
        to: {
          module: "crm",
          action: "checkRenewalTriggers",
          dataMapping: {
            clientName: "name",
            healthScore: "healthScore",
            renewalDate: "renewalDate"
          }
        },
        conditions: { healthBelowThreshold: 70 },
        enabled: true
      },
      {
        from: { module: "crm", event: "RENEWAL_TRIGGERED" },
        to: {
          module: "clients",
          action: "flagForRenewal",
          dataMapping: {
            clientName: "name",
            renewalValue: "mrr",
            daysUntilRenewal: "daysUntil"
          }
        },
        enabled: true
      }
    ];
  }

  private initializeModuleStates() {
    const modules: Array<{
      id: string;
      name: string;
      inputEvents: FlowEventType[];
      outputEvents: FlowEventType[];
    }> = [
      { id: "crm", name: "CRM & Pipeline", inputEvents: ["RENEWAL_TRIGGERED"], outputEvents: ["DEAL_CLOSED"] },
      { id: "onboarding", name: "Client Onboarding", inputEvents: ["DEAL_CLOSED"], outputEvents: ["ONBOARDING_STARTED"] },
      { id: "projects", name: "Project Delivery", inputEvents: ["ONBOARDING_STARTED", "APPROVAL_GATE"], outputEvents: ["PROJECT_CREATED", "DELIVERY_MILESTONE"] },
      { id: "team-hub", name: "Team & Tasks", inputEvents: ["PROJECT_CREATED"], outputEvents: ["TASKS_GENERATED"] },
      { id: "time", name: "Time Tracking", inputEvents: ["TASKS_GENERATED"], outputEvents: ["TIME_LOGGED"] },
      { id: "finance", name: "Finance & Profitability", inputEvents: ["TIME_LOGGED"], outputEvents: ["PROFITABILITY_UPDATED"] },
      { id: "approvals", name: "Approvals", inputEvents: ["DELIVERY_MILESTONE"], outputEvents: ["APPROVAL_GATE"] },
      { id: "reporting", name: "Reporting", inputEvents: ["DELIVERY_MILESTONE"], outputEvents: ["REPORT_GENERATED"] },
      { id: "clients", name: "Client Management", inputEvents: ["REPORT_GENERATED", "RENEWAL_TRIGGERED"], outputEvents: ["CLIENT_HEALTH_CHANGED"] },
      { id: "command-center", name: "Command Center", inputEvents: ["PROFITABILITY_UPDATED"], outputEvents: [] }
    ];

    modules.forEach((mod) => {
      this.moduleStates.set(mod.id, {
        id: mod.id,
        name: mod.name,
        isActive: true,
        inputEvents: mod.inputEvents,
        outputEvents: mod.outputEvents,
        connectedModules: modules.filter((m) => m.inputEvents.some((e) => this.connections.some((c) => c.from.event === e && c.to.module === m.id))).map((m) => m.id),
        health: "healthy",
        lastSync: new Date().toISOString()
      });
    });
  }

  emit(type: FlowEventType, sourceModule: string, payload: Record<string, unknown>): FlowEvent {
    const relevantConnections = this.connections.filter(
      (conn) => conn.from.module === sourceModule && conn.from.event === type && conn.enabled
    );

    const event: FlowEvent = {
      id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      type,
      timestamp: new Date().toISOString(),
      sourceModule,
      targetModules: relevantConnections.map((c) => c.to.module),
      payload,
      status: "processing",
      cascadeResult: []
    };

    this.events.push(event);

    const cascadeResults: string[] = [];
    for (const connection of relevantConnections) {
      if (this.checkConditions(connection.conditions, payload)) {
        cascadeResults.push(`${connection.from.module} → ${connection.to.module}: ${connection.to.action}`);
      }
    }

    event.cascadeResult = cascadeResults;
    event.status = "completed";

    return event;
  }

  private checkConditions(conditions: Record<string, unknown> | undefined, payload: Record<string, unknown>): boolean {
    if (!conditions) return true;

    for (const [key, value] of Object.entries(conditions)) {
      if (key === "healthBelowThreshold" && typeof value === "number") {
        const healthScore = payload["healthScore"] as number;
        if (healthScore !== undefined && healthScore >= value) return false;
      }
      if (key === "hasDeliverables" && value === true) {
        const deliverables = payload["deliverables"] as unknown[];
        if (!deliverables || deliverables.length === 0) return false;
      }
    }

    return true;
  }

  processStateUpdate(state: SimulationState): SimulationState {
    this.state = state;

    this.emit("PROFITABILITY_UPDATED", "finance", {
      margin: state.executiveMetrics.averageClientMargin,
      mrr: state.executiveMetrics.mrr,
      utilization: state.executiveMetrics.utilization
    });

    return this.state;
  }

  getEvents(): FlowEvent[] {
    return this.events;
  }

  getConnections(): FlowConnection[] {
    return this.connections;
  }

  getModuleStates(): ModuleState[] {
    return Array.from(this.moduleStates.values());
  }

  getModuleHealth(moduleId: string): ModuleState | undefined {
    return this.moduleStates.get(moduleId);
  }

  getFlowVisualization() {
    return {
      nodes: Array.from(this.moduleStates.values()).map((mod) => ({
        id: mod.id,
        name: mod.name,
        health: mod.health,
        isActive: mod.isActive
      })),
      links: this.connections
        .filter((c) => c.enabled)
        .map((c) => ({
          source: c.from.module,
          target: c.to.module,
          label: `${c.from.event} → ${c.to.action}`
        }))
    };
  }
}

export interface CrossModuleData {
  dealId: string;
  clientId: string;
  projectId: string;
  onboardingId: string;
  connectedRevenue: number;
  healthScore: number;
  margin: number;
  renewalDate: string;
  daysUntilRenewal: number;
  lastActivity: string;
}

export function extractCrossModuleData(state: SimulationState): Map<string, CrossModuleData> {
  const dataMap = new Map<string, CrossModuleData>();

  for (const client of state.clients) {
    const clientProjects = state.projects.filter((p) => p.client === client.name);
    const clientDeals = state.deals.filter((d) => d.company === client.name);
    const wonDeal = clientDeals.find((d) => d.stage === "Won");
    const activeProject = clientProjects.find((p) => p.status === "Active" || p.status === "At risk");

    const daysUntil = Math.ceil(
      (new Date(client.renewalDate).getTime() - new Date(state.simulationDate).getTime()) / 86_400_000
    );

    dataMap.set(client.id, {
      dealId: wonDeal?.id ?? "",
      clientId: client.id,
      projectId: activeProject?.id ?? "",
      onboardingId: wonDeal ? `onb-${wonDeal.id}` : "",
      connectedRevenue: client.mrr,
      healthScore: client.healthScore,
      margin: client.grossMargin,
      renewalDate: client.renewalDate,
      daysUntilRenewal: Math.max(0, daysUntil),
      lastActivity: state.activities.find((a) => a.subject.toLowerCase().includes(client.name.toLowerCase()))?.timestamp ?? "Unknown"
    });
  }

  return dataMap;
}

export interface FlowHealthMetrics {
  overallHealth: number;
  connectedRevenue: number;
  renewalRiskRevenue: number;
  blockedConnections: number;
  activeConnections: number;
  moduleHealthScores: Record<string, number>;
}

export function calculateFlowHealth(state: SimulationState, engine: UnifiedFlowEngine): FlowHealthMetrics {
  const connections = engine.getConnections();
  const activeConnections = connections.filter((c) => c.enabled).length;
  const moduleStates = engine.getModuleStates();
  const blockedConnections = moduleStates.filter((m) => m.health === "blocked").length;

  const totalHealth = moduleStates.reduce((sum, m) => {
    return sum + (m.health === "healthy" ? 100 : m.health === "warning" ? 60 : 20);
  }, 0);
  const overallHealth = moduleStates.length > 0 ? Math.round(totalHealth / moduleStates.length) : 100;

  const connectedRevenue = state.clients.reduce((sum, c) => sum + c.mrr, 0);
  const renewalRiskRevenue = state.clients
    .filter((c) => c.healthScore < 68 || c.healthStatus === "At risk")
    .reduce((sum, c) => sum + c.mrr, 0);

  const moduleHealthScores: Record<string, number> = {};
  moduleStates.forEach((m) => {
    moduleHealthScores[m.id] = m.health === "healthy" ? 100 : m.health === "warning" ? 60 : 20;
  });

  return {
    overallHealth,
    connectedRevenue,
    renewalRiskRevenue,
    blockedConnections,
    activeConnections,
    moduleHealthScores
  };
}
