import {
  Activity,
  BadgeDollarSign,
  BarChart3,
  BellRing,
  BookOpen,
  Bot,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  CheckSquare,
  CircleGauge,
  ClipboardList,
  Clock3,
  FileCheck2,
  FileInput,
  LayoutDashboard,
  LineChart,
  LockKeyhole,
  MessagesSquare,
  Settings,
  Sparkles,
  UsersRound
} from "lucide-react";
import type { ModuleKey } from "./types";

export interface NavigationItem {
  href: string;
  label: string;
  key: ModuleKey;
  icon: typeof LayoutDashboard;
  description: string;
  group: "Command" | "Revenue" | "Delivery" | "Control" | "System";
}

export const navigation: NavigationItem[] = [
  { href: "/command-center", label: "Command Center", key: "command-center", icon: LayoutDashboard, description: "Executive control, risk, profitability, and agency performance.", group: "Command" },
  { href: "/team-hub", label: "Team Hub", key: "team-hub", icon: CircleGauge, description: "Daily focus, workload, reminders, and team announcements.", group: "Command" },
  { href: "/crm", label: "CRM", key: "crm", icon: BriefcaseBusiness, description: "Pipeline, deals, proposals, sales tasks, and client memory.", group: "Revenue" },
  { href: "/onboarding", label: "Onboarding", key: "onboarding", icon: FileCheck2, description: "Won-deal handoff, kickoff tasks, access collection, and SLA tracking.", group: "Revenue" },
  { href: "/clients", label: "Clients", key: "clients", icon: Building2, description: "Client 360, health, contracts, retainers, renewals, and upsells.", group: "Revenue" },
  { href: "/projects", label: "Projects", key: "projects", icon: CheckSquare, description: "Projects, campaigns, deliverables, dependencies, and delivery risk.", group: "Delivery" },
  { href: "/intake", label: "Intake", key: "intake", icon: FileInput, description: "Structured requests, service briefs, routing, triage, and priority scoring.", group: "Delivery" },
  { href: "/approvals", label: "Approvals", key: "approvals", icon: Sparkles, description: "Internal and client proofing, versions, approvers, and bottlenecks.", group: "Delivery" },
  { href: "/content", label: "Content", key: "content", icon: CalendarDays, description: "Social and content planning by client, channel, campaign, and approval state.", group: "Delivery" },
  { href: "/resources", label: "Resources", key: "resources", icon: UsersRound, description: "Capacity, workload, utilization, contractor load, and hiring signals.", group: "Control" },
  { href: "/time", label: "Time", key: "time", icon: Clock3, description: "Timers, timesheets, billable splits, approvals, and locked periods.", group: "Control" },
  { href: "/finance", label: "Finance", key: "finance", icon: BadgeDollarSign, description: "Invoices, retainers, payments, expenses, budget burn, and margins.", group: "Control" },
  { href: "/reporting", label: "Reporting", key: "reporting", icon: BarChart3, description: "Internal, executive, and client-ready reports with export-ready structure.", group: "Control" },
  { href: "/client-portal", label: "Client Portal", key: "client-portal", icon: MessagesSquare, description: "Client-facing approvals, projects, reports, invoices, requests, and files.", group: "Command" },
  { href: "/automations", label: "Automations", key: "automations", icon: Bot, description: "Trigger, condition, and action workflows for proactive agency operations.", group: "System" },
  { href: "/knowledge", label: "Knowledge", key: "knowledge", icon: BookOpen, description: "SOPs, templates, playbooks, meeting notes, and reusable checklists.", group: "System" },
  { href: "/settings", label: "Settings", key: "settings", icon: Settings, description: "Roles, permissions, statuses, pipelines, branding, custom fields, workflows.", group: "System" }
];

export const quickActions = [
  { label: "Create deal", icon: BriefcaseBusiness, shortcut: "D" },
  { label: "Log client request", icon: FileInput, shortcut: "R" },
  { label: "Start timer", icon: Clock3, shortcut: "T" },
  { label: "Request approval", icon: BellRing, shortcut: "A" },
  { label: "Generate report", icon: LineChart, shortcut: "G" },
  { label: "Audit access", icon: LockKeyhole, shortcut: "P" },
  { label: "View activity", icon: Activity, shortcut: "V" },
  { label: "Create SOP", icon: ClipboardList, shortcut: "S" }
];

