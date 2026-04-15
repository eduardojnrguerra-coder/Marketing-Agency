import type { RoleKey } from "./types";
import { can, type Permission } from "./permissions";

export interface DemoSession {
  userId: string;
  tenantId: string;
  clientId?: string;
  role: RoleKey;
  name: string;
  email: string;
}

export const demoSession: DemoSession = {
  userId: "user-owner",
  tenantId: "tenant-northstar",
  role: "owner",
  name: "Maya Chen",
  email: "maya@northstar.studio"
};

export function getDemoSession() {
  return demoSession;
}

export function requirePermission(permission: Permission, session = demoSession) {
  if (!can(session.role, permission)) {
    throw new Error(`Access denied for ${session.role}: ${permission}`);
  }

  return true;
}

export function getTenantScope(session = demoSession) {
  return {
    tenantId: session.tenantId,
    clientId: session.clientId,
    role: session.role
  };
}
