"use client";

import { motion, AnimatePresence } from "framer-motion";
import { 
  TrendingUp, 
  Clock, 
  DollarSign,
  Heart,
  ArrowRight,
  Check,
  AlertTriangle,
  Minus,
  Sparkles
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export interface CascadeStage {
  id: string;
  name: string;
  icon: React.ElementType;
  description: string;
  status: "pending" | "active" | "complete" | "blocked";
  metrics?: {
    value: string;
    label: string;
  };
  children?: CascadeStage[];
}

interface DealToRenewalCascadeProps {
  clientName: string;
  stages: CascadeStage[];
  onStageClick?: (stageId: string) => void;
}

export function DealToRenewalCascade({ clientName, stages, onStageClick }: DealToRenewalCascadeProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              {clientName} - Full Lifecycle
            </CardTitle>
            <CardDescription>
              Complete flow from deal closed to renewal
            </CardDescription>
          </div>
          <Badge variant="outline" className="capitalize">
            {stages.find((s) => s.status === "active")?.name || "Unknown"} Active
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="relative">
          {stages.map((stage, index) => (
            <motion.div
              key={stage.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <CascadeStageCard 
                stage={stage} 
                isLast={index === stages.length - 1}
                onClick={() => onStageClick?.(stage.id)}
              />
              
              {index < stages.length - 1 && (
                <div className="flex justify-center py-2">
                  <motion.div
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ delay: index * 0.1 + 0.2 }}
                    className="h-6 w-0.5 bg-border"
                  />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

interface CascadeStageCardProps {
  stage: CascadeStage;
  isLast: boolean;
  onClick?: () => void;
}

function CascadeStageCard({ stage, isLast, onClick }: CascadeStageCardProps) {
  const Icon = stage.icon;
  
  const statusConfig = {
    pending: {
      icon: Minus,
      color: "text-muted-foreground",
      bgColor: "bg-muted",
      borderColor: "border-border"
    },
    active: {
      icon: Sparkles,
      color: "text-primary",
      bgColor: "bg-primary/10",
      borderColor: "border-primary"
    },
    complete: {
      icon: Check,
      color: "text-emerald-600",
      bgColor: "bg-emerald-500/10",
      borderColor: "border-emerald-500"
    },
    blocked: {
      icon: AlertTriangle,
      color: "text-destructive",
      bgColor: "bg-destructive/10",
      borderColor: "border-destructive"
    }
  };

  const config = statusConfig[stage.status];
  const StatusIcon = config.icon;

  return (
    <motion.button
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      onClick={onClick}
      className={cn(
        "w-full rounded-lg border-2 p-4 text-left transition-all",
        config.borderColor,
        config.bgColor,
        "hover:shadow-md"
      )}
    >
      <div className="flex items-start gap-4">
        <div className={cn("rounded-lg p-2.5", config.bgColor)}>
          <Icon className={cn("h-5 w-5", config.color)} />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">{stage.name}</h3>
            <Badge variant="outline" className={cn(
              "text-xs capitalize",
              stage.status === "complete" && "text-emerald-600 border-emerald-300",
              stage.status === "active" && "text-primary border-primary/50",
              stage.status === "blocked" && "text-destructive border-destructive/50",
              stage.status === "pending" && "text-muted-foreground"
            )}>
              <StatusIcon className="h-3 w-3 mr-1" />
              {stage.status}
            </Badge>
          </div>
          
          <p className="mt-1 text-sm text-muted-foreground">{stage.description}</p>
          
          {stage.metrics && (
            <div className="mt-2 flex items-center gap-2">
              <Badge variant="secondary" className="text-xs">
                {stage.metrics.label}: {stage.metrics.value}
              </Badge>
            </div>
          )}
        </div>
        
        {!isLast && <ArrowRight className="h-5 w-5 text-muted-foreground/50" />}
      </div>

      {stage.children && stage.children.length > 0 && (
        <div className="mt-4 pl-12 space-y-2">
          {stage.children.map((child) => (
            <div key={child.id} className="flex items-center gap-2 text-sm">
              <div className={cn(
                "h-2 w-2 rounded-full",
                child.status === "complete" && "bg-emerald-500",
                child.status === "active" && "bg-primary animate-pulse",
                child.status === "pending" && "bg-muted"
              )} />
              <span className="text-muted-foreground">{child.name}</span>
              {child.metrics && (
                <Badge variant="outline" className="text-xs ml-auto">
                  {child.metrics.value}
                </Badge>
              )}
            </div>
          ))}
        </div>
      )}
    </motion.button>
  );
}

interface FlowMetricsPanelProps {
  metrics: {
    revenueGrowth: number;
    marginImprovement: number;
    efficiencyGain: number;
    clientRetention: number;
  };
}

export function FlowMetricsPanel({ metrics }: FlowMetricsPanelProps) {
  return (
    <div className="grid gap-4 md:grid-cols-4">
      <MetricTile
        label="Revenue"
        value={`+${metrics.revenueGrowth}%`}
        icon={TrendingUp}
        color="text-emerald-600"
        description="Connected flow impact"
      />
      <MetricTile
        label="Margin"
        value={`+${metrics.marginImprovement}pts`}
        icon={DollarSign}
        color="text-emerald-600"
        description="Profitability improvement"
      />
      <MetricTile
        label="Efficiency"
        value={`+${metrics.efficiencyGain}%`}
        icon={Clock}
        color="text-primary"
        description="Time saved"
      />
      <MetricTile
        label="Retention"
        value={`${metrics.clientRetention}%`}
        icon={Heart}
        color="text-pink-600"
        description="Client retention rate"
      />
    </div>
  );
}

interface MetricTileProps {
  label: string;
  value: string;
  icon: React.ElementType;
  color: string;
  description: string;
}

function MetricTile({ label, value, icon: Icon, color, description }: MetricTileProps) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center gap-3">
          <div className={cn("rounded-lg p-2 bg-muted")}>
            <Icon className={cn("h-5 w-5", color)} />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">{label}</p>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn("text-xl font-bold", color)}
            >
              {value}
            </motion.p>
          </div>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}

interface DataFlowIndicatorProps {
  from: string;
  to: string;
  data: Record<string, unknown>;
  isActive?: boolean;
}

export function DataFlowIndicator({ from, to, data, isActive = true }: DataFlowIndicatorProps) {
  const dataKeys = Object.keys(data);
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn(
        "rounded-lg border p-3 transition-all",
        isActive ? "border-primary/30 bg-primary/5" : "border-border bg-muted/50"
      )}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-xs capitalize">{from}</Badge>
          <ArrowRight className="h-3 w-3 text-muted-foreground" />
          <Badge variant="outline" className="text-xs capitalize">{to}</Badge>
        </div>
        {isActive && (
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="h-2 w-2 rounded-full bg-primary"
          />
        )}
      </div>
      
      <AnimatePresence mode="wait">
        {isActive && dataKeys.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-1"
          >
            {dataKeys.slice(0, 3).map((key) => (
              <div key={key} className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                <span className="font-medium">
                  {typeof data[key] === 'number' 
                    ? data[key].toLocaleString()
                    : String(data[key])
                  }
                </span>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
