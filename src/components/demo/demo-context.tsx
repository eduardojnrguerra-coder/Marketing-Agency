"use client";

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react";

export type AgencySize = "small" | "growing" | "large";
export type Scenario = "struggling" | "scaling" | "profitable";
export type DemoStep = 
  | "intro"
  | "command-center"
  | "revenue"
  | "delivery"
  | "operations"
  | "roi"
  | "before-after"
  | "cta";

export interface DemoState {
  agencySize: AgencySize;
  scenario: Scenario;
  currentStep: DemoStep;
  isGuidedMode: boolean;
  showROIPanel: boolean;
  showBeforeAfter: boolean;
  isTransitioning: boolean;
  isDismissed: boolean;
  hasCompletedDemo: boolean;
}

interface DemoContextValue {
  state: DemoState;
  setAgencySize: (size: AgencySize) => void;
  setScenario: (scenario: Scenario) => void;
  setCurrentStep: (step: DemoStep) => void;
  nextStep: () => void;
  prevStep: () => void;
  toggleGuidedMode: () => void;
  toggleROIPanel: () => void;
  toggleBeforeAfter: () => void;
  startDemo: (size: AgencySize, scenario: Scenario) => void;
  skipDemo: () => void;
  exitDemo: () => void;
  resetDemo: () => void;
}

const defaultState: DemoState = {
  agencySize: "growing",
  scenario: "scaling",
  currentStep: "intro",
  isGuidedMode: false,
  showROIPanel: false,
  showBeforeAfter: false,
  isTransitioning: false,
  isDismissed: false,
  hasCompletedDemo: false,
};

const STORAGE_KEY = "agency-os-demo-state";

const DemoContext = createContext<DemoContextValue | null>(null);

const stepOrder: DemoStep[] = [
  "intro",
  "command-center",
  "revenue",
  "delivery",
  "operations",
  "roi",
  "before-after",
  "cta",
];

function loadPersistedState(): Partial<DemoState> {
  if (typeof window === "undefined") return {};
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch {
    // Ignore storage errors
  }
  return {};
}

function persistState(state: Partial<DemoState>) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors
  }
}

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DemoState>(() => {
    const persisted = loadPersistedState();
    return {
      ...defaultState,
      ...persisted,
      isGuidedMode: false,
      currentStep: persisted.hasCompletedDemo ? "intro" : "intro",
    };
  });

  useEffect(() => {
    persistState({
      isDismissed: state.isDismissed,
      hasCompletedDemo: state.hasCompletedDemo,
    });
  }, [state.isDismissed, state.hasCompletedDemo]);

  const setAgencySize = useCallback((size: AgencySize) => {
    setState((prev) => ({ ...prev, agencySize: size }));
  }, []);

  const setScenario = useCallback((scenario: Scenario) => {
    setState((prev) => ({ ...prev, scenario }));
  }, []);

  const setCurrentStep = useCallback((step: DemoStep) => {
    setState((prev) => ({ ...prev, currentStep: step, isTransitioning: true }));
    setTimeout(() => setState((prev) => ({ ...prev, isTransitioning: false })), 600);
  }, []);

  const nextStep = useCallback(() => {
    setState((prev) => {
      const currentIndex = stepOrder.indexOf(prev.currentStep);
      const nextIndex = Math.min(currentIndex + 1, stepOrder.length - 1);
      const isLastStep = nextIndex === stepOrder.length - 1;
      return { 
        ...prev, 
        currentStep: stepOrder[nextIndex], 
        isTransitioning: true,
        hasCompletedDemo: isLastStep ? true : prev.hasCompletedDemo,
      };
    });
    setTimeout(() => setState((prev) => ({ ...prev, isTransitioning: false })), 600);
  }, []);

  const prevStep = useCallback(() => {
    setState((prev) => {
      const currentIndex = stepOrder.indexOf(prev.currentStep);
      const prevIndex = Math.max(currentIndex - 1, 0);
      return { ...prev, currentStep: stepOrder[prevIndex], isTransitioning: true };
    });
    setTimeout(() => setState((prev) => ({ ...prev, isTransitioning: false })), 600);
  }, []);

  const toggleGuidedMode = useCallback(() => {
    setState((prev) => ({ ...prev, isGuidedMode: !prev.isGuidedMode }));
  }, []);

  const toggleROIPanel = useCallback(() => {
    setState((prev) => ({ ...prev, showROIPanel: !prev.showROIPanel }));
  }, []);

  const toggleBeforeAfter = useCallback(() => {
    setState((prev) => ({ ...prev, showBeforeAfter: !prev.showBeforeAfter }));
  }, []);

  const startDemo = useCallback((size: AgencySize, scenario: Scenario) => {
    setState((prev) => ({
      ...prev,
      agencySize: size,
      scenario,
      isGuidedMode: true,
      isDismissed: false,
      hasCompletedDemo: false,
      currentStep: "command-center",
      showROIPanel: true,
    }));
  }, []);

  const skipDemo = useCallback(() => {
    setState((prev) => ({
      ...prev,
      isGuidedMode: false,
      isDismissed: true,
      hasCompletedDemo: true,
    }));
    persistState({ isDismissed: true, hasCompletedDemo: true });
  }, []);

  const exitDemo = useCallback(() => {
    setState((prev) => ({
      ...prev,
      isGuidedMode: false,
      isDismissed: true,
      hasCompletedDemo: true,
    }));
    persistState({ isDismissed: true, hasCompletedDemo: true });
  }, []);

  const resetDemo = useCallback(() => {
    setState({
      ...defaultState,
      isDismissed: false,
      hasCompletedDemo: false,
    });
    persistState({ isDismissed: false, hasCompletedDemo: false });
  }, []);

  return (
    <DemoContext.Provider
      value={{
        state,
        setAgencySize,
        setScenario,
        setCurrentStep,
        nextStep,
        prevStep,
        toggleGuidedMode,
        toggleROIPanel,
        toggleBeforeAfter,
        startDemo,
        skipDemo,
        exitDemo,
        resetDemo,
      }}
    >
      {children}
    </DemoContext.Provider>
  );
}

export function useDemo() {
  const context = useContext(DemoContext);
  if (!context) {
    throw new Error("useDemo must be used within DemoProvider");
  }
  return context;
}
