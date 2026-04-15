import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "./status-badge";

interface RecordListItem {
  title: string;
  subtitle: string;
  meta: string;
  status: string;
  detail?: string;
}

export function RecordList({ title, description, items }: { title: string; description: string; items: RecordListItem[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {items.map((item) => (
          <div key={`${item.title}-${item.meta}`} className="rounded-lg border bg-background p-3">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="text-sm font-semibold">{item.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">{item.subtitle}</p>
              </div>
              <StatusBadge status={item.status} />
            </div>
            <div className="mt-3 flex flex-wrap justify-between gap-2 text-xs text-muted-foreground">
              <span>{item.meta}</span>
              {item.detail ? <span>{item.detail}</span> : null}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

