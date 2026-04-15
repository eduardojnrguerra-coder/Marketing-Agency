import { BookOpen } from "lucide-react";
import { PageHeader } from "@/components/modules/page-header";
import { ModuleMetricStrip } from "@/components/modules/module-metric-strip";
import { RecordList } from "@/components/modules/record-list";
import { knowledgeItems } from "@/lib/demo-data";

export default function KnowledgePage() {
  return (
    <div>
      <PageHeader
        title="Knowledge and Documentation"
        eyebrow="Agency memory"
        description="SOPs, client playbooks, campaign templates, briefing templates, meeting notes, reusable checklists, and wiki-style documentation."
        icon={BookOpen}
        primaryAction="Create SOP"
        secondaryAction="Import template"
      />
      <ModuleMetricStrip
        metrics={[
          { label: "Library items", value: `${knowledgeItems.length}`, detail: "Seeded SOPs, templates, and playbooks." },
          { label: "Templates", value: `${knowledgeItems.filter((item) => item.type === "Template").length}`, detail: "Reusable briefing and execution assets." },
          { label: "Recent updates", value: "3", detail: "Updated in the last 14 days." },
          { label: "Service coverage", value: "7 lines", detail: "Paid ads, web, SEO, brand, content, reporting, launch." }
        ]}
      />
      <RecordList
        title="Knowledge library"
        description="Searchable operating documentation linked to delivery workflows."
        items={knowledgeItems.map((item) => ({
          title: item.title,
          subtitle: `${item.type} - ${item.tags.join(", ")}`,
          meta: `${item.owner} - updated ${item.updated}`,
          status: item.type
        }))}
      />
    </div>
  );
}

