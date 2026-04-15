"use client";

import Link from "next/link";
import { ArrowRight, Workflow } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { UnifiedBusinessFlow } from "@/lib/business-flow-engine";
import { formatCurrency } from "@/lib/utils";

const statusVariant = {
  Healthy: "success",
  Watch: "warning",
  Blocked: "danger",
  "At risk": "danger",
  Complete: "success"
} as const;

export function UnifiedBusinessFlowPanel({ flow }: { flow: UnifiedBusinessFlow }) {
  return (
    <Card className="col-span-12">
      <CardHeader className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <CardTitle className="flex items-center gap-2">
            <Workflow className="h-5 w-5 text-primary" />
            Unified Business Flow
          </CardTitle>
          <CardDescription>
            Closed deals create onboarding, onboarding creates projects, projects create tasks, time changes profitability, and delivery signals roll into reporting, health, and renewal.
          </CardDescription>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge variant={flow.blockedCount ? "danger" : "success"}>{flow.blockedCount} blocked links</Badge>
          <Badge variant="outline">{formatCurrency(flow.connectedRevenue)} connected MRR</Badge>
          <Badge variant={flow.renewalRevenueAtRisk ? "warning" : "success"}>{formatCurrency(flow.renewalRevenueAtRisk)} renewal risk</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {flow.items.map((item) => (
            <div key={item.id} className="rounded-lg border bg-background p-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase text-muted-foreground">{item.stage}</p>
                  <h3 className="mt-1 text-sm font-semibold">{item.title}</h3>
                </div>
                <Badge variant={statusVariant[item.status]}>{item.status}</Badge>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{item.description}</p>
              <p className="mt-2 text-xs font-medium text-primary">{item.impact}</p>
              <Button asChild variant="ghost" size="sm" className="mt-3 px-0">
                <Link href={item.href}>
                  Open linked module
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
