# AGENCY OS Product Architecture

## Operating Model

AGENCY OS is an agency ERP built around one operational spine:

`Lead -> Deal -> Proposal -> Contract -> Onboarding -> Project/Campaign -> Deliverable -> Approval -> Invoice -> Report -> Renewal`

Every module writes into shared records instead of creating isolated workspaces. A client, project, retainer, campaign, and team member all expose margin, budget, delivery health, and next action context.

## Architectural Decisions

- Next.js App Router is used for route-level composition, streaming-ready pages, and API routes.
- Prisma and PostgreSQL are the system of record for relational business data.
- Object storage is abstracted through `FileAsset` so proofs, briefs, contracts, reports, and creative files can move to S3/R2/GCS later.
- RBAC is role-first with granular permissions, scoped by tenant and client visibility.
- Demo data is duplicated as UI fixtures and Prisma seed data so the product can be demonstrated before database setup.
- Automation rules are stored as trigger/condition/action JSON, with typed examples in the application layer.
- Financial intelligence is not isolated: profitability and utilization calculations are reused across dashboards and module pages.

## Source of Truth Strategy

AGENCY OS removes tool fragmentation by making records composable:

- A won `Deal` generates onboarding, project templates, retainers, invoice schedules, and client account context.
- A `Task` belongs to delivery and also contributes to time, budget, approvals, and resource load.
- A `ProofVersion` belongs to deliverables and surfaces in approvals, client portal, notifications, and reporting.
- A `TimeEntry` contributes to utilization, project margin, client margin, team capacity, and billing.
- A `ClientHealthSnapshot` blends delivery risk, profitability, satisfaction, approvals, campaign performance, and renewal proximity.

## UX Principles

- Command center first: executive risk and profitability should be visible in seconds.
- Work should be routed through queues, not buried inside generic boards.
- Client users see a calm portal with only their data and clear next actions.
- Internal users see operational context next to work, including margin, budget burn, blockers, and approval state.
- Empty states and loading states are productized, not afterthoughts.

## Data Governance

- Every major record is tenant-scoped.
- Client portal access is filtered by client membership.
- Financial permissions are separate from project permissions.
- Contractor access is assignment-scoped.
- Activity logs capture material state changes for auditability.

## Demo Workflows Included

- A paid ads lead closes into a retainer and onboarding checklist.
- A brand refresh project tracks milestones, budget burn, approvals, and contractor cost.
- A monthly social retainer shows recurring deliverables, content approvals, and report readiness.
- A web campaign exposes capacity warnings, proofing bottlenecks, and projected margin compression.
- A client portal user can review approvals, invoices, reports, requests, and next steps.
