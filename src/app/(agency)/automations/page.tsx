import { Bot } from "lucide-react";
import { PageHeader } from "@/components/modules/page-header";
import { ModuleMetricStrip } from "@/components/modules/module-metric-strip";
import { RecordList } from "@/components/modules/record-list";
import { automations } from "@/lib/demo-data";
import { simulateOperationalAutomations } from "@/lib/automations";

export default function AutomationsPage() {
  const simulation = simulateOperationalAutomations();

  return (
    <div>
      <PageHeader
        title="Automation Engine"
        eyebrow="Trigger, condition, action"
        description="Workflow automation for deal handoff, task overdue alerts, approval escalation, billing reminders, launch checklists, reports, renewals, low profitability, and capacity warnings."
        icon={Bot}
        primaryAction="Create automation"
        secondaryAction="Run simulation"
      />
      <ModuleMetricStrip
        metrics={[
          { label: "Rules", value: `${automations.length}`, detail: "Active and paused workflow rules." },
          { label: "Active", value: `${automations.filter((automation) => automation.status === "Active").length}`, detail: "Currently monitoring signals." },
          { label: "Would fire now", value: `${simulation.filter((item) => item.fired).length}`, detail: "Based on seeded demo risk state." },
          { label: "Action types", value: "14", detail: "Tasks, reminders, reports, invoices, flags, and notifications." }
        ]}
      />
      <div className="grid gap-5 xl:grid-cols-2">
        <RecordList
          title="Automation rules"
          description="Rules are stored as typed trigger, condition, and action contracts."
          items={automations.map((automation) => ({
            title: automation.name,
            subtitle: automation.trigger,
            meta: automation.actions.join(", "),
            status: automation.status,
            detail: `Last run ${automation.lastRun}`
          }))}
        />
        <RecordList
          title="Simulation results"
          description="Current agency data is evaluated for proactive operational actions."
          items={simulation.map((result) => ({
            title: result.rule,
            subtitle: result.reason,
            meta: result.actions.join(", "),
            status: result.fired ? "Would fire" : "Idle"
          }))}
        />
      </div>
    </div>
  );
}

