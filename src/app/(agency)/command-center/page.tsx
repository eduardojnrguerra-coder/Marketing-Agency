"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BadgeDollarSign,
  Banknote,
  BarChart3,
  Clock3,
  FolderKanban,
  HeartPulse,
  LineChart,
  ShieldAlert,
  TrendingUp,
  Activity,
  ChevronRight,
  Play,
  Pause,
  ExternalLink,
  AlertTriangle,
  Zap,
  Eye
} from "lucide-react";
import { PageHeader } from "@/components/modules/page-header";
import { MetricCard } from "@/components/dashboard/metric-card";
import { ExecutiveCharts } from "@/components/dashboard/executive-charts";
import { RiskList } from "@/components/dashboard/risk-list";
import { ActivityStream } from "@/components/dashboard/activity-stream";
import { ClientHealthGrid } from "@/components/dashboard/client-health-grid";
import { SystemThinkingPanel } from "@/components/dashboard/system-thinking-panel";
import { ExecutiveAttentionPanel } from "@/components/dashboard/executive-attention-panel";
import { UnifiedBusinessFlowPanel } from "@/components/dashboard/unified-business-flow-panel";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLiveMode } from "@/components/simulation/live-mode-provider";
import { generateExecutiveIntelligence } from "@/lib/intelligence-engine";
import { formatCurrency, formatPercent, cn } from "@/lib/utils";

type ViewMode = "overview" | "revenue" | "delivery" | "operations";

export default function CommandCenterPage() {
  const { liveMode, state, toggleLiveMode, stepSimulation } = useLiveMode();
  const { executiveMetrics } = state;
  const intelligence = useMemo(() => generateExecutiveIntelligence(state), [state]);
  const [viewMode, setViewMode] = useState<ViewMode>("overview");
  const [selectedInsight, setSelectedInsight] = useState<number | null>(null);

  return (
    <div>
      <PageHeader
        title="Executive Command Center"
        eyebrow="Agency Dashboard"
        description="Real-time visibility into revenue, delivery, client health, and operational performance."
        icon={LineChart}
        primaryAction={
          <div className="flex items-center gap-2">
            <Badge variant={liveMode ? "success" : "outline"} className="gap-1.5">
              {liveMode ? (
                <>
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  Live
                </>
              ) : (
                "Static"
              )}
            </Badge>
          </div>
        }
      />

      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2 rounded-lg border bg-card p-1">
          {(["overview", "revenue", "delivery", "operations"] as ViewMode[]).map((mode) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={cn(
                "rounded-md px-4 py-2 text-sm font-medium transition-all",
                viewMode === mode
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              {mode.charAt(0).toUpperCase() + mode.slice(1)}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant={liveMode ? "secondary" : "default"}
            size="sm"
            onClick={toggleLiveMode}
            className="gap-1.5"
          >
            {liveMode ? (
              <>
                <Pause className="h-4 w-4" />
                Pause
              </>
            ) : (
              <>
                <Play className="h-4 w-4" />
                Go Live
              </>
            )}
          </Button>
          {liveMode && (
            <Button variant="outline" size="sm" onClick={stepSimulation} className="gap-1.5">
              <ChevronRight className="h-4 w-4" />
              Step
            </Button>
          )}
        </div>
      </div>

      {liveMode && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 rounded-lg border border-primary/20 bg-primary/5 p-4"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-primary/20 p-2">
                <Activity className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="font-medium">Simulation Running</p>
                <p className="text-sm text-muted-foreground">
                  Day {state.tick} • {state.simulationDate}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Badge variant="outline">{state.clients.length} clients</Badge>
                <Badge variant="outline">{state.deals.length} deals</Badge>
                <Badge variant="outline">{state.projects.length} projects</Badge>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Monthly Recurring Revenue"
          value={formatCurrency(executiveMetrics.mrr)}
          change="+8.4%"
          trend="up"
          icon={BadgeDollarSign}
          detail="Active retainer revenue"
          highlight={viewMode === "revenue"}
          animationDelay={0}
        />
        <MetricCard
          label="Sales Pipeline"
          value={formatCurrency(executiveMetrics.pipelineValue)}
          change={formatCurrency(executiveMetrics.weightedPipeline)}
          trend="up"
          icon={BarChart3}
          detail="Weighted opportunity"
          highlight={viewMode === "revenue"}
          animationDelay={0.05}
        />
        <MetricCard
          label="Revenue Collected"
          value={`${formatCurrency(executiveMetrics.collected)}`}
          change={`of ${formatCurrency(executiveMetrics.billed)} billed`}
          trend="neutral"
          icon={Banknote}
          detail="Collections this period"
          highlight={viewMode === "revenue"}
          animationDelay={0.1}
        />
        <MetricCard
          label="Team Utilization"
          value={formatPercent(executiveMetrics.utilization)}
          change={executiveMetrics.utilization > 95 ? "Overbooked" : "Healthy"}
          trend={executiveMetrics.utilization > 95 ? "down" : "up"}
          icon={Clock3}
          detail="Average capacity"
          highlight={viewMode === "operations"}
          animationDelay={0.15}
        />
        <MetricCard
          label="Client Margin"
          value={formatPercent(executiveMetrics.averageClientMargin)}
          change={executiveMetrics.averageClientMargin >= 40 ? "Healthy" : "Needs attention"}
          trend={executiveMetrics.averageClientMargin >= 40 ? "up" : "down"}
          icon={HeartPulse}
          detail="Portfolio average"
          highlight={viewMode === "delivery"}
          animationDelay={0.2}
        />
        <MetricCard
          label="Pending Approvals"
          value={String(executiveMetrics.openApprovals)}
          change={executiveMetrics.openApprovals > 5 ? "Bottleneck alert" : "Normal"}
          trend={executiveMetrics.openApprovals > 5 ? "down" : "up"}
          icon={ShieldAlert}
          detail="Awaiting review"
          highlight={viewMode === "delivery"}
          animationDelay={0.25}
        />
        <MetricCard
          label="Deals Won"
          value={String(executiveMetrics.dealsWonThisMonth)}
          change="This month"
          trend="up"
          icon={FolderKanban}
          detail="Closed won deals"
          highlight={viewMode === "revenue"}
          animationDelay={0.3}
        />
        <MetricCard
          label="Projected Revenue"
          value={formatCurrency(executiveMetrics.projectedRevenue)}
          change="Next 90 days"
          trend="up"
          icon={LineChart}
          detail="Forecast from pipeline"
          highlight={viewMode === "revenue"}
          animationDelay={0.35}
        />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <ExecutiveAttentionPanel intelligence={intelligence} />
          <UnifiedBusinessFlowPanel flow={state.businessFlow} />
        </div>
        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Zap className="h-4 w-4 text-amber-500" />
                AI Recommendations
              </CardTitle>
              <CardDescription>Prioritized actions based on your data</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {intelligence.topActions.slice(0, 4).map((action, index) => (
                <motion.button
                  key={action.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setSelectedInsight(selectedInsight === index ? null : index)}
                  className={cn(
                    "w-full rounded-lg border p-3 text-left transition-all",
                    selectedInsight === index
                      ? "border-primary/50 bg-primary/5"
                      : "border-border hover:border-primary/30 hover:bg-muted/50"
                  )}
                >
                  <div className="flex items-start gap-3">
                    <div className={cn(
                      "mt-0.5 rounded-lg p-1.5",
                      action.type === "risk" ? "bg-red-500/10" : "bg-emerald-500/10"
                    )}>
                      {action.type === "risk" ? (
                        <AlertTriangle className="h-4 w-4 text-red-600" />
                      ) : (
                        <TrendingUp className="h-4 w-4 text-emerald-600" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{action.title}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {formatCurrency(action.financialImpact)} impact
                      </p>
                    </div>
                    <Badge
                      variant={action.impactLabel === "Critical" ? "danger" : action.impactLabel === "High" ? "warning" : "outline"}
                      className="shrink-0"
                    >
                      {action.impactLabel}
                    </Badge>
                  </div>
                  <AnimatePresence>
                    {selectedInsight === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="mt-3 pt-3 border-t"
                      >
                        <p className="text-xs text-muted-foreground mb-2">{action.whyItMatters}</p>
                        <p className="text-xs font-medium">{action.suggestedAction}</p>
                        <Button size="sm" variant="outline" className="mt-2 w-full gap-1.5" asChild>
                          <a href={action.href}>
                            <Eye className="h-3 w-3" />
                            Take Action
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </Button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              ))}
            </CardContent>
          </Card>

          <ActivityStream activities={state.activities} />
        </div>
      </div>

      <div className="mt-8">
        <ClientHealthGrid clients={state.clients} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <ExecutiveCharts data={state.chartData} />
        <div className="space-y-6">
          <RiskList risks={state.risks} />
          <SystemThinkingPanel thoughts={state.systemThoughts} liveMode={liveMode} simulationDate={state.simulationDate} />
        </div>
      </div>
    </div>
  );
}
