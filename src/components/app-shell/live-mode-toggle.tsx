"use client";

import { Pause, Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLiveMode } from "@/components/simulation/live-mode-provider";
import { cn } from "@/lib/utils";

export function LiveModeToggle() {
  const { liveMode, toggleLiveMode, resetSimulation, state } = useLiveMode();

  return (
    <div className="flex items-center gap-2 rounded-lg border bg-card px-2 py-1.5">
      <button
        onClick={toggleLiveMode}
        className={cn(
          "focus-ring inline-flex h-8 items-center gap-2 rounded-md px-3 text-xs font-semibold transition-colors",
          liveMode ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"
        )}
      >
        {liveMode ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        Live {liveMode ? "ON" : "OFF"}
      </button>
      <Badge variant={liveMode ? "success" : "outline"} className="hidden sm:inline-flex">
        Day {state.tick}
      </Badge>
      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={resetSimulation} title="Reset simulation">
        <RotateCcw className="h-3.5 w-3.5" />
      </Button>
    </div>
  );
}
