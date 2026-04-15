import type { AgencySize, Scenario } from "@/components/demo/demo-context";

export interface AgencyProfile {
  id: AgencySize;
  name: string;
  tagline: string;
  teamSize: number;
  mrr: number;
  clients: number;
  avgDealSize: number;
}

export interface ScenarioData {
  id: Scenario;
  name: string;
  tagline: string;
  description: string;
  painPoints: string[];
  keyMetrics: {
    before: {
      revenue: number;
      margin: number;
      utilization: number;
      proposalWinRate: number;
      clientRetention: number;
      hoursWastedPerWeek: number;
    };
    after: {
      revenue: number;
      margin: number;
      utilization: number;
      proposalWinRate: number;
      clientRetention: number;
      hoursWastedPerWeek: number;
    };
  };
}

export const agencyProfiles: Record<AgencySize, AgencyProfile> = {
  small: {
    id: "small",
    name: "Spark Digital Studio",
    tagline: "Boutique creative agency ready to scale",
    teamSize: 3,
    mrr: 15000,
    clients: 4,
    avgDealSize: 3750,
  },
  growing: {
    id: "growing",
    name: "Northstar Growth Studio",
    tagline: "Elite growth, creative, and performance operations",
    teamSize: 7,
    mrr: 87000,
    clients: 4,
    avgDealSize: 21750,
  },
  large: {
    id: "large",
    name: "Meridian Creative Group",
    tagline: "Full-service agency with 50+ team members",
    teamSize: 52,
    mrr: 420000,
    clients: 18,
    avgDealSize: 23333,
  },
};

export const scenarios: Record<Scenario, ScenarioData> = {
  struggling: {
    id: "struggling",
    name: "Struggling Agency",
    tagline: "Drowning in chaos, fighting to survive",
    description: "Your agency is losing clients, burning through cash, and the team is overwhelmed. You need visibility and control—fast.",
    painPoints: [
      "Revenue unpredictable month-to-month",
      "Projects always over budget and late",
      "Team burning out from chaos",
      "Clients leaving without warning",
      "No visibility into what's actually happening",
    ],
    keyMetrics: {
      before: {
        revenue: 65000,
        margin: 18,
        utilization: 45,
        proposalWinRate: 22,
        clientRetention: 58,
        hoursWastedPerWeek: 25,
      },
      after: {
        revenue: 95000,
        margin: 42,
        utilization: 78,
        proposalWinRate: 48,
        clientRetention: 87,
        hoursWastedPerWeek: 8,
      },
    },
  },
  scaling: {
    id: "scaling",
    name: "Scaling Agency",
    tagline: "Growing fast, but profit isn't keeping up",
    description: "You're winning new business, but margins are shrinking. You need to scale profitably—or the growth will crush you.",
    painPoints: [
      "Revenue growing but margins shrinking",
      "Too many manual processes slowing the team",
      "Hard to know which clients are actually profitable",
      "Proposals take days to build",
      "Team doesn't know what to work on next",
    ],
    keyMetrics: {
      before: {
        revenue: 87000,
        margin: 28,
        utilization: 62,
        proposalWinRate: 35,
        clientRetention: 72,
        hoursWastedPerWeek: 18,
      },
      after: {
        revenue: 145000,
        margin: 48,
        utilization: 85,
        proposalWinRate: 58,
        clientRetention: 91,
        hoursWastedPerWeek: 6,
      },
    },
  },
  profitable: {
    id: "profitable",
    name: "Highly Profitable Agency",
    tagline: "The benchmark agency—profitable and predictable",
    description: "Your agency is doing well. But you want to maximize exit value, systematize everything, and create the most sellable business possible.",
    painPoints: [
      "Want to systematize operations for consistency",
      "Looking to maximize profit margins",
      "Preparing for eventual exit or investment",
      "Need better reporting for strategic decisions",
      "Want to identify the next growth lever",
    ],
    keyMetrics: {
      before: {
        revenue: 120000,
        margin: 38,
        utilization: 71,
        proposalWinRate: 45,
        clientRetention: 85,
        hoursWastedPerWeek: 12,
      },
      after: {
        revenue: 185000,
        margin: 56,
        utilization: 88,
        proposalWinRate: 68,
        clientRetention: 96,
        hoursWastedPerWeek: 4,
      },
    },
  },
};

export const demoSteps = [
  {
    id: "intro" as const,
    title: "Welcome to AGENCY OS",
    subtitle: "The operating system for high-performance agencies",
    description: "Let's show you how AGENCY OS transforms the way you run your agency. We'll walk through your command center, revenue engine, delivery operations, and more.",
    valueProposition: "By the end of this demo, you'll see exactly how AGENCY OS can increase your revenue, improve efficiency, and boost profitability.",
  },
  {
    id: "command-center" as const,
    title: "Your Command Center",
    subtitle: "Complete visibility in one view",
    description: "See everything that matters—all your clients, projects, team, and cash at a glance. No more digging through spreadsheets or chasing people for updates.",
    valueProposition: "Stop guessing what's happening. Know exactly where to focus and what needs attention.",
  },
  {
    id: "revenue" as const,
    title: "Revenue Command",
    subtitle: "Pipeline, proposals, and closed deals",
    description: "Track every opportunity, build proposals in minutes, and see your weighted pipeline with real-time probability adjustments.",
    valueProposition: "Win more deals with less effort. Our AI-powered scoring helps you focus on the right opportunities.",
  },
  {
    id: "delivery" as const,
    title: "Delivery Excellence",
    subtitle: "On-time, on-budget, every project",
    description: "Manage projects with clarity. Track hours, spot blockers early, and deliver consistently profitable work.",
    valueProposition: "Eliminate scope creep and delivery surprises. Your clients will notice the difference.",
  },
  {
    id: "operations" as const,
    title: "Operational Intelligence",
    subtitle: "Automate the mundane, accelerate the rest",
    description: "Set up automations that handle the busywork. From client onboarding to invoice reminders—let the system work for you.",
    valueProposition: "Reclaim hours every week. Your team focuses on work that matters; the system handles the rest.",
  },
  {
    id: "roi" as const,
    title: "Your ROI Breakdown",
    subtitle: "Numbers don't lie",
    description: "See exactly what AGENCY OS delivers for agencies like yours: increased revenue, improved margins, and reclaimed time.",
    valueProposition: "Most agencies see full ROI within 60 days. The question isn't if you'll benefit—it's how fast.",
  },
  {
    id: "before-after" as const,
    title: "Before vs After",
    subtitle: "See the transformation",
    description: "Compare your current reality with what AGENCY OS makes possible. The difference is night and day.",
    valueProposition: "This isn't just software. It's the difference between chaos and control, stress and success.",
  },
  {
    id: "cta" as const,
    title: "Ready to Transform Your Agency?",
    subtitle: "Let's build your success story together",
    description: "You're here because you want to run a better agency. AGENCY OS is how you get there.",
    valueProposition: "Join hundreds of agencies who've already made the switch. Your future self will thank you.",
  },
];

export const roiData = {
  revenue: {
    icon: "TrendingUp",
    title: "Revenue Increase",
    average: "+47%",
    range: "+32% to +68%",
    description: "Average revenue growth within 12 months",
    proofPoints: [
      "Better pipeline visibility closes more deals",
      "AI-powered proposal generation wins faster",
      "Improved client retention grows accounts",
    ],
  },
  efficiency: {
    icon: "Zap",
    title: "Time Saved Weekly",
    average: "14 hours",
    range: "8 to 22 hours",
    description: "Hours reclaimed from manual work",
    proofPoints: [
      "Automated workflows eliminate busywork",
      "One-click reporting replaces spreadsheet time",
      "Smart task routing eliminates confusion",
    ],
  },
  profit: {
    icon: "DollarSign",
    title: "Margin Improvement",
    average: "+18 pts",
    range: "+12 to +26 pts",
    description: "Average gross margin increase",
    proofPoints: [
      "Real-time project tracking prevents margin erosion",
      "Better resource allocation improves utilization",
      "Early warning on at-risk projects",
    ],
  },
};

export const beforeAfterData = {
  before: {
    title: "Without AGENCY OS",
    tagline: "The chaotic reality",
    metrics: {
      revenue: "Unpredictable, feast or famine",
      margin: "Leaking through fingers",
      utilization: "Team under or over-utilized",
      proposals: "Days to build, guessing on pricing",
      visibility: "No one knows what's happening",
      stress: "Constant firefighting",
    },
    painLevel: 8,
  },
  after: {
    title: "With AGENCY OS",
    tagline: "The controlled reality",
    metrics: {
      revenue: "Predictable, growing month over month",
      margin: "Healthy and growing",
      utilization: "Team optimally utilized",
      proposals: "Built in hours, data-backed pricing",
      visibility: "Everything visible, nothing surprises",
      stress: "Strategic focus, not chaos",
    },
    painLevel: 2,
  },
};
