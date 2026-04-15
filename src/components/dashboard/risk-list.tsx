"use client";

import { AlertTriangle } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { RiskSignal } from "@/lib/types";

const variants = {
  Low: "outline",
  Medium: "warning",
  High: "warning",
  Critical: "danger"
} as const;

export function RiskList({ risks }: { risks: RiskSignal[] }) {
  return (
    <Card className="col-span-12 lg:col-span-5">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-amber-400" />
          Proactive Risk Queue
        </CardTitle>
        <CardDescription>Signals surfaced before they become client or margin fires.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <AnimatePresence initial={false}>
        {risks.map((risk) => (
          <motion.div
            key={risk.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="rounded-lg border bg-background p-3"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold">{risk.title}</p>
              <Badge variant={variants[risk.severity]}>{risk.severity}</Badge>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{risk.detail}</p>
            <p className="mt-3 text-xs font-medium text-primary">Next action: {risk.recommendedAction}</p>
          </motion.div>
        ))}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}
