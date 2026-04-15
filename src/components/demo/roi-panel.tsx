"use client";

import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, Zap, DollarSign, X, ChevronUp, Check } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useDemo } from "./demo-context";
import { roiData, scenarios } from "./demo-data";

const iconMap = {
  TrendingUp,
  Zap,
  DollarSign,
};

export function ROIPanel() {
  const { state, toggleROIPanel } = useDemo();
  const scenarioData = scenarios[state.scenario];

  if (!state.showROIPanel) return null;

  const metrics = [
    {
      ...roiData.revenue,
      improvement: scenarioData.keyMetrics.after.revenue - scenarioData.keyMetrics.before.revenue,
      improvementPercent: Math.round(
        ((scenarioData.keyMetrics.after.revenue - scenarioData.keyMetrics.before.revenue) /
          scenarioData.keyMetrics.before.revenue) *
          100
      ),
    },
    {
      ...roiData.efficiency,
      improvement: -(scenarioData.keyMetrics.before.hoursWastedPerWeek - scenarioData.keyMetrics.after.hoursWastedPerWeek),
      improvementPercent: Math.round(
        ((scenarioData.keyMetrics.before.hoursWastedPerWeek - scenarioData.keyMetrics.after.hoursWastedPerWeek) /
          scenarioData.keyMetrics.before.hoursWastedPerWeek) *
          100
      ),
    },
    {
      ...roiData.profit,
      improvement: scenarioData.keyMetrics.after.margin - scenarioData.keyMetrics.before.margin,
      improvementPercent: scenarioData.keyMetrics.after.margin - scenarioData.keyMetrics.before.margin,
    },
  ];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 100 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="fixed right-0 top-20 z-30 w-96"
      >
        <Card className="shadow-xl shadow-primary/10">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-lg">
                <TrendingUp className="h-5 w-5 text-primary" />
                Your ROI Potential
              </CardTitle>
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={toggleROIPanel}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              Based on {scenarios[state.scenario].name} agencies
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            {metrics.map((metric, index) => {
              const Icon = iconMap[metric.icon as keyof typeof iconMap];
              return (
                <motion.div
                  key={metric.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.2 }}
                  className="rounded-lg border bg-gradient-to-br from-primary/5 to-transparent p-4"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-primary/10 p-2">
                        <Icon className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{metric.title}</p>
                        <p className="text-xs text-muted-foreground">{metric.description}</p>
                      </div>
                    </div>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: index * 0.1 + 0.4, type: "spring" }}
                      className="text-right"
                    >
                      <p className="text-2xl font-bold text-primary">
                        {index === 0 && "+"}
                        {index === 1 && "-"}
                        {metric.improvementPercent}
                        {index === 2 && "pts"}
                        {index !== 2 && "%"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {index === 1 ? "less time" : "average"}
                      </p>
                    </motion.div>
                  </div>

                  <div className="mt-3 space-y-2">
                    {metric.proofPoints.map((point, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs">
                        <Check className="mt-0.5 h-3 w-3 shrink-0 text-emerald-600" />
                        <span className="text-muted-foreground">{point}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="rounded-lg bg-accent/10 p-3"
            >
              <p className="text-xs font-medium text-accent">
                Most agencies see full ROI within 60 days
              </p>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>
    </AnimatePresence>
  );
}

export function MiniROIPanel() {
  const { state, toggleROIPanel } = useDemo();

  if (!state.isGuidedMode) return null;

  const metrics = [
    {
      label: "Revenue",
      value: "+47%",
      color: "text-emerald-600",
    },
    {
      label: "Margin",
      value: "+18pts",
      color: "text-emerald-600",
    },
    {
      label: "Time Saved",
      value: "14hrs/wk",
      color: "text-primary",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed left-1/2 top-20 z-30 -translate-x-1/2"
    >
      <Card className="shadow-lg">
        <CardContent className="flex items-center gap-6 px-4 py-2">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-primary" />
            <span className="text-xs font-medium">Live Demo ROI:</span>
          </div>
          {metrics.map((metric) => (
            <div key={metric.label} className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">{metric.label}:</span>
              <span className={`text-sm font-bold ${metric.color}`}>{metric.value}</span>
            </div>
          ))}
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleROIPanel}
            className="h-7 gap-1 text-xs"
          >
            <ChevronUp className="h-3 w-3" />
            Details
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
