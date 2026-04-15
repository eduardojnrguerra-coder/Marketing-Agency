import { Badge } from "@/components/ui/badge";
import { useLiveMode } from "@/components/simulation/live-mode-provider";
import { cn } from "@/lib/utils";

export function NotificationPanel({ open }: { open: boolean }) {
  const { state, liveMode } = useLiveMode();

  if (!open) return null;

  return (
    <div className="absolute right-4 top-16 z-40 w-[calc(100vw-2rem)] max-w-md rounded-lg border bg-card p-3 shadow-premium">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold">Notifications</p>
          <p className="text-xs text-muted-foreground">
            {liveMode ? "Live approval, finance, and risk signals." : "Static approval, finance, and risk signals."}
          </p>
        </div>
        <Badge variant={state.risks.length ? "danger" : "success"}>{state.risks.length} risks</Badge>
      </div>
      <div className="space-y-2">
        {state.risks.slice(0, 2).map((risk) => (
          <div key={risk.id} className="rounded-lg border bg-background p-3">
            <p className="text-sm font-medium">{risk.title}</p>
            <p className="mt-1 text-xs text-muted-foreground">{risk.detail}</p>
          </div>
        ))}
        {state.activities.slice(0, 3).map((activity) => (
          <div key={activity.id} className="flex gap-3 rounded-lg px-2 py-2">
            <span className={cn("mt-1 h-2 w-2 rounded-full", activity.severity === "critical" ? "bg-red-500" : activity.severity === "warning" ? "bg-amber-500" : "bg-emerald-500")} />
            <div>
              <p className="text-sm">{activity.actor} {activity.action} <span className="font-medium">{activity.subject}</span></p>
              <p className="text-xs text-muted-foreground">{activity.timestamp}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
