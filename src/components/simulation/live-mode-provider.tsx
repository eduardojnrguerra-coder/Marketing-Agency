"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef } from "react";
import {
  AgencySimulationService,
  advanceSimulation,
  createInitialSimulationState,
  type SimulationState
} from "@/lib/simulation-engine";

interface LiveModeContextValue {
  liveMode: boolean;
  state: SimulationState;
  toggleLiveMode: () => void;
  setLiveMode: (enabled: boolean) => void;
  resetSimulation: () => void;
  stepSimulation: () => void;
}

type Action =
  | { type: "toggle-live" }
  | { type: "set-live"; enabled: boolean }
  | { type: "reset" }
  | { type: "tick" };

interface StoreState {
  liveMode: boolean;
  simulation: SimulationState;
}

const LiveModeContext = createContext<LiveModeContextValue | null>(null);

function reducer(state: StoreState, action: Action): StoreState {
  switch (action.type) {
    case "toggle-live":
      return { ...state, liveMode: !state.liveMode };
    case "set-live":
      return { ...state, liveMode: action.enabled };
    case "reset":
      return { liveMode: false, simulation: createInitialSimulationState() };
    case "tick":
      return { ...state, simulation: advanceSimulation(state.simulation) };
    default:
      return state;
  }
}

export function LiveModeProvider({ children }: { children: React.ReactNode }) {
  const baselineRef = useRef<SimulationState>(createInitialSimulationState());
  const [store, dispatch] = useReducer(reducer, undefined, () => ({
    liveMode: false,
    simulation: baselineRef.current
  }));
  const serviceRef = useRef<AgencySimulationService | null>(null);

  if (!serviceRef.current) {
    serviceRef.current = new AgencySimulationService();
  }

  useEffect(() => {
    const service = serviceRef.current;
    if (!service) return;

    if (store.liveMode) {
      service.start(() => dispatch({ type: "tick" }));
    } else {
      service.stop();
    }

    return () => service.stop();
  }, [store.liveMode]);

  const toggleLiveMode = useCallback(() => dispatch({ type: "toggle-live" }), []);
  const setLiveMode = useCallback((enabled: boolean) => dispatch({ type: "set-live", enabled }), []);
  const resetSimulation = useCallback(() => dispatch({ type: "reset" }), []);
  const stepSimulation = useCallback(() => dispatch({ type: "tick" }), []);

  const visibleState = store.liveMode ? store.simulation : baselineRef.current;

  const value = useMemo<LiveModeContextValue>(
    () => ({
      liveMode: store.liveMode,
      state: visibleState,
      toggleLiveMode,
      setLiveMode,
      resetSimulation,
      stepSimulation
    }),
    [resetSimulation, setLiveMode, stepSimulation, store.liveMode, toggleLiveMode, visibleState]
  );

  return <LiveModeContext.Provider value={value}>{children}</LiveModeContext.Provider>;
}

export function useLiveMode() {
  const context = useContext(LiveModeContext);
  if (!context) {
    throw new Error("useLiveMode must be used inside LiveModeProvider");
  }

  return context;
}
