import { z } from "zod";

export const requestFormSchema = z.object({
  client: z.string().min(2, "Choose the client or brand."),
  serviceType: z.enum(["Social media", "Paid ads", "Branding", "Web design", "SEO", "Email marketing", "Video production", "Strategy"]),
  title: z.string().min(4, "Use a clear request title."),
  objective: z.string().min(12, "Describe the business outcome."),
  priority: z.enum(["Low", "Medium", "High", "Urgent"]),
  dueDate: z.string().min(1, "Select a due date."),
  assetsReady: z.boolean(),
  approvalPath: z.enum(["Internal only", "Internal then client", "Client direct", "Executive review"]),
  budgetSensitivity: z.enum(["Within retainer", "Billable change", "Needs quote", "Unknown"]),
  details: z.string().min(20, "Add enough detail for triage.")
});

export type RequestFormInput = z.infer<typeof requestFormSchema>;

export const dealSchema = z.object({
  company: z.string().min(2),
  stage: z.string().min(2),
  value: z.coerce.number().positive(),
  probability: z.coerce.number().min(0).max(100),
  expectedCloseDate: z.string(),
  owner: z.string(),
  serviceInterest: z.array(z.string()).min(1)
});

export const timeEntrySchema = z.object({
  taskId: z.string(),
  clientId: z.string(),
  serviceLine: z.string(),
  minutes: z.coerce.number().min(1),
  billable: z.boolean(),
  notes: z.string().optional()
});

export const approvalDecisionSchema = z.object({
  approvalId: z.string(),
  decision: z.enum(["Approved", "Changes requested", "Rejected"]),
  comment: z.string().min(3)
});

