import { Settings } from "lucide-react";
import { PageHeader } from "@/components/modules/page-header";
import { ModuleMetricStrip } from "@/components/modules/module-metric-strip";
import { RecordList } from "@/components/modules/record-list";
import { roleAccessNotes, roleLabels } from "@/lib/permissions";

export default function SettingsPage() {
  const roles = Object.entries(roleLabels);

  return (
    <div>
      <PageHeader
        title="Admin and Settings"
        eyebrow="Governance layer"
        description="User management, roles, permissions, pipeline customization, task statuses, billing settings, portal branding, report branding, custom fields, workflows, and approval templates."
        icon={Settings}
        primaryAction="Invite user"
        secondaryAction="Edit permission matrix"
      />
      <ModuleMetricStrip
        metrics={[
          { label: "Roles", value: `${roles.length}`, detail: "Granular access profiles." },
          { label: "Approval templates", value: "6", detail: "Internal, client, executive, and service-specific flows." },
          { label: "Custom fields", value: "18", detail: "Across deals, clients, projects, and requests." },
          { label: "Portal brands", value: "4", detail: "Client-specific portal and report styles." }
        ]}
      />
      <RecordList
        title="Role-based access control"
        description="Permissions are module-aware, tenant-aware, and client-scope ready."
        items={roles.map(([key, label]) => ({
          title: label,
          subtitle: roleAccessNotes[key as keyof typeof roleAccessNotes],
          meta: "Permission matrix managed in src/lib/permissions.ts",
          status: key
        }))}
      />
    </div>
  );
}
