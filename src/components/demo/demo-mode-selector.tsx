"use client";

import { motion } from "framer-motion";
import { Building2, Rocket, Crown, AlertCircle, TrendingUp, Target, Users, SkipForward } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useDemo, type AgencySize, type Scenario } from "./demo-context";
import { agencyProfiles, scenarios } from "./demo-data";

const agencyIcons = {
  small: Building2,
  growing: Rocket,
  large: Crown,
};

const scenarioIcons = {
  struggling: AlertCircle,
  scaling: TrendingUp,
  profitable: Target,
};

export function DemoModeSelector() {
  const { state, setAgencySize, setScenario, startDemo, skipDemo } = useDemo();

  const handleStartDemo = () => {
    startDemo(state.agencySize, state.scenario);
  };

  const handleSkip = () => {
    skipDemo();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-xl">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="relative z-10 w-full max-w-5xl px-4"
      >
        <div className="mb-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.4 }}
          >
            <div className="mb-6">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleSkip}
                className="text-muted-foreground hover:text-foreground"
              >
                <SkipForward className="h-4 w-4 mr-2" />
                Skip demo, go to app
              </Button>
            </div>
            <Badge variant="outline" className="mb-4 px-4 py-1.5 text-sm">
              Sales Demo Mode
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
              Choose Your Demo
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Select your agency profile and pain point to see a personalized demonstration
            </p>
          </motion.div>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.4 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  Agency Size
                </CardTitle>
                <CardDescription>
                  Select the size that matches your prospect
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {(Object.keys(agencyProfiles) as AgencySize[]).map((size) => {
                  const profile = agencyProfiles[size];
                  const Icon = agencyIcons[size];
                  const isSelected = state.agencySize === size;

                  return (
                    <motion.div
                      key={size}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <button
                        onClick={() => setAgencySize(size)}
                        className={`w-full rounded-lg border-2 p-4 text-left transition-all ${
                          isSelected
                            ? "border-primary bg-primary/5 shadow-md"
                            : "border-border hover:border-primary/50 hover:bg-muted/50"
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div
                            className={`rounded-lg p-2.5 ${
                              isSelected ? "bg-primary text-primary-foreground" : "bg-muted"
                            }`}
                          >
                            <Icon className="h-5 w-5" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <p className="font-semibold">{profile.name}</p>
                              {isSelected && (
                                <Badge className="bg-primary text-primary-foreground">
                                  Selected
                                </Badge>
                              )}
                            </div>
                            <p className="mt-0.5 text-sm text-muted-foreground">
                              {profile.tagline}
                            </p>
                            <div className="mt-2 flex gap-4 text-xs text-muted-foreground">
                              <span>{profile.teamSize} team members</span>
                              <span>${(profile.mrr / 1000).toFixed(0)}K MRR</span>
                              <span>{profile.clients} clients</span>
                            </div>
                          </div>
                        </div>
                      </button>
                    </motion.div>
                  );
                })}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-accent" />
                  Demo Scenario
                </CardTitle>
                <CardDescription>
                  Select the pain point to highlight
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {(Object.keys(scenarios) as Scenario[]).map((scenario) => {
                  const data = scenarios[scenario];
                  const Icon = scenarioIcons[scenario];
                  const isSelected = state.scenario === scenario;

                  return (
                    <motion.div
                      key={scenario}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <button
                        onClick={() => setScenario(scenario)}
                        className={`w-full rounded-lg border-2 p-4 text-left transition-all ${
                          isSelected
                            ? "border-accent bg-accent/5 shadow-md"
                            : "border-border hover:border-accent/50 hover:bg-muted/50"
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div
                            className={`rounded-lg p-2.5 ${
                              isSelected ? "bg-accent text-accent-foreground" : "bg-muted"
                            }`}
                          >
                            <Icon className="h-5 w-5" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <p className="font-semibold">{data.name}</p>
                              {isSelected && (
                                <Badge className="bg-accent text-accent-foreground">
                                  Selected
                                </Badge>
                              )}
                            </div>
                            <p className="mt-0.5 text-sm text-muted-foreground">
                              {data.tagline}
                            </p>
                            <div className="mt-2 space-y-1">
                              {data.painPoints.slice(0, 2).map((pain, i) => (
                                <p key={i} className="text-xs text-muted-foreground">
                                  • {pain}
                                </p>
                              ))}
                              {data.painPoints.length > 2 && (
                                <p className="text-xs text-muted-foreground">
                                  +{data.painPoints.length - 2} more challenges
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      </button>
                    </motion.div>
                  );
                })}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.4 }}
          className="mt-8 flex justify-center"
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              size="lg"
              className="h-14 px-12 text-lg shadow-lg shadow-primary/25"
              onClick={handleStartDemo}
            >
              <Rocket className="mr-2 h-5 w-5" />
              Start Demo
            </Button>
          </motion.div>
        </motion.div>

        <p className="mt-4 text-center text-sm text-muted-foreground">
          Showing demo for: <span className="font-medium">{agencyProfiles[state.agencySize].name}</span>
          {" • "}
          <span className="font-medium">{scenarios[state.scenario].name}</span>
        </p>
      </motion.div>
    </div>
  );
}
