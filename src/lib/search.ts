import { approvals, clients, deals, projects, reports, tasks } from "./demo-data";

export function universalSearch(query: string) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];

  const records = [
    ...clients.map((item) => ({ type: "Client", title: item.name, subtitle: `${item.healthStatus} health`, href: "/clients" })),
    ...deals.map((item) => ({ type: "Deal", title: item.company, subtitle: `${item.stage} - ${item.proposalStatus}`, href: "/crm" })),
    ...projects.map((item) => ({ type: "Project", title: item.name, subtitle: `${item.client} - ${item.status}`, href: "/projects" })),
    ...approvals.map((item) => ({ type: "Approval", title: item.deliverable, subtitle: `${item.client} - ${item.status}`, href: "/approvals" })),
    ...tasks.map((item) => ({ type: "Task", title: item.title, subtitle: `${item.client} - ${item.priority}`, href: "/team-hub" })),
    ...reports.map((item) => ({ type: "Report", title: item.name, subtitle: `${item.audience} - ${item.status}`, href: "/reporting" }))
  ];

  return records.filter((record) => `${record.type} ${record.title} ${record.subtitle}`.toLowerCase().includes(normalized)).slice(0, 8);
}
