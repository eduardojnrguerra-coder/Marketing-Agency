import { PrismaClient, RoleKey, DealStatus, ProjectStatus, BillingModel, TaskStatus, ApprovalStatus, InvoiceStatus } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.comment.deleteMany();
  await prisma.proofVersion.deleteMany();
  await prisma.approvalStep.deleteMany();
  await prisma.approval.deleteMany();
  await prisma.timeEntry.deleteMany();
  await prisma.task.deleteMany();
  await prisma.deliverable.deleteMany();
  await prisma.campaign.deleteMany();
  await prisma.invoiceItem.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.invoice.deleteMany();
  await prisma.expense.deleteMany();
  await prisma.resourceAllocation.deleteMany();
  await prisma.project.deleteMany();
  await prisma.retainer.deleteMany();
  await prisma.contract.deleteMany();
  await prisma.proposal.deleteMany();
  await prisma.deal.deleteMany();
  await prisma.lead.deleteMany();
  await prisma.brand.deleteMany();
  await prisma.contact.deleteMany();
  await prisma.clientHealthSnapshot.deleteMany();
  await prisma.client.deleteMany();
  await prisma.teamMember.deleteMany();
  await prisma.team.deleteMany();
  await prisma.rolePermission.deleteMany();
  await prisma.permission.deleteMany();
  await prisma.user.deleteMany();
  await prisma.role.deleteMany();
  await prisma.automationRule.deleteMany();
  await prisma.report.deleteMany();
  await prisma.dashboardWidget.deleteMany();
  await prisma.dashboard.deleteMany();
  await prisma.activityLog.deleteMany();
  await prisma.tenant.deleteMany();

  const tenant = await prisma.tenant.create({
    data: {
      name: "Northstar Growth Studio",
      slug: "northstar-growth-studio",
      timezone: "Africa/Johannesburg",
      currency: "USD"
    }
  });

  const permissions = await Promise.all(
    [
      ["view", "all"],
      ["admin", "all"],
      ["view", "crm"],
      ["edit", "crm"],
      ["view", "projects"],
      ["edit", "projects"],
      ["approve", "approvals"],
      ["view", "finance"],
      ["edit", "finance"],
      ["view", "client-data"]
    ].map(([action, resource]) =>
      prisma.permission.create({
        data: {
          action,
          resource,
          description: `${action}:${resource}`
        }
      })
    )
  );

  const ownerRole = await prisma.role.create({
    data: {
      tenantId: tenant.id,
      key: RoleKey.OWNER,
      name: "Owner / Managing Director",
      permissions: {
        create: permissions
          .filter((permission) => permission.action === "admin" && permission.resource === "all")
          .map((permission) => ({ permissionId: permission.id }))
      }
    }
  });

  await prisma.role.createMany({
    data: [
      { tenantId: tenant.id, key: RoleKey.OPS_MANAGER, name: "Operations Manager" },
      { tenantId: tenant.id, key: RoleKey.SALES_MANAGER, name: "Sales Manager" },
      { tenantId: tenant.id, key: RoleKey.ACCOUNT_MANAGER, name: "Account Manager" },
      { tenantId: tenant.id, key: RoleKey.PROJECT_MANAGER, name: "Project / Traffic Manager" },
      { tenantId: tenant.id, key: RoleKey.CREATIVE, name: "Creative Staff" },
      { tenantId: tenant.id, key: RoleKey.FINANCE, name: "Finance Manager" },
      { tenantId: tenant.id, key: RoleKey.CLIENT, name: "Client User" },
      { tenantId: tenant.id, key: RoleKey.CONTRACTOR, name: "Contractor" }
    ]
  });

  const maya = await prisma.user.create({
    data: {
      tenantId: tenant.id,
      roleId: ownerRole.id,
      roleKey: RoleKey.OWNER,
      name: "Maya Chen",
      email: "maya@northstar.studio",
      title: "Managing Director",
      hourlyCost: 125,
      billRate: 240,
      avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80"
    }
  });

  const ava = await prisma.user.create({
    data: {
      tenantId: tenant.id,
      roleKey: RoleKey.PROJECT_MANAGER,
      name: "Ava Martinez",
      email: "ava@northstar.studio",
      title: "Traffic Manager",
      hourlyCost: 78,
      billRate: 165,
      avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=160&q=80"
    }
  });

  const daniel = await prisma.user.create({
    data: {
      tenantId: tenant.id,
      roleKey: RoleKey.ACCOUNT_MANAGER,
      name: "Daniel Mokoena",
      email: "daniel@northstar.studio",
      title: "Senior Account Manager",
      hourlyCost: 82,
      billRate: 175,
      avatarUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&q=80"
    }
  });

  const theo = await prisma.user.create({
    data: {
      tenantId: tenant.id,
      roleKey: RoleKey.CREATIVE,
      name: "Theo Brooks",
      email: "theo@northstar.studio",
      title: "Creative Director",
      hourlyCost: 95,
      billRate: 210,
      avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80"
    }
  });

  const deliveryTeam = await prisma.team.create({
    data: {
      tenantId: tenant.id,
      name: "Integrated Delivery",
      serviceLine: "Cross-service",
      members: {
        create: [
          { userId: ava.id, allocationPercent: 100 },
          { userId: daniel.id, allocationPercent: 80 },
          { userId: theo.id, allocationPercent: 100 }
        ]
      }
    }
  });

  const solace = await prisma.client.create({
    data: {
      tenantId: tenant.id,
      ownerId: daniel.id,
      name: "Solace Skincare",
      industry: "Beauty and wellness",
      healthScore: 92,
      healthStatus: "Excellent",
      mrr: 24500,
      grossMargin: 58,
      renewalDate: new Date("2026-07-31"),
      billingTerms: "Net 15",
      communicationPreference: "Weekly Loom summary plus Slack Connect",
      contacts: {
        create: [{ name: "Nia Jacobs", email: "nia@solaceskin.example", title: "Brand Director", isPrimary: true, portalAccess: true }]
      },
      brands: {
        create: [{ name: "Solace Core", positioning: "Clinical calm for high-intent skincare buyers" }]
      },
      retainers: {
        create: [{ name: "Growth Retainer", monthlyFee: 24500, includedHours: 145, billingDay: 1, startsAt: new Date("2026-01-01"), renewalDate: new Date("2026-07-31") }]
      }
    }
  });

  const apex = await prisma.client.create({
    data: {
      tenantId: tenant.id,
      ownerId: daniel.id,
      name: "Apex Industrial",
      industry: "Manufacturing",
      healthScore: 74,
      healthStatus: "Watch",
      mrr: 18000,
      grossMargin: 36,
      renewalDate: new Date("2026-05-15"),
      billingTerms: "Net 30"
    }
  });

  const luma = await prisma.client.create({
    data: {
      tenantId: tenant.id,
      ownerId: maya.id,
      name: "Luma Finance",
      industry: "Fintech",
      healthScore: 86,
      healthStatus: "Healthy",
      mrr: 32000,
      grossMargin: 49,
      renewalDate: new Date("2026-09-01"),
      billingTerms: "Net 15"
    }
  });

  const lead = await prisma.lead.create({
    data: {
      tenantId: tenant.id,
      company: "Nova Athletics",
      contactName: "Jordan Vale",
      email: "jordan@nova-athletics.example",
      source: "Partner",
      score: 91,
      status: "Qualified"
    }
  });

  await prisma.deal.create({
    data: {
      tenantId: tenant.id,
      leadId: lead.id,
      ownerId: maya.id,
      company: "Nova Athletics",
      stage: DealStatus.NEGOTIATION,
      value: 126000,
      probability: 76,
      expectedCloseDate: new Date("2026-04-19"),
      source: "Partner",
      serviceInterest: ["Social media", "Video production", "Email marketing"],
      proposalStatus: "Sent",
      nextStep: "Confirm phased retainer ramp",
      score: 91,
      proposals: {
        create: {
          title: "Nova Athletics Integrated Launch Retainer",
          status: "Sent",
          totalValue: 126000,
          validUntil: new Date("2026-04-25"),
          content: { packages: ["Launch strategy", "Social production", "Lifecycle email"] }
        }
      }
    }
  });

  const apexProject = await prisma.project.create({
    data: {
      tenantId: tenant.id,
      clientId: apex.id,
      ownerId: ava.id,
      name: "Industrial Website Relaunch",
      type: "Project",
      status: ProjectStatus.AT_RISK,
      serviceLine: "Web design",
      billingModel: BillingModel.FIXED_PROJECT,
      budget: 96000,
      estimatedHours: 710,
      actualHours: 622,
      actualCost: 65200,
      grossMargin: 31,
      startsAt: new Date("2026-02-03"),
      dueDate: new Date("2026-05-06")
    }
  });

  const solaceProject = await prisma.project.create({
    data: {
      tenantId: tenant.id,
      clientId: solace.id,
      ownerId: ava.id,
      name: "Q2 Retention Growth Engine",
      type: "Retainer",
      status: ProjectStatus.ACTIVE,
      serviceLine: "Email marketing",
      billingModel: BillingModel.RETAINER,
      budget: 73500,
      estimatedHours: 430,
      actualHours: 181,
      actualCost: 27600,
      grossMargin: 58,
      startsAt: new Date("2026-04-01"),
      dueDate: new Date("2026-06-30")
    }
  });

  const lumaProject = await prisma.project.create({
    data: {
      tenantId: tenant.id,
      clientId: luma.id,
      ownerId: maya.id,
      name: "Investor Trust Video Campaign",
      type: "Campaign",
      status: ProjectStatus.ACTIVE,
      serviceLine: "Video production",
      billingModel: BillingModel.MILESTONE,
      budget: 118000,
      estimatedHours: 560,
      actualHours: 296,
      actualCost: 50400,
      grossMargin: 46,
      startsAt: new Date("2026-03-10"),
      dueDate: new Date("2026-06-12")
    }
  });

  const deliverable = await prisma.deliverable.create({
    data: {
      projectId: apexProject.id,
      title: "Apex homepage wireframe",
      type: "UX proof",
      status: "Changes requested",
      dueDate: new Date("2026-04-14"),
      tasks: {
        create: [
          {
            projectId: apexProject.id,
            assigneeId: ava.id,
            title: "Build technical SEO redirect map",
            status: TaskStatus.IN_PROGRESS,
            priority: "High",
            dueDate: new Date("2026-04-16"),
            estimatedHours: 9,
            actualHours: 5.5,
            billable: true,
            tags: ["SEO", "Migration"]
          }
        ]
      }
    }
  });

  const approval = await prisma.approval.create({
    data: {
      deliverableId: deliverable.id,
      status: ApprovalStatus.CHANGES_REQUESTED,
      currentStep: "Internal UX revision",
      dueDate: new Date("2026-04-14"),
      isClientVisible: false,
      steps: {
        create: [
          { name: "Creative director", role: "Creative", sequence: 1, status: "Changes requested" },
          { name: "Account manager", role: "Account", sequence: 2, status: "Pending" },
          { name: "Client marketing lead", role: "Client", sequence: 3, status: "Pending" }
        ]
      },
      versions: {
        create: {
          version: 4,
          previewUrl: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80",
          notes: "Navigation hierarchy was approved. Hero content and proof hierarchy need revision."
        }
      }
    }
  });

  await prisma.comment.create({
    data: {
      proofVersionId: (await prisma.proofVersion.findFirstOrThrow({ where: { approvalId: approval.id } })).id,
      authorId: theo.id,
      body: "Move the proof point above the first CTA and reduce visual weight on partner logos.",
      isInternal: true
    }
  });

  await prisma.campaign.createMany({
    data: [
      {
        clientId: solace.id,
        projectId: solaceProject.id,
        name: "Glow Routine Launch",
        objective: "Increase repeat purchase rate by 18%",
        audience: "High-intent skincare buyers",
        channels: ["Meta", "Klaviyo", "TikTok"],
        budget: 42000,
        spend: 27300,
        roi: 3.8,
        kpiTargets: { repeatPurchaseRate: 18, roas: 3.4 },
        launchDate: new Date("2026-04-21")
      },
      {
        clientId: luma.id,
        projectId: lumaProject.id,
        name: "Trust Signals for High-Net-Worth Investors",
        objective: "Generate qualified consultation bookings",
        audience: "Accredited investors",
        channels: ["LinkedIn", "YouTube", "Landing page"],
        budget: 66000,
        spend: 31800,
        roi: 2.9,
        kpiTargets: { consultations: 64, cpl: 420 },
        launchDate: new Date("2026-05-03")
      }
    ]
  });

  await prisma.invoice.create({
    data: {
      clientId: apex.id,
      number: "INV-2026-039",
      status: InvoiceStatus.PARTIALLY_PAID,
      subtotal: 32000,
      tax: 0,
      total: 32000,
      collected: 16000,
      issuedAt: new Date("2026-03-02"),
      dueDate: new Date("2026-04-01"),
      items: {
        create: [{ description: "Website relaunch milestone 2", quantity: 1, unitPrice: 32000, total: 32000, serviceLine: "Web design" }]
      },
      payments: {
        create: [{ amount: 16000, method: "EFT", receivedAt: new Date("2026-03-25"), reference: "APX-25-03" }]
      }
    }
  });

  await prisma.invoice.create({
    data: {
      clientId: solace.id,
      number: "INV-2026-041",
      status: InvoiceStatus.PAID,
      subtotal: 24500,
      tax: 0,
      total: 24500,
      collected: 24500,
      issuedAt: new Date("2026-04-01"),
      dueDate: new Date("2026-04-10"),
      items: {
        create: [{ description: "April growth retainer", quantity: 1, unitPrice: 24500, total: 24500, serviceLine: "Email marketing" }]
      }
    }
  });

  await prisma.resourceAllocation.createMany({
    data: [
      { projectId: apexProject.id, userId: ava.id, weekStart: new Date("2026-04-13"), allocatedHours: 34, role: "Project management" },
      { projectId: lumaProject.id, userId: theo.id, weekStart: new Date("2026-04-13"), allocatedHours: 38, role: "Creative review" },
      { projectId: solaceProject.id, userId: daniel.id, weekStart: new Date("2026-04-13"), allocatedHours: 18, role: "Account strategy" }
    ]
  });

  await prisma.report.createMany({
    data: [
      {
        tenantId: tenant.id,
        clientId: solace.id,
        name: "Solace Growth Performance",
        audience: "Client",
        cadence: "Monthly",
        status: "Scheduled",
        definition: { sections: ["Campaign summary", "KPI movement", "Next month plan"] },
        nextRunAt: new Date("2026-04-30")
      },
      {
        tenantId: tenant.id,
        name: "Agency Executive Weekly",
        audience: "Executive",
        cadence: "Weekly",
        status: "Ready",
        definition: { sections: ["Revenue", "Margin", "Risk", "Capacity", "Approvals"] },
        nextRunAt: new Date("2026-04-17")
      }
    ]
  });

  await prisma.dashboard.create({
    data: {
      tenantId: tenant.id,
      name: "Owner Command Center",
      audience: "Executive",
      pinned: true,
      widgets: {
        create: [
          { type: "metric", title: "MRR", config: { metric: "mrr" }, position: { x: 0, y: 0, w: 3, h: 1 } },
          { type: "chart", title: "Revenue forecast", config: { chart: "forecast" }, position: { x: 3, y: 0, w: 6, h: 2 } },
          { type: "queue", title: "Operational risks", config: { source: "riskSignals" }, position: { x: 9, y: 0, w: 3, h: 2 } }
        ]
      }
    }
  });

  await prisma.automationRule.createMany({
    data: [
      {
        tenantId: tenant.id,
        name: "Deal won to onboarding launch",
        trigger: { event: "deal.stage.changed", to: "WON" },
        conditions: [{ field: "contract.status", op: "equals", value: "Signed" }],
        actions: [{ type: "create_onboarding" }, { type: "notify", role: "ACCOUNT_MANAGER" }],
        active: true,
        lastRunAt: new Date("2026-04-12")
      },
      {
        tenantId: tenant.id,
        name: "Low margin warning",
        trigger: { event: "project.margin.projected" },
        conditions: [{ field: "project.projectedMargin", op: "lt", value: 30 }],
        actions: [{ type: "notify", role: "OWNER" }, { type: "create_task", assignee: "PROJECT_MANAGER" }],
        active: true,
        lastRunAt: new Date("2026-04-13")
      }
    ]
  });

  await prisma.activityLog.createMany({
    data: [
      { tenantId: tenant.id, actorId: maya.id, action: "created executive dashboard", subjectType: "Dashboard", metadata: { dashboard: "Owner Command Center" } },
      { tenantId: tenant.id, actorId: ava.id, action: "flagged project margin risk", subjectType: "Project", subjectId: apexProject.id, metadata: { margin: 31 } },
      { tenantId: tenant.id, actorId: daniel.id, action: "updated client health", subjectType: "Client", subjectId: solace.id, metadata: { healthScore: 92 } }
    ]
  });

  console.log(`Seeded ${tenant.name} with ${deliveryTeam.name}, ${solace.name}, ${apex.name}, and ${luma.name}.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
