"use client";

import Link from "next/link";
import { ArrowRight, BadgeDollarSign, ShieldAlert, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { ExecutiveIntelligence } from "@/lib/intelligence-engine";
import { formatCurrency } from "@/lib/utils";

const categoryVariant = {
  Profitability: "warning",
  Approvals: "warning",
  Capacity: "danger",
  Cash: "danger",
  Retention: "danger",
  Growth: "success"
} as const;

export function ExecutiveAttentionPanel({ intelligence }: { intelligence: ExecutiveIntelligence }) {
  return (
    <Card className="col-span-12 border-primary/30 bg-card/95">
      <CardHeader className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <CardTitle className="flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-primary" />
            What Needs Attention Now
          </CardTitle>
          <CardDescription>
            Priority engine ranked by impact, urgency, financial exposure, client risk, and growth upside.
          </CardDescription>
        </div>
        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div className="rounded-lg border bg-background px-3 py-2">
            <p className="font-semibold">{intelligence.riskCount}</p>
            <p className="text-muted-foreground">risks</p>
          </div>
          <div className="rounded-lg border bg-background px-3 py-2">
            <p className="font-semibold">{intelligence.opportunityCount}</p>
            <p className="text-muted-foreground">plays</p>
          </div>
          <div className="rounded-lg border bg-background px-3 py-2">
            <p className="font-semibold">{formatCurrency(intelligence.totalFinancialImpact)}</p>
            <p className="text-muted-foreground">impact</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <AnimatePresence initial={false}>
          {intelligence.topActions.map((action) => (
            <motion.div
              key={action.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="rounded-lg border bg-background p-4"
            >
              <div className="flex flex-col gap-3 xl:flex-row xl:items-start xl:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={action.type === "risk" ? "danger" : "success"}>#{action.rank}</Badge>
                    <Badge variant={categoryVariant[action.category]}>{action.category}</Badge>
                    <Badge variant={action.impactLabel === "Critical" ? "danger" : action.impactLabel === "High" ? "warning" : "outline"}>
                      {action.impactLabel} impact
                    </Badge>
                  </div>
                  <h3 className="mt-3 text-base font-semibold">{action.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">Why it matters: </span>
                    {action.whyItMatters}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">Suggested action: </span>
                    {action.suggestedAction}
                  </p>
                </div>
                <div className="flex shrink-0 flex-col gap-2 rounded-lg border bg-card p-3 xl:w-56">
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    {action.type === "risk" ? <BadgeDollarSign className="h-4 w-4 text-red-400" /> : <Sparkles className="h-4 w-4 text-emerald-300" />}
                    {formatCurrency(action.financialImpact)}
                  </div>
                  <p className="text-xs text-muted-foreground">Estimated financial impact</p>
                  <Button asChild size="sm" className="mt-2">
                    <Link href={action.href}>
                      {action.cta}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}
