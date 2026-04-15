import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { Progress } from "@/components/ui/progress";
import { getUtilizationSignal } from "@/lib/finance";
import { team } from "@/lib/demo-data";
import { cn } from "@/lib/utils";

export function WorkloadHeatmap() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Team Capacity Heatmap</CardTitle>
        <CardDescription>Utilization by person with overbooking and underload signals.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {team.map((member) => {
          const signal = getUtilizationSignal(member.utilization);
          return (
            <div key={member.id}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2">
                  <Image src={member.avatarUrl} alt="" width={32} height={32} className="h-8 w-8 rounded-md object-cover" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{member.name}</p>
                    <p className="text-xs text-muted-foreground">{member.title}</p>
                  </div>
                </div>
                <span className={cn("text-xs font-medium", signal === "Overbooked" ? "text-red-400" : signal === "Healthy" ? "text-emerald-400" : "text-amber-300")}>
                  {member.utilization}% {signal}
                </span>
              </div>
              <Progress value={Math.min(member.utilization, 100)} />
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
