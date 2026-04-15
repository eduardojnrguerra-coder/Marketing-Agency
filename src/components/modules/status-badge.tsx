import { Badge, type BadgeProps } from "@/components/ui/badge";

export function StatusBadge({ status }: { status: string }) {
  const normalized = status.toLowerCase();
  let variant: BadgeProps["variant"] = "outline";

  if (["active", "healthy", "excellent", "approved", "paid", "ready", "scheduled", "done"].some((value) => normalized.includes(value))) {
    variant = "success";
  }

  if (["watch", "review", "partially", "draft", "in progress", "sent"].some((value) => normalized.includes(value))) {
    variant = "warning";
  }

  if (["risk", "blocked", "overdue", "changes", "critical", "rejected", "urgent"].some((value) => normalized.includes(value))) {
    variant = "danger";
  }

  return <Badge variant={variant}>{status}</Badge>;
}

