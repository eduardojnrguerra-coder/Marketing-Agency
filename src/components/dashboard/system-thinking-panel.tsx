"use client";

import { BrainCircuit, CircleDot } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { SystemThought } from "@/lib/simulation-engine";
import { cn } from "@/lib/utils";

const severityVariant = {
  info: "outline",
  success: "success",
  warning: "warning",
  critical: "danger"
} as const;

export function SystemThinkingPanel({ thoughts, liveMode, simulationDate }: { thoughts: SystemThought[]; liveMode: boolean; simulationDate: string }) {
  return (
    <Card className="col-span-12">
      <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <CardTitle className="flex items-center gap-2">
            <BrainCircuit className="h-4 w-4 text-primary" />
            Live System Thinking
          </CardTitle>
          <CardDescription>
            The simulator explains why risks, margins, health, workload, and approvals are changing.
          </CardDescription>
        </div>
        <Badge variant={liveMode ? "success" : "outline"}>{liveMode ? `Simulating ${simulationDate}` : "Static baseline"}</Badge>
      </CardHeader>
      <CardContent className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence initial={false}>
          {thoughts.map((thought) => (
            <motion.div
              key={thought.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              className="rounded-lg border bg-background p-3"
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className={cn(
                    "inline-flex items-center gap-2 text-xs font-medium",
                    thought.severity === "critical" && "text-red-400",
                    thought.severity === "warning" && "text-amber-300",
                    thought.severity === "success" && "text-emerald-300",
                    thought.severity === "info" && "text-muted-foreground"
                  )}
                >
                  <CircleDot className="h-3 w-3" />
                  {thought.createdAt}
                </span>
                <Badge variant={severityVariant[thought.severity]}>{thought.severity}</Badge>
              </div>
              <p className="mt-3 text-sm leading-5">{thought.message}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}
