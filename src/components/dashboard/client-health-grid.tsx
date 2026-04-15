import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { formatCurrency } from "@/lib/utils";
import type { ClientSummary } from "@/lib/types";

export function ClientHealthGrid({ clients }: { clients: ClientSummary[] }) {
  return (
    <Card className="col-span-12">
      <CardHeader>
        <CardTitle>Client Health and Profitability</CardTitle>
        <CardDescription>Health, margin, renewal timing, approvals, and overdue invoices in one account lens.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {clients.map((client) => (
          <div key={client.id} className="rounded-lg border bg-background p-4">
            <div className="flex items-center gap-3">
              <div className={`h-10 w-10 rounded-lg ${client.logoTone}`} />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{client.name}</p>
                <p className="text-xs text-muted-foreground">{client.industry}</p>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <Badge variant={client.healthStatus === "At risk" ? "danger" : client.healthStatus === "Watch" ? "warning" : "success"}>{client.healthStatus}</Badge>
              <span className="text-sm font-semibold">{client.healthScore}</span>
            </div>
            <Progress value={client.healthScore} className="mt-3" />
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-xs text-muted-foreground">MRR</p>
                <p className="font-semibold">{formatCurrency(client.mrr)}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Margin</p>
                <p className="font-semibold">{client.grossMargin}%</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Approvals</p>
                <p className="font-semibold">{client.openApprovals}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Renewal</p>
                <p className="font-semibold">{client.renewalDate.slice(5)}</p>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
