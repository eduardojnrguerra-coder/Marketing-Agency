import type { ModuleKey, RoleKey } from "./types";

export type PermissionAction = "view" | "create" | "edit" | "delete" | "approve" | "export" | "admin";
export type Permission = `${PermissionAction}:${ModuleKey | "all" | "finance-sensitive" | "client-data"}`;

export const roleLabels: Record<RoleKey, string> = {
  owner: "Owner / Managing Director",
  ops_manager: "Operations Manager",
  sales_manager: "Sales Manager",
  account_manager: "Account Manager",
  project_manager: "Project / Traffic Manager",
  creative: "Creative Staff",
  finance: "Finance Manager",
  client: "Client User",
  contractor: "Freelancer / Contractor"
};

export const permissionMatrix: Record<RoleKey, Permission[]> = {
  owner: ["admin:all"],
  ops_manager: ["view:all", "create:projects", "edit:projects", "approve:approvals", "export:reporting", "view:finance-sensitive"],
  sales_manager: ["view:crm", "create:crm", "edit:crm", "view:onboarding", "create:onboarding", "view:clients", "export:reporting"],
  account_manager: ["view:clients", "edit:clients", "view:projects", "view:approvals", "approve:approvals", "view:reporting", "create:intake", "view:client-data"],
  project_manager: ["view:projects", "create:projects", "edit:projects", "view:resources", "edit:resources", "view:approvals", "approve:approvals", "view:intake", "edit:intake"],
  creative: ["view:team-hub", "view:projects", "edit:projects", "view:approvals", "create:time", "edit:time"],
  finance: ["view:finance", "create:finance", "edit:finance", "export:finance", "view:finance-sensitive", "view:reporting"],
  client: ["view:client-portal", "view:client-data", "approve:approvals", "create:intake"],
  contractor: ["view:team-hub", "view:projects", "create:time", "edit:time"]
};

export function can(role: RoleKey, permission: Permission) {
  const grants = permissionMatrix[role] ?? [];
  if (grants.includes("admin:all")) return true;
  if (grants.includes(permission)) return true;

  const [action, resource] = permission.split(":") as [PermissionAction, string];
  return grants.includes("view:all" as Permission) && action === "view" && resource !== "finance-sensitive";
}

export const roleAccessNotes: Record<RoleKey, string> = {
  owner: "Full control over agency operations, financials, users, reporting, and settings.",
  ops_manager: "Full delivery, resource, workflow, and reporting access with configurable strategic finance visibility.",
  sales_manager: "CRM, deals, proposals, and onboarding handoff visibility without sensitive finance administration.",
  account_manager: "Own-client account management, reports, renewals, client communication, and request oversight.",
  project_manager: "Delivery, workload, deadlines, approvals, resources, and bottleneck management.",
  creative: "Assigned work, briefs, comments, proofs, files, and time logs only.",
  finance: "Billing, invoices, expenses, collections, margin reporting, and finance exports.",
  client: "Client-owned projects, approvals, reports, files, invoices, and request submission.",
  contractor: "Assigned work, relevant files, comments, and time logs with no broad agency visibility."
};

