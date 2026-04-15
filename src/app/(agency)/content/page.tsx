import { CalendarDays } from "lucide-react";
import { PageHeader } from "@/components/modules/page-header";
import { ModuleMetricStrip } from "@/components/modules/module-metric-strip";
import { RecordList } from "@/components/modules/record-list";
import { contentPlan } from "@/lib/demo-data";

export default function ContentPage() {
  return (
    <div>
      <PageHeader
        title="Content and Social Planning"
        eyebrow="Calendar, approvals, publishing"
        description="A client-aware content operating layer for channels, campaigns, captions, assets, internal notes, approvals, publishing state, and monthly boards."
        icon={CalendarDays}
        primaryAction="Create post"
        secondaryAction="Monthly plan"
      />
      <ModuleMetricStrip
        metrics={[
          { label: "Planned posts", value: `${contentPlan.length * 8}`, detail: "Across active monthly calendars." },
          { label: "Approval queue", value: `${contentPlan.filter((item) => item.status.includes("review") || item.status.includes("requested")).length}`, detail: "Posts not ready to schedule." },
          { label: "Channels", value: "7", detail: "Meta, TikTok, LinkedIn, YouTube, email, blog, landing pages." },
          { label: "Published this month", value: "94", detail: "Tracked against client reports." }
        ]}
      />
      <RecordList
        title="Upcoming content calendar"
        description="Campaign-grouped posts with channel, status, and approval context."
        items={contentPlan.map((item) => ({
          title: item.title,
          subtitle: `${item.client} - ${item.campaign}`,
          meta: `${item.channel} - ${item.date}`,
          status: item.status
        }))}
      />
    </div>
  );
}
