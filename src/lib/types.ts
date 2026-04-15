export type RoleKey =
  | "owner"
  | "ops_manager"
  | "sales_manager"
  | "account_manager"
  | "project_manager"
  | "creative"
  | "finance"
  | "client"
  | "contractor";

export type ModuleKey =
  | "command-center"
  | "team-hub"
  | "crm"
  | "onboarding"
  | "clients"
  | "projects"
  | "intake"
  | "approvals"
  | "content"
  | "resources"
  | "time"
  | "finance"
  | "reporting"
  | "client-portal"
  | "automations"
  | "knowledge"
  | "settings";

export type HealthStatus = "Excellent" | "Healthy" | "Watch" | "At risk" | "Critical";
export type ApprovalStatus = "Draft" | "Internal review" | "Client review" | "Changes requested" | "Approved" | "Rejected";
export type TaskStatus = "Backlog" | "Ready" | "In progress" | "Blocked" | "Review" | "Done";
export type Priority = "Low" | "Medium" | "High" | "Urgent";

export interface UserSummary {
  id: string;
  name: string;
  email: string;
  role: RoleKey;
  title: string;
  avatarUrl: string;
  utilization: number;
  billableTarget: number;
  costRate: number;
}

export interface ClientSummary {
  id: string;
  name: string;
  industry: string;
  owner: string;
  healthScore: number;
  healthStatus: HealthStatus;
  mrr: number;
  grossMargin: number;
  renewalDate: string;
  services: string[];
  openApprovals: number;
  overdueInvoices: number;
  logoTone: string;
}

export interface DealSummary {
  id: string;
  company: string;
  stage: string;
  value: number;
  probability: number;
  expectedCloseDate: string;
  owner: string;
  source: string;
  serviceInterest: string[];
  proposalStatus: "Not started" | "Draft" | "Sent" | "Accepted" | "Declined";
  score: number;
  nextStep: string;
  risk?: string;
}

export interface ProjectSummary {
  id: string;
  name: string;
  client: string;
  type: "Retainer" | "Project" | "Campaign";
  status: "Planning" | "Active" | "At risk" | "Paused" | "Complete";
  margin: number;
  budget: number;
  actualCost: number;
  estimatedHours: number;
  actualHours: number;
  dueDate: string;
  owner: string;
  blockers: number;
  serviceLine: string;
}

export interface CampaignSummary {
  id: string;
  name: string;
  client: string;
  objective: string;
  channels: string[];
  budget: number;
  spend: number;
  roi: number;
  kpiProgress: number;
  launchDate: string;
}

export interface ApprovalSummary {
  id: string;
  deliverable: string;
  client: string;
  version: number;
  status: ApprovalStatus;
  currentStep: string;
  dueDate: string;
  approver: string;
  comments: number;
  isClientVisible: boolean;
}

export interface TaskSummary {
  id: string;
  title: string;
  client: string;
  project: string;
  status: TaskStatus;
  priority: Priority;
  assignee: string;
  dueDate: string;
  estimatedHours: number;
  actualHours: number;
  billable: boolean;
}

export interface InvoiceSummary {
  id: string;
  client: string;
  number: string;
  amount: number;
  collected: number;
  status: "Draft" | "Sent" | "Paid" | "Overdue" | "Partially paid";
  dueDate: string;
  agingBucket: "Current" | "1-30" | "31-60" | "61-90" | "90+";
}

export interface ActivityItem {
  id: string;
  actor: string;
  action: string;
  subject: string;
  module: ModuleKey;
  timestamp: string;
  severity?: "info" | "success" | "warning" | "critical";
}

export interface RiskSignal {
  id: string;
  title: string;
  detail: string;
  owner: string;
  severity: "Low" | "Medium" | "High" | "Critical";
  module: ModuleKey;
  recommendedAction: string;
}

export interface ReportSummary {
  id: string;
  name: string;
  audience: "Internal" | "Client" | "Executive";
  cadence: "Weekly" | "Monthly" | "Quarterly" | "Ad hoc";
  owner: string;
  nextRun: string;
  status: "Ready" | "Draft" | "Scheduled" | "Needs data";
}

export interface AutomationRuleSummary {
  id: string;
  name: string;
  trigger: string;
  conditions: string[];
  actions: string[];
  status: "Active" | "Paused";
  lastRun: string;
}
