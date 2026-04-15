import { Card, CardContent } from "@/components/ui/card";

interface ModuleMetric {
  label: string;
  value: string;
  detail: string;
}

export function ModuleMetricStrip({ metrics }: { metrics: ModuleMetric[] }) {
  return (
    <div className="mb-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => (
        <Card key={metric.label}>
          <CardContent className="p-4">
            <p className="text-xs font-medium uppercase text-muted-foreground">{metric.label}</p>
            <p className="mt-2 text-2xl font-semibold tracking-normal">{metric.value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{metric.detail}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

