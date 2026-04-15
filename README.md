# AGENCY OS

AGENCY OS is a production-grade foundation for a modern marketing agency operating system. It unifies CRM, onboarding, delivery, capacity, approvals, time, finance, reporting, automations, knowledge, and a premium client portal into one shared source of truth.

## Product Architecture Summary

AGENCY OS is designed around one agency workspace with tenant-aware data boundaries, role-based access, and a shared operating model from lead capture to renewal.

- Sales data flows into onboarding, projects, retainers, delivery budgets, and billing.
- Delivery work rolls up to profitability, utilization, client health, and executive risk.
- Approvals are versioned, staged, and visible across internal and client workflows.
- Client communication, reports, files, invoices, and requests are connected to the same underlying records.
- Finance, operations, and account management see the same margins, workload, risks, and renewal signals.

## Complete Feature Map

- Executive command center: MRR, pipeline, revenue forecast, utilization, client health, profitability, invoices, approvals, delivery risk, campaign ROI, renewal visibility.
- CRM and sales: leads, companies, contacts, opportunities, stages, communication logs, proposal status, task reminders, lost reasons, conversion analytics, quote/proposal flow, won-deal handoff.
- Client onboarding: kickoff checklist, asset collection, access requests, KPI setup, stakeholder mapping, billing setup, internal handoff, onboarding SLA.
- Client/account management: client 360, health, contracts, retainers, invoices, communications, QBR notes, upsells, renewals.
- Projects and campaigns: projects, deliverables, milestones, dependencies, recurring tasks, billable estimates, campaign briefs, channel plans, launch checklists, performance summaries.
- Creative intake: dynamic service-specific requests, asset upload abstraction, priority scoring, routing, queue triage, incomplete brief warnings.
- Approvals and proofing: internal/client approval stages, proof versions, due dates, status tracking, markup-ready comments, client review mode, bottleneck reporting.
- Content/social planning: content calendar, posts by client/channel/campaign, approval status, publishing status, reusable templates, monthly boards.
- Resource planning: heatmaps, allocation, utilization, contractor scheduling, overbooking alerts, forecasting, service-line staffing signals.
- Time tracking: timers, manual entries, weekly timesheets, client/task/service rollups, billable/non-billable splits, approval and lock periods.
- Finance: estimates, quotes, retainers, invoices, payments, expenses, contractor costs, revenue recognition, budget-vs-actual, profitability by client/project/service/team.
- Reporting: internal reports, client reports, saved dashboards, exports, scheduled reporting model, branded client reporting.
- Client portal: secure data-scoped dashboard, approvals, project status, files, reports, invoices, requests, messages, roadmap.
- Team hub: daily focus, assignments, approvals, deadlines, reminders, announcements, personal utilization.
- Automations: trigger, condition, and action rules for sales, onboarding, approvals, billing, capacity, renewals, reporting, profitability risk.
- Knowledge: SOPs, playbooks, templates, checklists, wiki-style documentation, searchable knowledge base.
- Notifications and communications: mentions, assignments, status changes, reminders, billing alerts, audit trail and email-ready abstraction.
- Admin/settings: users, roles, permissions, pipelines, statuses, billing, branding, custom fields, approval templates, workflow settings.

## Route / Page Map

- `/command-center` - agency owner executive dashboard.
- `/team-hub` - personal work cockpit.
- `/crm` - pipeline, deals, proposals, sales activity.
- `/onboarding` - won-deal onboarding and client action trackers.
- `/clients` - client 360 and account management.
- `/projects` - projects, campaigns, deliverables, tasks, delivery risk.
- `/intake` - structured creative and client request intake.
- `/approvals` - proofing, review queues, version approvals.
- `/content` - content and social planning calendar.
- `/resources` - team capacity, utilization, workload forecasting.
- `/time` - timer, timesheets, billable utilization.
- `/finance` - retainers, invoices, payments, expenses, margins.
- `/reporting` - internal/client reporting and saved dashboards.
- `/client-portal` - client-facing portal demo.
- `/automations` - workflow automation rules and simulation.
- `/knowledge` - SOPs, templates, playbooks.
- `/settings` - roles, permissions, statuses, portal/report branding.

## Database Schema Proposal

The Prisma schema in `prisma/schema.prisma` models the operating system around:

- Workspace and security: `Tenant`, `User`, `Role`, `Permission`, `Team`, `TeamMember`.
- Sales and client memory: `Lead`, `Deal`, `Proposal`, `Contract`, `Client`, `Brand`, `Contact`, `CommunicationLog`.
- Onboarding and requests: `OnboardingProject`, `OnboardingItem`, `RequestFormSubmission`.
- Delivery: `Project`, `Campaign`, `Deliverable`, `Task`, `TaskTemplate`, `Milestone`.
- Approvals/proofing: `Approval`, `ApprovalStep`, `ProofVersion`, `Comment`, `FileAsset`.
- Time/resource planning: `TimeEntry`, `ResourceAllocation`, `Timesheet`.
- Finance: `Retainer`, `Invoice`, `InvoiceItem`, `Payment`, `Expense`.
- Reporting and control: `Report`, `Dashboard`, `DashboardWidget`, `ClientHealthSnapshot`.
- Workflow and audit: `AutomationRule`, `Notification`, `ActivityLog`, `CustomField`.

## Recommended Folder Structure

```text
src/
  app/
    (agency)/...        App routes for each operating module
    api/...             Route handlers for search, dashboard, workflow simulation
    globals.css         Tailwind design system and premium shell styles
  components/
    app-shell/          Sidebar, topbar, command palette, notifications
    dashboard/          Metrics, charts, activity, risk, profitability widgets
    modules/            Reusable module pages, tables, forms, queues
    ui/                 shadcn-style primitives
  lib/
    auth.ts             Demo session and RBAC access helpers
    automations.ts      Trigger/condition/action examples
    demo-data.ts        Realistic seeded product data for UI
    finance.ts          Margin, utilization, aging, forecast calculations
    navigation.ts       Module navigation model
    permissions.ts      Role-to-permission matrix
    schemas.ts          Zod schemas for forms
    types.ts            Typed domain contracts
    utils.ts            Shared utility helpers
prisma/
  schema.prisma         Production-ready relational model
  seed.ts               Demo agency scenario seed data
docs/
  product-architecture.md
```

## Implementation Order

1. Foundation: Next.js app router, TypeScript, Tailwind, UI primitives, app shell, route map.
2. Data and security: Prisma schema, seed data, typed demo domain, RBAC, tenant-aware access helpers.
3. Executive dashboard: metrics, charts, profitability, risk, activity, health, aging, utilization.
4. Core operations modules: CRM, onboarding, clients, projects/campaigns, intake.
5. Control modules: approvals/proofing, resources, time, finance.
6. Intelligence modules: reporting, client portal, automations, knowledge, admin/settings.
7. Polish: empty states, loading skeletons, search/command palette, validation, refined demo scenarios.

## Getting Started

```bash
npm install
npm run dev
```

Create a `.env` from `.env.example`, then run:

```bash
npm run prisma:generate
npm run prisma:push
npm run seed
```

The UI currently renders from `src/lib/demo-data.ts` so it is immediately demoable while the Prisma database is being provisioned.
