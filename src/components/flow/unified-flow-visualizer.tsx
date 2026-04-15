"use client";

import { motion } from "framer-motion";
import { 
  TrendingUp, 
  Users, 
  FolderKanban, 
  Clock, 
  DollarSign,
  FileCheck,
  BarChart3,
  Heart,
  RefreshCw,
  ArrowRight,
  Zap
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface FlowNode {
  id: string;
  name: string;
  icon: React.ElementType;
  color: string;
  health: "healthy" | "warning" | "blocked";
  isActive: boolean;
  metrics?: {
    value: string;
    label: string;
  };
}

interface UnifiedFlowVisualizerProps {
  className?: string;
}

const moduleConfig: Record<string, { icon: React.ElementType; color: string; bgColor: string }> = {
  crm: { icon: TrendingUp, color: "text-emerald-600", bgColor: "bg-emerald-500/10" },
  onboarding: { icon: RefreshCw, color: "text-blue-600", bgColor: "bg-blue-500/10" },
  projects: { icon: FolderKanban, color: "text-purple-600", bgColor: "bg-purple-500/10" },
  "team-hub": { icon: Users, color: "text-orange-600", bgColor: "bg-orange-500/10" },
  time: { icon: Clock, color: "text-cyan-600", bgColor: "bg-cyan-500/10" },
  finance: { icon: DollarSign, color: "text-yellow-600", bgColor: "bg-yellow-500/10" },
  approvals: { icon: FileCheck, color: "text-pink-600", bgColor: "bg-pink-500/10" },
  reporting: { icon: BarChart3, color: "text-indigo-600", bgColor: "bg-indigo-500/10" },
  clients: { icon: Heart, color: "text-rose-600", bgColor: "bg-rose-500/10" },
  "command-center": { icon: Zap, color: "text-primary", bgColor: "bg-primary/10" }
};

const flowOrder = [
  { id: "crm", name: "CRM", row: 0 },
  { id: "onboarding", name: "Onboarding", row: 1 },
  { id: "projects", name: "Projects", row: 1 },
  { id: "team-hub", name: "Tasks", row: 2 },
  { id: "time", name: "Time", row: 2 },
  { id: "finance", name: "Finance", row: 3 },
  { id: "approvals", name: "Approvals", row: 2 },
  { id: "reporting", name: "Reporting", row: 3 },
  { id: "clients", name: "Clients", row: 4 },
  { id: "command-center", name: "Dashboard", row: 4 }
];

const connections: Array<{ from: string; to: string; label: string }> = [
  { from: "crm", to: "onboarding", label: "Deal closed" },
  { from: "onboarding", to: "projects", label: "Start project" },
  { from: "projects", to: "team-hub", label: "Generate tasks" },
  { from: "team-hub", to: "time", label: "Track hours" },
  { from: "time", to: "finance", label: "Update cost" },
  { from: "finance", to: "command-center", label: "Refresh metrics" },
  { from: "projects", to: "approvals", label: "Deliverables" },
  { from: "approvals", to: "projects", label: "Speed" },
  { from: "projects", to: "reporting", label: "Milestones" },
  { from: "reporting", to: "clients", label: "Health signal" },
  { from: "clients", to: "crm", label: "Renewal" }
];

interface ModuleFlowCardProps {
  node: FlowNode;
}

function ModuleFlowCard({ node }: ModuleFlowCardProps) {
  const Icon = node.icon;
  const config = moduleConfig[node.id] || { icon: Zap, color: "text-muted-foreground", bgColor: "bg-muted" };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Card
        className={cn(
          "relative overflow-hidden transition-all duration-300",
          node.health === "blocked" && "border-destructive/50",
          node.health === "warning" && "border-warning/50"
        )}
      >
        <div className={cn("absolute inset-x-0 top-0 h-1", 
          node.health === "healthy" && "bg-emerald-500",
          node.health === "warning" && "bg-amber-500",
          node.health === "blocked" && "bg-destructive"
        )} />
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className={cn("rounded-lg p-2.5", config.bgColor)}>
              <Icon className={cn("h-5 w-5", config.color)} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{node.name}</p>
              {node.metrics && (
                <p className="text-xs text-muted-foreground">{node.metrics.value}</p>
              )}
            </div>
            <Badge
              variant={node.health === "healthy" ? "success" : node.health === "warning" ? "warning" : "danger"}
              className="text-xs"
            >
              {node.health}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function UnifiedFlowVisualizer({ className }: UnifiedFlowVisualizerProps) {
  const nodes: FlowNode[] = flowOrder.map((flow) => ({
    id: flow.id,
    name: flow.name,
    icon: moduleConfig[flow.id]?.icon || Zap,
    color: moduleConfig[flow.id]?.color || "text-muted-foreground",
    health: Math.random() > 0.15 ? "healthy" : Math.random() > 0.5 ? "warning" : "blocked",
    isActive: true
  }));

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="h-5 w-5 text-primary" />
          Unified Business Flow
        </CardTitle>
        <CardDescription>
          Connected modules with real-time data flow. All modules share a single source of truth.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent opacity-50" />
          
          <div className="relative grid grid-cols-5 gap-3">
            {flowOrder.map((flow, index) => {
              const node = nodes.find((n) => n.id === flow.id);
              if (!node) return null;
              
              return (
                <div key={flow.id} className="col-span-1">
                  <ModuleFlowCard node={node} />
                  {index < flowOrder.length - 1 && (
                    <div className="flex justify-center py-1">
                      <ArrowRight className="h-3 w-3 text-muted-foreground/50" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-6 border-t pt-4">
            <p className="text-xs font-medium text-muted-foreground mb-3">Active Data Flows</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {connections.filter((c) => c.from !== c.to).slice(0, 8).map((conn, i) => (
                <motion.div
                  key={`${conn.from}-${conn.to}`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-2 rounded-md bg-muted/50 px-2 py-1.5 text-xs"
                >
                  <span className="font-medium capitalize">{conn.from}</span>
                  <ArrowRight className="h-3 w-3 text-muted-foreground" />
                  <span className="font-medium capitalize">{conn.to}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

interface FlowHealthDashboardProps {
  metrics: {
    overallHealth: number;
    connectedRevenue: number;
    renewalRiskRevenue: number;
    blockedConnections: number;
    activeConnections: number;
  };
}

export function FlowHealthDashboard({ metrics }: FlowHealthDashboardProps) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{metrics.overallHealth}%</div>
            <p className="text-xs text-muted-foreground">Flow Health</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-emerald-600">
              ${(metrics.connectedRevenue / 1000).toFixed(0)}K
            </div>
            <p className="text-xs text-muted-foreground">Connected MRR</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-amber-600">
              ${(metrics.renewalRiskRevenue / 1000).toFixed(0)}K
            </div>
            <p className="text-xs text-muted-foreground">Renewal Risk</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{metrics.activeConnections}</div>
            <p className="text-xs text-muted-foreground">Active Links</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-destructive">{metrics.blockedConnections}</div>
            <p className="text-xs text-muted-foreground">Blocked</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

interface CrossModuleTimelineProps {
  clientName: string;
  stages: Array<{
    name: string;
    status: "complete" | "active" | "pending";
    date?: string;
    metrics?: { label: string; value: string };
  }>;
}

export function CrossModuleTimeline({ clientName, stages }: CrossModuleTimelineProps) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{clientName}</CardTitle>
        <CardDescription>Deal to Renewal Flow</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />
          
          <div className="space-y-4">
            {stages.map((stage, index) => (
              <motion.div
                key={stage.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative flex items-start gap-4 pl-10"
              >
                <div
                  className={cn(
                    "absolute left-2.5 top-1 h-3 w-3 rounded-full border-2",
                    stage.status === "complete" && "bg-emerald-500 border-emerald-500",
                    stage.status === "active" && "bg-primary border-primary animate-pulse",
                    stage.status === "pending" && "bg-muted border-muted-foreground"
                  )}
                />
                <div className="flex-1 min-w-0">
                  <p className={cn(
                    "text-sm font-medium",
                    stage.status === "pending" && "text-muted-foreground"
                  )}>
                    {stage.name}
                  </p>
                  {stage.date && (
                    <p className="text-xs text-muted-foreground">{stage.date}</p>
                  )}
                  {stage.metrics && (
                    <Badge variant="outline" className="mt-1 text-xs">
                      {stage.metrics.label}: {stage.metrics.value}
                    </Badge>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
