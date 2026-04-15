import type {
  ActivityItem,
  ApprovalSummary,
  AutomationRuleSummary,
  CampaignSummary,
  ClientSummary,
  DealSummary,
  InvoiceSummary,
  ProjectSummary,
  ReportSummary,
  RiskSignal,
  TaskSummary,
  UserSummary
} from "./types";
import {
  calculateAgencyUtilization,
  calculateClientPortfolioMargin,
  calculateInvoiceAging,
  calculateWeightedPipeline
} from "./finance";

export const agency = {
  id: "tenant-northstar",
  name: "Northstar Growth Studio",
  tagline: "Elite growth, creative, and performance operations.",
  timezone: "Africa/Johannesburg",
  currency: "USD"
};

export const team: UserSummary[] = [
  {
    id: "user-owner",
    name: "Maya Chen",
    email: "maya@northstar.studio",
    role: "owner",
    title: "Managing Director",
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80",
    utilization: 72,
    billableTarget: 30,
    costRate: 125
  },
  {
    id: "user-ops",
    name: "Noah Williams",
    email: "noah@northstar.studio",
    role: "ops_manager",
    title: "Operations Director",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80",
    utilization: 91,
    billableTarget: 24,
    costRate: 105
  },
  {
    id: "user-sales",
    name: "Priya Nair",
    email: "priya@northstar.studio",
    role: "sales_manager",
    title: "Head of Growth Partnerships",
    avatarUrl: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=160&q=80",
    utilization: 68,
    billableTarget: 18,
    costRate: 90
  },
  {
    id: "user-am",
    name: "Daniel Mokoena",
    email: "daniel@northstar.studio",
    role: "account_manager",
    title: "Senior Account Manager",
    avatarUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&q=80",
    utilization: 84,
    billableTarget: 28,
    costRate: 82
  },
  {
    id: "user-pm",
    name: "Ava Martinez",
    email: "ava@northstar.studio",
    role: "project_manager",
    title: "Traffic Manager",
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=160&q=80",
    utilization: 97,
    billableTarget: 32,
    costRate: 78
  },
  {
    id: "user-creative",
    name: "Theo Brooks",
    email: "theo@northstar.studio",
    role: "creative",
    title: "Creative Director",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80",
    utilization: 103,
    billableTarget: 30,
    costRate: 95
  },
  {
    id: "user-finance",
    name: "Lena Ortiz",
    email: "lena@northstar.studio",
    role: "finance",
    title: "Finance Lead",
    avatarUrl: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?auto=format&fit=crop&w=160&q=80",
    utilization: 61,
    billableTarget: 10,
    costRate: 70
  }
];

export const clients: ClientSummary[] = [
  {
    id: "client-solace",
    name: "Solace Skincare",
    industry: "Beauty and wellness",
    owner: "Daniel Mokoena",
    healthScore: 92,
    healthStatus: "Excellent",
    mrr: 24500,
    grossMargin: 58,
    renewalDate: "2026-07-31",
    services: ["Paid ads", "Email marketing", "Content"],
    openApprovals: 2,
    overdueInvoices: 0,
    logoTone: "bg-emerald-600"
  },
  {
    id: "client-apex",
    name: "Apex Industrial",
    industry: "Manufacturing",
    owner: "Daniel Mokoena",
    healthScore: 74,
    healthStatus: "Watch",
    mrr: 18000,
    grossMargin: 36,
    renewalDate: "2026-05-15",
    services: ["Web design", "SEO", "Lead generation"],
    openApprovals: 5,
    overdueInvoices: 1,
    logoTone: "bg-cyan-600"
  },
  {
    id: "client-luma",
    name: "Luma Finance",
    industry: "Fintech",
    owner: "Maya Chen",
    healthScore: 86,
    healthStatus: "Healthy",
    mrr: 32000,
    grossMargin: 49,
    renewalDate: "2026-09-01",
    services: ["Strategy", "Video production", "Paid ads"],
    openApprovals: 1,
    overdueInvoices: 0,
    logoTone: "bg-pink-600"
  },
  {
    id: "client-fieldstone",
    name: "Fieldstone Properties",
    industry: "Real estate",
    owner: "Daniel Mokoena",
    healthScore: 61,
    healthStatus: "At risk",
    mrr: 12500,
    grossMargin: 24,
    renewalDate: "2026-04-30",
    services: ["Social media", "Branding", "Content"],
    openApprovals: 7,
    overdueInvoices: 2,
    logoTone: "bg-amber-600"
  }
];

export const deals: DealSummary[] = [
  {
    id: "deal-1",
    company: "Harbor Foods Group",
    stage: "Proposal sent",
    value: 84000,
    probability: 68,
    expectedCloseDate: "2026-04-24",
    owner: "Priya Nair",
    source: "Referral",
    serviceInterest: ["Branding", "Content", "Paid ads"],
    proposalStatus: "Sent",
    score: 88,
    nextStep: "Procurement review with CFO",
    risk: "Legal asked for revised payment terms."
  },
  {
    id: "deal-2",
    company: "CivicGrid",
    stage: "Discovery",
    value: 54000,
    probability: 42,
    expectedCloseDate: "2026-05-08",
    owner: "Priya Nair",
    source: "Inbound",
    serviceInterest: ["Web design", "SEO"],
    proposalStatus: "Draft",
    score: 71,
    nextStep: "Map technical stakeholders and analytics access"
  },
  {
    id: "deal-3",
    company: "Nova Athletics",
    stage: "Negotiation",
    value: 126000,
    probability: 76,
    expectedCloseDate: "2026-04-19",
    owner: "Maya Chen",
    source: "Partner",
    serviceInterest: ["Social media", "Video production", "Email marketing"],
    proposalStatus: "Sent",
    score: 91,
    nextStep: "Confirm phased retainer ramp"
  },
  {
    id: "deal-4",
    company: "Wattwise Energy",
    stage: "Qualified",
    value: 46000,
    probability: 35,
    expectedCloseDate: "2026-05-22",
    owner: "Priya Nair",
    source: "LinkedIn",
    serviceInterest: ["Lead generation", "Paid ads"],
    proposalStatus: "Not started",
    score: 63,
    nextStep: "Build media forecast and CPL benchmark"
  }
];

export const projects: ProjectSummary[] = [
  {
    id: "project-solace-q2",
    name: "Q2 Retention Growth Engine",
    client: "Solace Skincare",
    type: "Retainer",
    status: "Active",
    margin: 58,
    budget: 73500,
    actualCost: 27600,
    estimatedHours: 430,
    actualHours: 181,
    dueDate: "2026-06-30",
    owner: "Ava Martinez",
    blockers: 0,
    serviceLine: "Email marketing"
  },
  {
    id: "project-apex-web",
    name: "Industrial Website Relaunch",
    client: "Apex Industrial",
    type: "Project",
    status: "At risk",
    margin: 31,
    budget: 96000,
    actualCost: 65200,
    estimatedHours: 710,
    actualHours: 622,
    dueDate: "2026-05-06",
    owner: "Ava Martinez",
    blockers: 3,
    serviceLine: "Web design"
  },
  {
    id: "project-luma-video",
    name: "Investor Trust Video Campaign",
    client: "Luma Finance",
    type: "Campaign",
    status: "Active",
    margin: 46,
    budget: 118000,
    actualCost: 50400,
    estimatedHours: 560,
    actualHours: 296,
    dueDate: "2026-06-12",
    owner: "Noah Williams",
    blockers: 1,
    serviceLine: "Video production"
  },
  {
    id: "project-fieldstone-social",
    name: "Neighborhood Launch Social Retainer",
    client: "Fieldstone Properties",
    type: "Retainer",
    status: "At risk",
    margin: 24,
    budget: 37500,
    actualCost: 28600,
    estimatedHours: 220,
    actualHours: 204,
    dueDate: "2026-04-30",
    owner: "Ava Martinez",
    blockers: 5,
    serviceLine: "Social media"
  }
];

export const campaigns: CampaignSummary[] = [
  {
    id: "campaign-solace-glow",
    name: "Glow Routine Launch",
    client: "Solace Skincare",
    objective: "Increase repeat purchase rate by 18%",
    channels: ["Meta", "Klaviyo", "TikTok"],
    budget: 42000,
    spend: 27300,
    roi: 3.8,
    kpiProgress: 72,
    launchDate: "2026-04-21"
  },
  {
    id: "campaign-luma-trust",
    name: "Trust Signals for High-Net-Worth Investors",
    client: "Luma Finance",
    objective: "Generate qualified consultation bookings",
    channels: ["LinkedIn", "YouTube", "Landing page"],
    budget: 66000,
    spend: 31800,
    roi: 2.9,
    kpiProgress: 61,
    launchDate: "2026-05-03"
  },
  {
    id: "campaign-fieldstone-open",
    name: "Open House Velocity Sprint",
    client: "Fieldstone Properties",
    objective: "Book 220 viewings across 3 neighborhoods",
    channels: ["Instagram", "Google Ads", "Email"],
    budget: 23000,
    spend: 20500,
    roi: 1.4,
    kpiProgress: 43,
    launchDate: "2026-04-18"
  }
];

export const approvals: ApprovalSummary[] = [
  {
    id: "approval-1",
    deliverable: "Glow Routine paid social concepts",
    client: "Solace Skincare",
    version: 3,
    status: "Client review",
    currentStep: "Brand director review",
    dueDate: "2026-04-16",
    approver: "Nia Jacobs",
    comments: 12,
    isClientVisible: true
  },
  {
    id: "approval-2",
    deliverable: "Apex homepage wireframe",
    client: "Apex Industrial",
    version: 4,
    status: "Changes requested",
    currentStep: "Internal UX revision",
    dueDate: "2026-04-14",
    approver: "Theo Brooks",
    comments: 23,
    isClientVisible: false
  },
  {
    id: "approval-3",
    deliverable: "Luma hero video rough cut",
    client: "Luma Finance",
    version: 2,
    status: "Internal review",
    currentStep: "Creative director review",
    dueDate: "2026-04-17",
    approver: "Theo Brooks",
    comments: 8,
    isClientVisible: false
  },
  {
    id: "approval-4",
    deliverable: "Fieldstone carousel set",
    client: "Fieldstone Properties",
    version: 5,
    status: "Client review",
    currentStep: "Client marketing manager",
    dueDate: "2026-04-12",
    approver: "Mira Patel",
    comments: 31,
    isClientVisible: true
  }
];

export const tasks: TaskSummary[] = [
  {
    id: "task-1",
    title: "Finalize retainer renewal options",
    client: "Fieldstone Properties",
    project: "Neighborhood Launch Social Retainer",
    status: "Blocked",
    priority: "Urgent",
    assignee: "Daniel Mokoena",
    dueDate: "2026-04-14",
    estimatedHours: 2,
    actualHours: 1.25,
    billable: false
  },
  {
    id: "task-2",
    title: "Build Apex technical SEO redirect map",
    client: "Apex Industrial",
    project: "Industrial Website Relaunch",
    status: "In progress",
    priority: "High",
    assignee: "Ava Martinez",
    dueDate: "2026-04-16",
    estimatedHours: 9,
    actualHours: 5.5,
    billable: true
  },
  {
    id: "task-3",
    title: "Cut Luma 30-second executive variant",
    client: "Luma Finance",
    project: "Investor Trust Video Campaign",
    status: "Review",
    priority: "High",
    assignee: "Theo Brooks",
    dueDate: "2026-04-18",
    estimatedHours: 8,
    actualHours: 7.75,
    billable: true
  },
  {
    id: "task-4",
    title: "Prepare Solace weekly performance narrative",
    client: "Solace Skincare",
    project: "Q2 Retention Growth Engine",
    status: "Ready",
    priority: "Medium",
    assignee: "Daniel Mokoena",
    dueDate: "2026-04-15",
    estimatedHours: 3,
    actualHours: 0,
    billable: true
  }
];

export const invoices: InvoiceSummary[] = [
  { id: "inv-1", client: "Solace Skincare", number: "INV-2026-041", amount: 24500, collected: 24500, status: "Paid", dueDate: "2026-04-10", agingBucket: "Current" },
  { id: "inv-2", client: "Apex Industrial", number: "INV-2026-039", amount: 32000, collected: 16000, status: "Partially paid", dueDate: "2026-04-01", agingBucket: "1-30" },
  { id: "inv-3", client: "Fieldstone Properties", number: "INV-2026-034", amount: 12500, collected: 0, status: "Overdue", dueDate: "2026-03-18", agingBucket: "31-60" },
  { id: "inv-4", client: "Luma Finance", number: "INV-2026-042", amount: 32000, collected: 0, status: "Sent", dueDate: "2026-04-28", agingBucket: "Current" }
];

export const activities: ActivityItem[] = [
  { id: "act-1", actor: "Priya Nair", action: "moved deal to proposal sent", subject: "Harbor Foods Group", module: "crm", timestamp: "12 minutes ago", severity: "success" },
  { id: "act-2", actor: "Ava Martinez", action: "flagged blocker on", subject: "Apex homepage wireframe", module: "projects", timestamp: "34 minutes ago", severity: "warning" },
  { id: "act-3", actor: "Lena Ortiz", action: "sent overdue invoice reminder to", subject: "Fieldstone Properties", module: "finance", timestamp: "1 hour ago", severity: "critical" },
  { id: "act-4", actor: "Theo Brooks", action: "uploaded proof version 2 for", subject: "Luma hero video", module: "approvals", timestamp: "2 hours ago", severity: "info" },
  { id: "act-5", actor: "Daniel Mokoena", action: "published QBR note for", subject: "Solace Skincare", module: "clients", timestamp: "Yesterday", severity: "success" }
];

export const risks: RiskSignal[] = [
  {
    id: "risk-1",
    title: "Fieldstone renewal at risk",
    detail: "Renewal is due in 16 days with low margin, 7 open approvals, and 2 overdue invoices.",
    owner: "Daniel Mokoena",
    severity: "Critical",
    module: "clients",
    recommendedAction: "Schedule owner-level save plan and move delayed approvals into a single client review session."
  },
  {
    id: "risk-2",
    title: "Creative team over capacity",
    detail: "Creative utilization is 103% with Luma video, Apex UX, and Fieldstone revisions competing for the same reviewer.",
    owner: "Noah Williams",
    severity: "High",
    module: "resources",
    recommendedAction: "Route Fieldstone static revisions to contractor bench and protect Luma review time."
  },
  {
    id: "risk-3",
    title: "Apex project margin compression",
    detail: "Budget burn is above hour progress and projected margin may fall below 30% without scope control.",
    owner: "Ava Martinez",
    severity: "High",
    module: "projects",
    recommendedAction: "Issue change order for SEO migration expansion before final development sprint."
  }
];

export const reports: ReportSummary[] = [
  { id: "report-1", name: "Agency Executive Weekly", audience: "Executive", cadence: "Weekly", owner: "Maya Chen", nextRun: "2026-04-17", status: "Ready" },
  { id: "report-2", name: "Solace Growth Performance", audience: "Client", cadence: "Monthly", owner: "Daniel Mokoena", nextRun: "2026-04-30", status: "Scheduled" },
  { id: "report-3", name: "Service Line Profitability", audience: "Internal", cadence: "Monthly", owner: "Lena Ortiz", nextRun: "2026-04-28", status: "Draft" },
  { id: "report-4", name: "Capacity and Hiring Signal", audience: "Internal", cadence: "Weekly", owner: "Noah Williams", nextRun: "2026-04-16", status: "Ready" }
];

export const automations: AutomationRuleSummary[] = [
  {
    id: "auto-1",
    name: "Deal won to onboarding launch",
    trigger: "Deal stage changes to Won",
    conditions: ["Proposal accepted", "Contract signed"],
    actions: ["Create onboarding project", "Create kickoff checklist", "Notify account manager", "Generate billing setup task"],
    status: "Active",
    lastRun: "2026-04-12"
  },
  {
    id: "auto-2",
    name: "Approval aging escalation",
    trigger: "Approval pending for 48 hours",
    conditions: ["Status is Client review", "Due date within 2 days"],
    actions: ["Notify account manager", "Send client reminder", "Flag approval bottleneck"],
    status: "Active",
    lastRun: "2026-04-14"
  },
  {
    id: "auto-3",
    name: "Low margin warning",
    trigger: "Projected margin drops below 30%",
    conditions: ["Project is active", "Budget burn above 70%"],
    actions: ["Alert owner", "Create PM review task", "Add risk to command center"],
    status: "Active",
    lastRun: "2026-04-13"
  },
  {
    id: "auto-4",
    name: "Monthly client report assembly",
    trigger: "Last business week of month",
    conditions: ["Client has active retainer", "Campaign data is current"],
    actions: ["Generate report draft", "Assign account manager review", "Notify client when approved"],
    status: "Paused",
    lastRun: "2026-03-29"
  }
];

export const onboardingItems = [
  { client: "Nova Athletics", item: "Kickoff meeting scheduled", owner: "Daniel Mokoena", status: "Done", dueDate: "2026-04-15" },
  { client: "Nova Athletics", item: "Ad account access received", owner: "Priya Nair", status: "Blocked", dueDate: "2026-04-16" },
  { client: "Nova Athletics", item: "Brand asset collection", owner: "Theo Brooks", status: "In progress", dueDate: "2026-04-17" },
  { client: "Harbor Foods Group", item: "Internal handoff notes", owner: "Priya Nair", status: "Ready", dueDate: "2026-04-22" }
];

export const contentPlan = [
  { title: "Founder story reel", client: "Solace Skincare", channel: "TikTok", campaign: "Glow Routine Launch", date: "2026-04-19", status: "Client review" },
  { title: "Industrial process carousel", client: "Apex Industrial", channel: "LinkedIn", campaign: "Website Relaunch", date: "2026-04-21", status: "Internal review" },
  { title: "Investor myth-busting cutdown", client: "Luma Finance", channel: "YouTube", campaign: "Trust Signals", date: "2026-04-25", status: "Scheduled" },
  { title: "Neighborhood open house guide", client: "Fieldstone Properties", channel: "Instagram", campaign: "Open House Velocity Sprint", date: "2026-04-18", status: "Changes requested" }
];

export const knowledgeItems = [
  { title: "Paid ads launch QA checklist", type: "SOP", owner: "Noah Williams", updated: "2026-04-09", tags: ["Paid ads", "Launch"] },
  { title: "Brand intake interview script", type: "Template", owner: "Theo Brooks", updated: "2026-04-04", tags: ["Branding", "Discovery"] },
  { title: "Client QBR narrative framework", type: "Playbook", owner: "Daniel Mokoena", updated: "2026-03-29", tags: ["Reporting", "Retention"] },
  { title: "Website migration risk checklist", type: "Checklist", owner: "Ava Martinez", updated: "2026-04-11", tags: ["Web design", "SEO"] }
];

export const executiveMetrics = {
  mrr: clients.reduce((total, client) => total + client.mrr, 0),
  pipelineValue: deals.reduce((total, deal) => total + deal.value, 0),
  weightedPipeline: calculateWeightedPipeline(deals),
  dealsWonThisMonth: 3,
  projectedRevenue: 212000,
  billed: invoices.reduce((total, invoice) => total + invoice.amount, 0),
  collected: invoices.reduce((total, invoice) => total + invoice.collected, 0),
  averageClientMargin: calculateClientPortfolioMargin(clients),
  utilization: calculateAgencyUtilization(team),
  openApprovals: approvals.filter((approval) => approval.status !== "Approved").length,
  overdueInvoices: invoices.filter((invoice) => invoice.status === "Overdue").length,
  churnRiskClients: clients.filter((client) => ["At risk", "Critical"].includes(client.healthStatus)).length
};

export const chartData = {
  mrrTrend: [
    { month: "Nov", mrr: 72000 },
    { month: "Dec", mrr: 78500 },
    { month: "Jan", mrr: 81500 },
    { month: "Feb", mrr: 89200 },
    { month: "Mar", mrr: 92800 },
    { month: "Apr", mrr: executiveMetrics.mrr }
  ],
  revenueForecast: [
    { month: "Apr", committed: 87000, projected: 142000 },
    { month: "May", committed: 96000, projected: 176000 },
    { month: "Jun", committed: 101000, projected: 212000 },
    { month: "Jul", committed: 88000, projected: 189000 }
  ],
  pipelineFunnel: [
    { stage: "Qualified", value: 222000 },
    { stage: "Discovery", value: 176000 },
    { stage: "Proposal", value: 138000 },
    { stage: "Negotiation", value: 126000 }
  ],
  serviceRevenue: [
    { service: "Paid ads", revenue: 41000, margin: 51 },
    { service: "Web", revenue: 32000, margin: 31 },
    { service: "Content", revenue: 27000, margin: 47 },
    { service: "Video", revenue: 36000, margin: 46 },
    { service: "Strategy", revenue: 19000, margin: 63 }
  ],
  invoiceAging: Object.entries(calculateInvoiceAging(invoices)).map(([bucket, value]) => ({ bucket, value })),
  profitability: clients.map((client) => ({
    client: client.name,
    margin: client.grossMargin,
    mrr: client.mrr,
    health: client.healthScore
  }))
};
