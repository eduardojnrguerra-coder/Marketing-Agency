import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface PageHeaderProps {
  title: string;
  eyebrow: string;
  description: string;
  icon: LucideIcon;
  primaryAction?: ReactNode;
  secondaryAction?: string;
  badge?: string;
}

export function PageHeader({ title, eyebrow, description, icon: Icon, primaryAction, secondaryAction, badge }: PageHeaderProps) {
  return (
    <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-3xl">
        <div className="mb-3 flex items-center gap-2">
          <span className="rounded-xl bg-primary/12 p-2.5">
            <Icon className="h-5 w-5 text-primary" />
          </span>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{eyebrow}</p>
          {badge ? <Badge variant="secondary">{badge}</Badge> : null}
        </div>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground max-w-2xl">{description}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {secondaryAction ? <Button variant="outline">{secondaryAction}</Button> : null}
        {primaryAction}
      </div>
    </div>
  );
}
