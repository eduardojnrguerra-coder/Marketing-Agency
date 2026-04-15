"use client";

import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  label: string;
  value: string;
  change?: string;
  trend?: "up" | "down" | "neutral";
  icon: LucideIcon;
  detail: string;
  highlight?: boolean;
  animationDelay?: number;
}

export function MetricCard({ label, value, change, trend = "neutral", icon: Icon, detail, highlight = false, animationDelay = 0 }: MetricCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: animationDelay, duration: 0.3 }}
    >
      <Card className={cn(
        "overflow-hidden transition-all duration-300",
        highlight && "ring-2 ring-primary/50 shadow-lg shadow-primary/10"
      )}>
        <CardContent className="p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium uppercase text-muted-foreground">{label}</p>
              <motion.p
                key={`${label}-${value}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, ease: "easeOut" }}
                className="mt-2 text-2xl font-semibold tracking-normal"
              >
                {value}
              </motion.p>
            </div>
            <motion.div 
              className="rounded-lg bg-primary/12 p-2 text-primary"
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <Icon className="h-4 w-4" />
            </motion.div>
          </div>
          <div className="mt-4 flex items-center justify-between gap-2">
            <p className="min-w-0 text-xs text-muted-foreground">{detail}</p>
            {change ? (
              <motion.span
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-xs font-medium",
                  trend === "up" && "bg-emerald-500/12 text-emerald-600 dark:text-emerald-300",
                  trend === "down" && "bg-red-500/12 text-red-600 dark:text-red-300",
                  trend === "neutral" && "bg-muted text-muted-foreground"
                )}
              >
                {trend === "down" ? <ArrowDownRight className="h-3 w-3" /> : <ArrowUpRight className="h-3 w-3" />}
                {change}
              </motion.span>
            ) : null}
          </div>
        </CardContent>
        {highlight && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.3, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 pointer-events-none border-2 border-primary rounded-lg"
          />
        )}
      </Card>
    </motion.div>
  );
}
