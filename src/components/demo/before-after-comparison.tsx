"use client";

import { motion, AnimatePresence } from "framer-motion";
import { 
  X, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowRight,
  BarChart3,
  DollarSign,
  Eye,
  Zap,
  Users,
  FileText,
  Target
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useDemo } from "./demo-context";
import { beforeAfterData } from "./demo-data";

const metricIcons: Record<string, typeof AlertTriangle> = {
  revenue: DollarSign,
  margin: BarChart3,
  utilization: Users,
  proposals: FileText,
  visibility: Eye,
  stress: Zap,
};

export function BeforeAfterComparison() {
  const { state, toggleBeforeAfter, setCurrentStep } = useDemo();

  if (!state.showBeforeAfter) return null;

  const before = beforeAfterData.before;
  const after = beforeAfterData.after;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-xl"
      >
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-red-500/5 blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-emerald-500/5 blur-3xl" />
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="relative z-10 w-full max-w-6xl px-4"
        >
          <div className="mb-6 flex items-center justify-between">
            <div>
              <Badge variant="outline" className="mb-2 bg-red-500/10 text-red-600">
                Before vs After
              </Badge>
              <h2 className="text-3xl font-bold">The Transformation</h2>
            </div>
            <Button variant="ghost" size="icon" onClick={toggleBeforeAfter}>
              <X className="h-5 w-5" />
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="h-full border-red-500/30 bg-red-500/5">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-red-500/20 p-2">
                      <AlertTriangle className="h-6 w-6 text-red-600" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{before.title}</CardTitle>
                      <p className="text-sm text-muted-foreground">{before.tagline}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {Object.entries(before.metrics).map(([key, value]) => {
                    const Icon = metricIcons[key] || Target;
                    return (
                      <motion.div
                        key={key}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex items-start gap-3 rounded-lg bg-background/50 p-3"
                      >
                        <div className="rounded-lg bg-red-500/20 p-1.5">
                          <Icon className="h-4 w-4 text-red-600" />
                        </div>
                        <div>
                          <p className="text-xs uppercase text-muted-foreground">{key}</p>
                          <p className="text-sm font-medium text-red-600">{value}</p>
                        </div>
                      </motion.div>
                    );
                  })}

                  <div className="mt-4 rounded-lg bg-red-500/10 p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Pain Level</span>
                      <span className="text-2xl font-bold text-red-600">{before.painLevel}/10</span>
                    </div>
                    <div className="mt-2 h-2 w-full rounded-full bg-red-500/20">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${before.painLevel * 10}%` }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="h-full rounded-full bg-red-500"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="h-full border-emerald-500/30 bg-emerald-500/5">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-emerald-500/20 p-2">
                      <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{after.title}</CardTitle>
                      <p className="text-sm text-muted-foreground">{after.tagline}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {Object.entries(after.metrics).map(([key, value]) => {
                    const Icon = metricIcons[key] || Target;
                    return (
                      <motion.div
                        key={key}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex items-start gap-3 rounded-lg bg-background/50 p-3"
                      >
                        <div className="rounded-lg bg-emerald-500/20 p-1.5">
                          <Icon className="h-4 w-4 text-emerald-600" />
                        </div>
                        <div>
                          <p className="text-xs uppercase text-muted-foreground">{key}</p>
                          <p className="text-sm font-medium text-emerald-600">{value}</p>
                        </div>
                      </motion.div>
                    );
                  })}

                  <div className="mt-4 rounded-lg bg-emerald-500/10 p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Pain Level</span>
                      <span className="text-2xl font-bold text-emerald-600">{after.painLevel}/10</span>
                    </div>
                    <div className="mt-2 h-2 w-full rounded-full bg-emerald-500/20">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${after.painLevel * 10}%` }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="h-full rounded-full bg-emerald-500"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-8 flex justify-center gap-4"
          >
            <Button
              variant="outline"
              onClick={toggleBeforeAfter}
            >
              <X className="mr-2 h-4 w-4" />
              Close
            </Button>
            <Button
              onClick={() => {
                toggleBeforeAfter();
                setCurrentStep("cta");
              }}
              className="gap-2"
            >
              Ready to Transform
              <ArrowRight className="h-4 w-4" />
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export function BeforeAfterTeaser() {
  const { toggleBeforeAfter } = useDemo();

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={toggleBeforeAfter}
      className="fixed left-4 bottom-24 z-30 rounded-lg border-2 border-dashed border-muted-foreground/30 bg-background/95 p-4 shadow-lg backdrop-blur-xl transition-colors hover:border-primary/50 hover:bg-primary/5"
    >
      <div className="flex items-center gap-3">
        <div className="flex -space-x-2">
          <div className="h-8 w-8 rounded-full bg-red-500/20 border-2 border-background flex items-center justify-center">
            <AlertTriangle className="h-4 w-4 text-red-600" />
          </div>
          <div className="h-8 w-8 rounded-full bg-emerald-500/20 border-2 border-background flex items-center justify-center">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          </div>
        </div>
        <div className="text-left">
          <p className="text-sm font-medium">Before vs After</p>
          <p className="text-xs text-muted-foreground">See the transformation</p>
        </div>
      </div>
    </motion.button>
  );
}
