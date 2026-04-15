"use client";

import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  Lightbulb,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  SkipForward
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useDemo } from "./demo-context";
import { demoSteps } from "./demo-data";

export function GuidedDemoFlow() {
  const { state, nextStep, prevStep, setCurrentStep, skipDemo } = useDemo();

  if (!state.isGuidedMode) return null;

  const currentStepData = demoSteps.find((s) => s.id === state.currentStep);
  const currentIndex = demoSteps.findIndex((s) => s.id === state.currentStep);
  const isFirst = currentIndex === 0;
  const isCtaStep = state.currentStep === "cta";

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
        className="fixed bottom-0 left-0 right-0 z-40"
      >
        <div className="border-t bg-background/95 backdrop-blur-xl">
          <div className="mx-auto max-w-6xl px-4 py-4">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={skipDemo}
                className="shrink-0 gap-1.5 text-muted-foreground"
              >
                <SkipForward className="h-4 w-4" />
                <span className="hidden sm:inline">Exit Demo</span>
              </Button>

              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Badge variant="outline" className="gap-1.5 bg-primary/10">
                      <Play className="h-3 w-3" />
                      Guided Demo
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      Step {currentIndex + 1} of {demoSteps.length}
                    </span>
                  </div>
                  <div className="hidden sm:flex gap-1">
                    {demoSteps.map((step, index) => (
                      <button
                        key={step.id}
                        onClick={() => setCurrentStep(step.id)}
                        className={`h-2 rounded-full transition-all ${
                          index === currentIndex
                            ? "w-8 bg-primary"
                            : index < currentIndex
                            ? "w-2 bg-primary/50"
                            : "w-2 bg-muted"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={prevStep}
                  disabled={isFirst}
                >
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  Back
                </Button>
                {isCtaStep ? (
                  <Button size="sm" onClick={skipDemo} className="gap-1.5">
                    Get Started
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button size="sm" onClick={nextStep}>
                    Next
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                )}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={state.currentStep}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="mt-4 grid gap-6 md:grid-cols-3"
              >
                <div className="md:col-span-2">
                  <div className="rounded-lg border bg-card p-5">
                    <div className="flex items-start gap-3">
                      <div className="rounded-lg bg-primary/10 p-2">
                        <Sparkles className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{currentStepData?.title}</h3>
                        <p className="text-sm text-primary">{currentStepData?.subtitle}</p>
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                      {currentStepData?.description}
                    </p>
                  </div>
                </div>

                <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-5">
                  <div className="flex items-center gap-2">
                    <Lightbulb className="h-4 w-4 text-emerald-600" />
                    <span className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                      Why This Matters
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-emerald-700/80 dark:text-emerald-400/80">
                    {currentStepData?.valueProposition}
                  </p>
                  <div className="mt-4 flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span className="text-xs text-emerald-700/70 dark:text-emerald-400/70">
                      Highlight this value for maximum impact
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
